#!/usr/bin/env python3
import base64
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler
from socketserver import TCPServer


OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY", "")
OPENAI_MODEL = os.environ.get("OPENAI_MODEL", "gpt-5-mini")
SPOTIFY_CLIENT_ID = os.environ.get("SPOTIFY_CLIENT_ID", "")
SPOTIFY_CLIENT_SECRET = os.environ.get("SPOTIFY_CLIENT_SECRET", "")

SPOTIFY_TOKEN = {"value": "", "expires_at": 0}


class Handler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/api/recommend":
            self.send_error(404)
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length) or b"{}")
            result = recommend(payload)
            self.send_json(200, result)
        except Exception as exc:
            self.send_json(
                500,
                {
                    "source": "error",
                    "error": str(exc),
                    "tracks": [],
                },
            )

    def send_json(self, status, body):
        data = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def recommend(payload):
    prompt = payload.get("prompt", "").strip()
    if not prompt:
        prompt = "推荐一些旋律好听、不过分吵的歌"

    candidate_plan = build_candidate_plan(payload)
    tracks = []
    for item in candidate_plan:
        query = item.get("searchQuery") or f"{item.get('artist', '')} {item.get('title', '')}".strip()
        if not query:
            continue

        spotify_results = search_spotify(query, limit=3)
        for track in spotify_results:
            track["reason"] = item.get("reason") or track.get("reason") or "由外部候选池校验后加入。"
            track["tags"] = unique_list((item.get("tags") or []) + track.get("tags", []))[:5]
            tracks.append(track)

    deduped = dedupe_tracks(tracks)
    return {
        "source": "openai+spotify" if OPENAI_API_KEY and SPOTIFY_CLIENT_ID else "spotify-fallback",
        "tracks": deduped[:20],
        "candidatePlan": candidate_plan,
    }


def build_candidate_plan(payload):
    if OPENAI_API_KEY:
        try:
            return plan_with_openai(payload)
        except Exception:
            pass

    return fallback_candidate_plan(payload.get("prompt", ""))


def plan_with_openai(payload):
    instructions = (
        "You are the candidate generator for a personal music taste assistant. "
        "Return JSON only. Generate real songs likely to exist on Spotify. "
        "Respect intent: if user asks for similar songs, do not include the reference track; "
        "if user asks to include or play a named track, include it first. "
        "Prefer diverse but relevant candidates. Do not invent obscure tracks unless confident."
    )
    input_text = json.dumps(
        {
            "userPrompt": payload.get("prompt", ""),
            "scene": payload.get("scene"),
            "tasteProfile": payload.get("profile", {}),
            "recentFeedback": payload.get("feedback", [])[:20],
            "tasteSignals": payload.get("signals", [])[:20],
            "outputSchema": {
                "candidates": [
                    {
                        "artist": "artist name",
                        "title": "song title",
                        "searchQuery": "artist title",
                        "reason": "short Chinese reason",
                        "tags": ["tag1", "tag2"],
                    }
                ]
            },
        },
        ensure_ascii=False,
    )
    response = request_json(
        "https://api.openai.com/v1/responses",
        {
            "model": OPENAI_MODEL,
            "instructions": instructions,
            "input": input_text,
            "text": {
                "format": {
                    "type": "json_schema",
                    "name": "music_candidates",
                    "schema": {
                        "type": "object",
                        "additionalProperties": False,
                        "properties": {
                            "candidates": {
                                "type": "array",
                                "minItems": 8,
                                "maxItems": 24,
                                "items": {
                                    "type": "object",
                                    "additionalProperties": False,
                                    "properties": {
                                        "artist": {"type": "string"},
                                        "title": {"type": "string"},
                                        "searchQuery": {"type": "string"},
                                        "reason": {"type": "string"},
                                        "tags": {
                                            "type": "array",
                                            "items": {"type": "string"},
                                        },
                                    },
                                    "required": ["artist", "title", "searchQuery", "reason", "tags"],
                                },
                            }
                        },
                        "required": ["candidates"],
                    },
                }
            },
        },
        {
            "Authorization": f"Bearer {OPENAI_API_KEY}",
            "Content-Type": "application/json",
        },
    )
    text = extract_response_text(response)
    parsed = json.loads(text)
    return parsed.get("candidates", [])


def extract_response_text(response):
    if "output_text" in response:
        return response["output_text"]

    for item in response.get("output", []):
        for content in item.get("content", []):
            if content.get("type") == "output_text":
                return content.get("text", "")

    raise ValueError("OpenAI response did not include output text")


def fallback_candidate_plan(prompt):
    prompt_lower = prompt.lower()
    if "karina" in prompt_lower and "slow motion" in prompt_lower:
        if any(word in prompt_lower for word in ["类似", "像", "相似", "similar"]):
            return [
                {
                    "artist": "Alicia Keys",
                    "title": "You Don't Know My Name",
                    "searchQuery": "Alicia Keys You Don't Know My Name",
                    "reason": "柔和 R&B、人声靠前，接近 slow jam 的顺滑感。",
                    "tags": ["R&B", "slow jam", "柔和"],
                },
                {
                    "artist": "JoJo",
                    "title": "Too Little Too Late",
                    "searchQuery": "JoJo Too Little Too Late",
                    "reason": "旋律抓耳，女声 R&B 气质明显。",
                    "tags": ["R&B", "旋律", "女声"],
                },
                {
                    "artist": "Amerie",
                    "title": "Why Don't We Fall in Love",
                    "searchQuery": "Amerie Why Don't We Fall in Love",
                    "reason": "同样偏 2000s R&B，但律动更轻。",
                    "tags": ["R&B", "轻快", "2000s"],
                },
            ]

        return [
            {
                "artist": "Karina Pasian",
                "title": "Slow Motion",
                "searchQuery": "Karina Pasian Slow Motion",
                "reason": "你明确点名了这首歌，我先校验平台结果。",
                "tags": ["指定歌曲", "R&B"],
            }
        ]

    return [
        {
            "artist": "Men I Trust",
            "title": "Show Me How",
            "searchQuery": "Men I Trust Show Me How",
            "reason": "低饱和、松弛、旋律清楚。",
            "tags": ["dream pop", "松弛"],
        },
        {
            "artist": "Frank Ocean",
            "title": "Pink + White",
            "searchQuery": "Frank Ocean Pink + White",
            "reason": "轻盈 R&B，旋律感明确。",
            "tags": ["R&B", "轻盈"],
        },
        {
            "artist": "Kali Uchis",
            "title": "telepatia",
            "searchQuery": "Kali Uchis telepatia",
            "reason": "旋律抓耳，整体柔软不吵。",
            "tags": ["旋律", "柔软"],
        },
    ]


def search_spotify(query, limit=5):
    if not SPOTIFY_CLIENT_ID or not SPOTIFY_CLIENT_SECRET:
        return [synthetic_track(query)]

    token = get_spotify_token()
    params = urllib.parse.urlencode({"q": query, "type": "track", "limit": limit})
    response = request_json(
        f"https://api.spotify.com/v1/search?{params}",
        None,
        {"Authorization": f"Bearer {token}"},
        method="GET",
    )
    items = response.get("tracks", {}).get("items", [])
    return [spotify_track_to_app(item) for item in items]


def get_spotify_token():
    now = time.time()
    if SPOTIFY_TOKEN["value"] and SPOTIFY_TOKEN["expires_at"] > now + 30:
        return SPOTIFY_TOKEN["value"]

    raw = f"{SPOTIFY_CLIENT_ID}:{SPOTIFY_CLIENT_SECRET}".encode("utf-8")
    auth = base64.b64encode(raw).decode("ascii")
    response = request_json(
        "https://accounts.spotify.com/api/token",
        urllib.parse.urlencode({"grant_type": "client_credentials"}).encode("utf-8"),
        {
            "Authorization": f"Basic {auth}",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method="POST",
    )
    SPOTIFY_TOKEN["value"] = response["access_token"]
    SPOTIFY_TOKEN["expires_at"] = now + int(response.get("expires_in", 3600))
    return SPOTIFY_TOKEN["value"]


def spotify_track_to_app(item):
    artists = ", ".join(artist["name"] for artist in item.get("artists", []))
    image = ""
    images = item.get("album", {}).get("images", [])
    if images:
        image = images[-1].get("url") or images[0].get("url") or ""

    title = item.get("name", "")
    return {
        "id": f"spotify-{item.get('id')}",
        "title": title,
        "artist": artists,
        "tags": ["Spotify", item.get("album", {}).get("album_type", "track")],
        "features": {
            "melody": ["平台候选"],
            "vocal": ["平台候选"],
            "rhythm": ["平台候选"],
            "production": ["平台候选"],
            "mood": ["平台候选"],
            "scene": [],
            "energy": 0.5,
            "novelty": 0.6,
        },
        "platformUrls": {
            "spotify": item.get("external_urls", {}).get("spotify", ""),
        },
        "imageUrl": image,
        "palette": "linear-gradient(135deg, #1c1f1d, #1db954)",
        "source": "spotify",
    }


def synthetic_track(query):
    return {
        "id": f"search-{urllib.parse.quote(query)}",
        "title": query,
        "artist": "平台搜索",
        "tags": ["需要 Spotify 凭证", "搜索候选"],
        "features": {
            "melody": ["待平台校验"],
            "vocal": ["待平台校验"],
            "rhythm": ["待平台校验"],
            "production": ["待平台校验"],
            "mood": ["待平台校验"],
            "scene": [],
            "energy": 0.5,
            "novelty": 0.5,
        },
        "reason": "当前未配置 Spotify 凭证，先保留为搜索候选。",
        "palette": "linear-gradient(135deg, #25364f, #67a38b)",
        "source": "synthetic",
    }


def request_json(url, body, headers, method="POST"):
    data = body
    if isinstance(body, dict):
        data = json.dumps(body).encode("utf-8")

    request = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"{url} failed: {exc.code} {detail}") from exc


def dedupe_tracks(tracks):
    seen = set()
    result = []
    for track in tracks:
        key = f"{track.get('artist', '').lower()}::{track.get('title', '').lower()}"
        if key in seen:
            continue
        seen.add(key)
        result.append(track)
    return result


def unique_list(items):
    result = []
    for item in items:
        if item and item not in result:
            result.append(item)
    return result


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    with TCPServer(("", port), Handler) as httpd:
        print(f"Serving music taste assistant at http://localhost:{port}")
        httpd.serve_forever()
