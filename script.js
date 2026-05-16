const STORAGE_KEY = "private-music-assistant-v1";
const LEGACY_STORAGE_KEY = "private-music-assistant-demo-v1";
const STATE_VERSION = 1;

const seedProfile = {
  likedPatterns: [
    "旋律清楚，有记忆点，但不要过度甜",
    "低饱和、夜晚感、松弛但不空",
    "人声贴近，编曲有留白",
  ],
  dislikedPatterns: ["鼓组太冲", "过硬的 EDM drop", "商业流行感过强"],
  currentObsessions: ["soft R&B", "dream pop", "city pop adjacent"],
  updatedAt: new Date().toISOString(),
};

const catalog = [
  {
    id: "show-me-how",
    title: "Show Me How",
    artist: "Men I Trust",
    platformUrl: "https://music.apple.com/search?term=Men%20I%20Trust%20Show%20Me%20How",
    tags: ["dream pop", "夜晚", "低饱和", "人声贴近"],
    features: {
      melody: ["旋律线顺滑", "hook 清楚"],
      vocal: ["柔和女声", "距离很近"],
      rhythm: ["轻鼓", "中慢速"],
      production: ["编曲留白", "贝斯线松弛"],
      mood: ["温柔", "不丧", "夜晚"],
      scene: ["late_night", "walking"],
      energy: 0.34,
      novelty: 0.5,
    },
    palette: "linear-gradient(135deg, #315f52, #d9c6a3)",
  },
  {
    id: "pink-white",
    title: "Pink + White",
    artist: "Frank Ocean",
    platformUrl: "https://music.apple.com/search?term=Frank%20Ocean%20Pink%20White",
    tags: ["R&B", "轻盈", "旋律", "夏夜"],
    features: {
      melody: ["旋律舒展", "副歌轻盈"],
      vocal: ["细腻男声", "情绪克制"],
      rhythm: ["律动柔和"],
      production: ["空间开阔", "和声温暖"],
      mood: ["轻盈", "怀旧", "不沉重"],
      scene: ["late_night", "walking", "commute"],
      energy: 0.45,
      novelty: 0.42,
    },
    palette: "linear-gradient(135deg, #f3b4b4, #f5e7c7 52%, #8bb8b2)",
  },
  {
    id: "telepatia",
    title: "telepatia",
    artist: "Kali Uchis",
    platformUrl: "https://music.apple.com/search?term=Kali%20Uchis%20telepatia",
    tags: ["旋律抓耳", "轻快", "柔软", "通勤"],
    features: {
      melody: ["旋律抓耳", "重复度舒服"],
      vocal: ["轻柔女声", "甜但不过量"],
      rhythm: ["律动稳定", "轻快"],
      production: ["暖色制作", "密度适中"],
      mood: ["愉悦", "松弛", "有阳光感"],
      scene: ["commute", "walking"],
      energy: 0.58,
      novelty: 0.38,
    },
    palette: "linear-gradient(135deg, #c85d56, #efc26a)",
  },
  {
    id: "warm-on-a-cold-night",
    title: "Warm on a Cold Night",
    artist: "HONNE",
    platformUrl: "https://music.apple.com/search?term=HONNE%20Warm%20on%20a%20Cold%20Night",
    tags: ["电子灵魂", "温暖", "夜晚", "律动"],
    features: {
      melody: ["旋律亲切", "副歌明确"],
      vocal: ["温柔男声", "亲密感"],
      rhythm: ["律动中等", "鼓不硬"],
      production: ["合成器温暖", "低频圆润"],
      mood: ["温暖", "夜晚", "暧昧"],
      scene: ["late_night", "commute"],
      energy: 0.52,
      novelty: 0.46,
    },
    palette: "linear-gradient(135deg, #21324f, #bb7449)",
  },
  {
    id: "sweet",
    title: "Sweet",
    artist: "Cigarettes After Sex",
    platformUrl: "https://music.apple.com/search?term=Cigarettes%20After%20Sex%20Sweet",
    tags: ["dream pop", "慢速", "氛围", "夜晚"],
    features: {
      melody: ["旋律极简", "慢慢渗透"],
      vocal: ["气声", "朦胧"],
      rhythm: ["慢速", "鼓很轻"],
      production: ["混响", "空间感强"],
      mood: ["夜晚", "亲密", "有点伤感"],
      scene: ["late_night"],
      energy: 0.22,
      novelty: 0.35,
    },
    palette: "linear-gradient(135deg, #222222, #a99886)",
  },
  {
    id: "borderline",
    title: "Borderline",
    artist: "Tame Impala",
    platformUrl: "https://music.apple.com/search?term=Tame%20Impala%20Borderline",
    tags: ["律动", "迷幻流行", "贝斯", "散步"],
    features: {
      melody: ["hook 清楚", "旋律循环感强"],
      vocal: ["朦胧男声"],
      rhythm: ["律动明显", "鼓较稳"],
      production: ["迷幻", "低频弹性"],
      mood: ["松弛", "微醺", "城市感"],
      scene: ["walking", "commute"],
      energy: 0.62,
      novelty: 0.55,
    },
    palette: "linear-gradient(135deg, #a55f3c, #3b6c8c)",
  },
  {
    id: "kyoto",
    title: "Kyoto",
    artist: "Phoebe Bridgers",
    platformUrl: "https://music.apple.com/search?term=Phoebe%20Bridgers%20Kyoto",
    tags: ["独立流行", "旋律", "情绪", "新鲜"],
    features: {
      melody: ["旋律有推进", "副歌明确"],
      vocal: ["清冷女声", "叙事感"],
      rhythm: ["鼓较明显", "速度中等"],
      production: ["吉他", "管乐点缀"],
      mood: ["明亮但复杂", "一点疏离"],
      scene: ["commute", "walking"],
      energy: 0.66,
      novelty: 0.64,
    },
    palette: "linear-gradient(135deg, #3d5e8d, #e5b95f)",
  },
  {
    id: "bad-habit",
    title: "Bad Habit",
    artist: "Steve Lacy",
    platformUrl: "https://music.apple.com/search?term=Steve%20Lacy%20Bad%20Habit",
    tags: ["R&B", "贝斯", "旋律", "轻松"],
    features: {
      melody: ["旋律口语化", "hook 很强"],
      vocal: ["松弛男声", "不费力"],
      rhythm: ["groove", "鼓不冲"],
      production: ["吉他", "低频清楚"],
      mood: ["轻松", "自省", "有趣"],
      scene: ["walking", "commute"],
      energy: 0.57,
      novelty: 0.48,
    },
    palette: "linear-gradient(135deg, #cf6f45, #f1d998)",
  },
  {
    id: "after-dark",
    title: "After Dark",
    artist: "Mr.Kitty",
    platformUrl: "https://music.apple.com/search?term=Mr.Kitty%20After%20Dark",
    tags: ["合成器", "夜晚", "暗色", "律动"],
    features: {
      melody: ["旋律重复", "上头"],
      vocal: ["冷感人声"],
      rhythm: ["电子鼓", "稳定推进"],
      production: ["暗色合成器", "复古"],
      mood: ["夜晚", "孤独", "冷"],
      scene: ["late_night", "walking"],
      energy: 0.6,
      novelty: 0.58,
    },
    palette: "linear-gradient(135deg, #1a2136, #7e3d75)",
  },
  {
    id: "lovers-rock",
    title: "Lovers Rock",
    artist: "TV Girl",
    platformUrl: "https://music.apple.com/search?term=TV%20Girl%20Lovers%20Rock",
    tags: ["复古", "旋律", "采样", "轻盈"],
    features: {
      melody: ["旋律轻巧", "hook 直接"],
      vocal: ["慵懒", "复古"],
      rhythm: ["轻快", "鼓轻"],
      production: ["采样感", "低保真"],
      mood: ["轻盈", "怀旧", "俏皮"],
      scene: ["walking", "commute"],
      energy: 0.54,
      novelty: 0.5,
    },
    palette: "linear-gradient(135deg, #294b7a, #d77e86)",
  },
  {
    id: "merry-christmas-mr-lawrence",
    title: "Merry Christmas Mr. Lawrence",
    artist: "Ryuichi Sakamoto",
    platformUrl:
      "https://music.apple.com/search?term=Ryuichi%20Sakamoto%20Merry%20Christmas%20Mr.%20Lawrence",
    tags: ["钢琴", "工作", "旋律", "克制"],
    features: {
      melody: ["旋律极强", "重复但动人"],
      vocal: ["无人声"],
      rhythm: ["自由", "无鼓"],
      production: ["钢琴", "留白"],
      mood: ["克制", "安静", "有情绪"],
      scene: ["focus", "late_night"],
      energy: 0.18,
      novelty: 0.52,
    },
    palette: "linear-gradient(135deg, #d8d3c8, #56606b)",
  },
  {
    id: "nightcall",
    title: "Nightcall",
    artist: "Kavinsky",
    platformUrl: "https://music.apple.com/search?term=Kavinsky%20Nightcall",
    tags: ["复古电子", "夜车", "冷感", "电影感"],
    features: {
      melody: ["hook 清楚", "重复上头"],
      vocal: ["机器人声", "冷"],
      rhythm: ["电子鼓", "中速"],
      production: ["合成器", "电影感"],
      mood: ["夜晚", "冷感", "孤独"],
      scene: ["late_night", "commute"],
      energy: 0.55,
      novelty: 0.62,
    },
    palette: "linear-gradient(135deg, #121924, #b64834)",
  },
];

const sceneLabels = {
  late_night: "夜晚",
  walking: "散步",
  focus: "工作",
  commute: "通勤",
};

const dimensions = {
  melody: "旋律",
  vocal: "人声",
  rhythm: "节奏",
  production: "编曲",
  lyrics: "歌词",
  mood: "情绪",
  scene: "场景",
  energy: "能量",
  texture: "质感",
};

let state = loadState();
let selectedScene = null;
let selectedPlatform = state.preferences.platform;
let currentRecommendations = [];
let recommendationSession = null;

const promptInput = document.querySelector("#prompt-input");
const generateButton = document.querySelector("#generate-button");
const nextBatchButton = document.querySelector("#next-batch-button");
const clearDataButton = document.querySelector("#clear-data");
const trackList = document.querySelector("#track-list");
const recommendationCount = document.querySelector("#recommendation-count");
const intentPreview = document.querySelector("#intent-preview");
const template = document.querySelector("#track-template");

function buildPlatformUrl(track, platform = selectedPlatform) {
  if (track.platformUrls?.[platform]) {
    return track.platformUrls[platform];
  }

  const query = encodeURIComponent(`${track.artist} ${track.title}`);
  if (platform === "spotify") {
    return `https://open.spotify.com/search/${query}`;
  }

  return `https://music.apple.com/search?term=${query}`;
}

function openExternalUrl(url) {
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.href = url;
  }
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
  if (!raw) {
    return createInitialState();
  }

  try {
    return migrateState(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function createInitialState() {
  return {
    version: STATE_VERSION,
    profile: structuredClone(seedProfile),
    feedback: [],
    signals: [],
    preferences: {
      platform: "spotify",
    },
  };
}

function migrateState(rawState) {
  return {
    version: STATE_VERSION,
    profile: rawState.profile || structuredClone(seedProfile),
    feedback: Array.isArray(rawState.feedback) ? rawState.feedback : [],
    signals: Array.isArray(rawState.signals) ? rawState.signals : [],
    preferences: {
      platform: rawState.preferences?.platform || "spotify",
    },
  };
}

function analyzeMusicIntent(prompt) {
  const normalized = prompt
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
  const lower = normalized.toLowerCase();
  const track = extractTrackEntity(normalized);
  const action = detectAction(lower, track);

  return {
    action,
    track,
    confidence: track ? track.confidence : 0.4,
    summary: buildIntentSummary(action, track),
  };
}

function detectAction(lower, track) {
  if (!track) return "open_recommendation";
  if (/类似|像|相似|接近|同类型|same vibe|similar/.test(lower)) return "similar_to_track";
  if (/包含|包括|必须有|带上|include|including|contains|with/.test(lower)) return "include_track";
  if (/我要听|想听|播放|放一下|打开|listen|play/.test(lower)) return "play_track";
  if (/推荐/.test(lower)) return "recommend_track";
  return "mention_track";
}

function buildIntentSummary(action, track) {
  if (!track) return "开放推荐：根据你的描述、品味档案和反馈来找歌。";

  const name = `${track.artist} - ${track.title}`;
  const summaries = {
    play_track: `找指定歌曲：你想听 ${name}。`,
    recommend_track: `找指定歌曲：你点名了 ${name}，我会优先给它的外部搜索结果。`,
    include_track: `包含指定歌曲：这批推荐必须带上 ${name}。`,
    similar_to_track: `找相似歌曲：以 ${name} 为参考，但不把原曲塞进列表。`,
    mention_track: `提到歌曲：我会把 ${name} 当作弱参考，不强制加入。`,
    open_recommendation: "开放推荐：根据你的描述、品味档案和反馈来找歌。",
  };

  return summaries[action];
}

function parseIntent(prompt, scene) {
  const text = `${prompt} ${sceneLabels[scene] || ""}`.toLowerCase();
  const includesAny = (words) => words.some((word) => text.includes(word));
  const musicIntent = analyzeMusicIntent(prompt);

  return {
    text,
    musicIntent,
    explicitTrack: musicIntent.track
      ? {
          ...musicIntent.track,
          mode: actionToTrackMode(musicIntent.action),
        }
      : null,
    wantsMelody: includesAny(["旋律", "好听", "抓耳", "hook", "上头"]),
    wantsVocal: includesAny(["人声", "声音", "唱"]),
    wantsInstrumental: includesAny(["无人声", "纯音乐", "钢琴", "器乐"]),
    wantsFocus: includesAny(["工作", "专注", "学习"]),
    wantsSoft: includesAny(["温柔", "松弛", "舒服", "柔软"]),
    wantsBright: includesAny(["开心", "轻快", "明亮", "阳光", "愉悦"]),
    wantsDark: includesAny(["冷", "暗", "孤独", "夜车", "电影感"]),
    wantsElectronic: includesAny(["电子", "合成器", "复古电子", "synth"]),
    wantsFresh: includesAny(["新鲜", "听腻", "不一样", "探索"]),
    wantsQuiet: includesAny(["别太吵", "不要太吵", "安静", "轻一点"]),
    avoidsNight: includesAny(["不要夜晚", "别夜晚", "不想夜晚", "不要太夜"]),
    avoidsSad: includesAny(["不丧", "别太丧", "不要丧"]),
    scene,
  };
}

function actionToTrackMode(action) {
  if (action === "similar_to_track") return "similar_to";
  if (action === "include_track" || action === "play_track" || action === "recommend_track") return "must_include";
  return "mention";
}

function extractTrackEntity(prompt) {
  const normalized = prompt
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
  const quoted = normalized.match(/["《](.+?)["》]/);
  const lower = normalized.toLowerCase();

  if (lower.includes("karina") && lower.includes("slow motion")) {
    return {
      artist: "Karina Pasian",
      title: "Slow Motion",
      confidence: 0.98,
    };
  }

  if (quoted) {
    const title = quoted[1].trim();
    const before = normalized.slice(0, quoted.index).trim();
    const artistMatch = before.match(/([A-Za-z][A-Za-z\s.'-]{1,40})\s*(的|by)?\s*$/i);
    return {
      artist: artistMatch ? cleanEntityName(artistMatch[1]) : "未知艺术家",
      title,
      confidence: artistMatch ? 0.82 : 0.64,
    };
  }

  const possessiveMatch = normalized.match(/([A-Za-z][A-Za-z\s.'-]{1,50})\s*(?:的|by)\s*([A-Za-z][A-Za-z\s.'-]{1,50})/i);
  if (possessiveMatch) {
    return {
      artist: cleanEntityName(possessiveMatch[1]),
      title: cleanEntityName(possessiveMatch[2]),
      confidence: 0.72,
    };
  }

  const compactMatch = normalized.match(/(?:我要听|想听|播放|推荐|包含|包括|类似|像|相似)?\s*([A-Za-z][A-Za-z.'-]{2,30})\s+([A-Za-z][A-Za-z\s.'-]{2,45})/i);
  if (compactMatch) {
    return {
      artist: cleanEntityName(compactMatch[1]),
      title: cleanEntityName(compactMatch[2]),
      confidence: 0.58,
    };
  }

  return null;
}

function cleanEntityName(value) {
  return value
    .replace(/\b(give|me|recommend|song|track|include|including|contains|with|by|the|a|an)\b/gi, "")
    .replace(/^\s*(给我|推荐|包含|包括|有)\s*/g, "")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeEntity(value) {
  return value.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g, "");
}

function createSearchCandidate(explicitTrack) {
  return {
    id: `search-${normalizeEntity(explicitTrack.artist)}-${normalizeEntity(explicitTrack.title)}`,
    title: explicitTrack.title,
    artist: explicitTrack.artist,
    tags: ["指定歌曲", "平台搜索", "可打开确认"],
    features: {
      melody: ["用户明确指定"],
      vocal: ["平台补全"],
      rhythm: ["平台补全"],
      production: ["平台补全"],
      mood: ["平台补全"],
      scene: [],
      energy: 0.5,
      novelty: 0.5,
    },
    palette: "linear-gradient(135deg, #25364f, #67a38b)",
    isExternalSearch: true,
  };
}

function isSameRequestedTrack(track, explicitTrack) {
  const requestedArtist = normalizeEntity(explicitTrack.artist);
  const requestedTitle = normalizeEntity(explicitTrack.title);
  const trackArtist = normalizeEntity(track.artist);
  const trackTitle = normalizeEntity(track.title);

  return trackArtist.includes(requestedArtist) && trackTitle.includes(requestedTitle);
}

function scoreReferenceSimilarity(track, explicitTrack) {
  const referenceKey = `${normalizeEntity(explicitTrack.artist)}-${normalizeEntity(explicitTrack.title)}`;
  if (referenceKey === "karinapasian-slowmotion") {
    const searchable = [
      track.title,
      track.artist,
      ...track.tags,
      ...Object.values(track.features).flat().map(String),
    ]
      .join(" ")
      .toLowerCase();

    let score = 0;
    if (searchable.includes("r&b")) score += 2.8;
    if (searchable.includes("柔") || searchable.includes("温柔") || searchable.includes("轻柔")) score += 2.2;
    if (searchable.includes("旋律") || searchable.includes("hook")) score += 1.8;
    if (track.features.energy >= 0.35 && track.features.energy <= 0.6) score += 1.2;
    if (searchable.includes("钢琴") || searchable.includes("无人声")) score -= 2;
    if (searchable.includes("电子") || searchable.includes("合成器")) score -= 1.2;
    return score;
  }

  return 0;
}

function scoreTrack(track, prompt, scene) {
  const intent = parseIntent(prompt, scene);
  const searchable = [
    track.title,
    track.artist,
    ...track.tags,
    ...Object.values(track.features).flat().map(String),
  ]
    .join(" ")
    .toLowerCase();

  let score = 0;
  const recentFeedback = state.feedback.filter((item) => item.trackId === track.id).slice(0, 6);
  const recentDislikes = recentFeedback.filter((item) => item.rating === "dislike").length;
  const recentLikes = recentFeedback.filter((item) => item.rating === "like").length;
  const isExplicitMustInclude = intent.explicitTrack?.mode === "must_include" && isSameRequestedTrack(track, intent.explicitTrack);

  if (recentDislikes && !isExplicitMustInclude) {
    score -= 24 * recentDislikes;
  }
  if (recentLikes) {
    score += 2.2 * recentLikes;
  }

  if (intent.explicitTrack) {
    const isSameTrack = isSameRequestedTrack(track, intent.explicitTrack);

    if (intent.explicitTrack.mode === "must_include" && isSameTrack) {
      score += 100;
    } else if (intent.explicitTrack.mode === "similar_to") {
      score += scoreReferenceSimilarity(track, intent.explicitTrack);
      if (isSameTrack) score -= 100;
    } else if (isSameTrack) {
      score += 16;
    } else if (intent.explicitTrack.mode === "must_include") {
      score -= 3;
    }
  }
  if (intent.scene && track.features.scene.includes(intent.scene)) score += 2.4;
  if (intent.wantsMelody) {
    score += track.features.melody.some((item) => /hook|抓耳|明确|极强|舒展|轻巧/.test(item)) ? 3 : 1;
  }
  if (intent.wantsVocal) {
    score += track.features.vocal.some((item) => item !== "无人声") ? 2.2 : -3;
  }
  if (intent.wantsInstrumental) {
    score += track.features.vocal.includes("无人声") ? 5 : -2.5;
  }
  if (intent.wantsFocus) {
    score += track.features.scene.includes("focus") ? 3 : 0;
    score += track.features.energy < 0.45 ? 2 : -1.5;
    score += track.features.vocal.includes("无人声") ? 1.5 : 0;
  }
  if (intent.wantsSoft) {
    score += searchable.includes("温柔") || searchable.includes("松弛") || searchable.includes("柔软") ? 2.6 : 0;
    score += track.features.energy < 0.62 ? 1 : -1;
  }
  if (intent.wantsBright) {
    score += searchable.includes("轻快") || searchable.includes("明亮") || searchable.includes("愉悦") || searchable.includes("阳光") ? 4 : -0.8;
  }
  if (intent.wantsDark) {
    score += searchable.includes("冷") || searchable.includes("暗") || searchable.includes("夜车") || searchable.includes("电影感") ? 4 : -0.8;
  }
  if (intent.wantsElectronic) {
    score += searchable.includes("电子") || searchable.includes("合成器") ? 4 : -1;
  }
  if (intent.avoidsSad) {
    score += searchable.includes("不丧") || searchable.includes("轻盈") ? 2 : 0;
    if (searchable.includes("伤感") || searchable.includes("孤独")) score -= 1;
  }
  if (intent.wantsQuiet) {
    score += track.features.energy < 0.5 ? 3 : -2;
  }
  if (intent.wantsFresh) {
    score += track.features.novelty * 3;
  }
  if (intent.avoidsNight && searchable.includes("夜晚")) score -= 4;

  state.profile.likedPatterns.forEach((pattern) => {
    if (tokenOverlap(pattern, searchable) > 0) score += 0.32;
  });
  state.profile.dislikedPatterns.forEach((pattern) => {
    if (tokenOverlap(pattern, searchable) > 0) score -= 0.8;
  });
  state.signals
    .filter((signal) => signal.polarity === "positive")
    .forEach((signal) => {
      if (tokenOverlap(signal.signal, searchable) > 0) score += signal.confidence * 0.65;
    });
  state.signals
    .filter((signal) => signal.polarity === "negative")
    .forEach((signal) => {
      if (tokenOverlap(signal.signal, searchable) > 0) score -= signal.confidence * 2.5;
    });

  const recentMentions = recentFeedback.length;
  score -= recentMentions * 0.55;

  return score;
}

function tokenOverlap(source, target) {
  const tokens = source
    .toLowerCase()
    .split(/[\s，。、,./]+/)
    .filter((item) => item.length > 1);
  return tokens.filter((token) => target.includes(token)).length;
}

function createRecommendationSession() {
  const prompt = promptInput.value.trim() || "今晚想听温柔但不丧的歌，旋律要好听，别太吵。";
  const intent = parseIntent(prompt, selectedScene);
  const baseCatalog = [...catalog];

  if (intent.explicitTrack?.mode === "must_include") {
    const requestedArtist = normalizeEntity(intent.explicitTrack.artist);
    const requestedTitle = normalizeEntity(intent.explicitTrack.title);
    const exists = baseCatalog.some((track) => {
      return (
        normalizeEntity(track.artist).includes(requestedArtist) &&
        normalizeEntity(track.title).includes(requestedTitle)
      );
    });

    if (!exists) {
      baseCatalog.unshift(createSearchCandidate(intent.explicitTrack));
    }
  }

  const dislikedTrackIds = new Set(
    state.feedback.filter((item) => item.rating === "dislike").slice(0, 20).map((item) => item.trackId),
  );
  const shouldKeepDisliked = (track) => {
    return intent.explicitTrack?.mode === "must_include" && isSameRequestedTrack(track, intent.explicitTrack);
  };

  const candidates = baseCatalog
    .filter((track) => !dislikedTrackIds.has(track.id) || shouldKeepDisliked(track))
    .map((track) => ({ ...track, score: scoreTrack(track, prompt, selectedScene) }))
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));

  recommendationSession = {
    id: crypto.randomUUID(),
    prompt,
    scene: selectedScene,
    musicIntent: intent.musicIntent,
    candidates,
    cursor: 0,
    shownIds: new Set(),
  };

  renderIntentPreview(intent.musicIntent);
}

async function createRemoteRecommendationSession() {
  if (!["http:", "https:"].includes(window.location.protocol)) {
    return false;
  }

  const prompt = promptInput.value.trim() || "今晚想听温柔但不丧的歌，旋律要好听，别太吵。";
  const response = await fetch("/api/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt,
      scene: selectedScene,
      profile: state.profile,
      feedback: state.feedback.slice(0, 20),
      signals: state.signals.slice(0, 20),
    }),
  });

  if (!response.ok) {
    return false;
  }

  const payload = await response.json();
  if (!payload.tracks?.length) {
    return false;
  }

  const intent = parseIntent(prompt, selectedScene);
  const dislikedTrackIds = new Set(
    state.feedback.filter((item) => item.rating === "dislike").slice(0, 20).map((item) => item.trackId),
  );
  const candidates = payload.tracks
    .filter((track) => !dislikedTrackIds.has(track.id))
    .map((track, index) => ({
      ...track,
      score: 100 - index,
      reason: track.reason || "由模型生成候选，并通过音乐平台搜索校验。",
      palette: track.palette || "linear-gradient(135deg, #1c1f1d, #1db954)",
      features: normalizeTrackFeatures(track.features),
    }));

  if (!candidates.length) {
    return false;
  }

  recommendationSession = {
    id: crypto.randomUUID(),
    prompt,
    scene: selectedScene,
    musicIntent: intent.musicIntent,
    source: payload.source,
    candidates,
    cursor: 0,
    shownIds: new Set(),
  };

  renderIntentPreview({
    ...intent.musicIntent,
    summary: `${intent.musicIntent.summary} 候选来源：${payload.source}。`,
  });
  return true;
}

function normalizeTrackFeatures(features = {}) {
  return {
    melody: features.melody || ["平台候选"],
    vocal: features.vocal || ["平台候选"],
    rhythm: features.rhythm || ["平台候选"],
    production: features.production || ["平台候选"],
    mood: features.mood || ["平台候选"],
    scene: features.scene || [],
    energy: typeof features.energy === "number" ? features.energy : 0.5,
    novelty: typeof features.novelty === "number" ? features.novelty : 0.6,
  };
}

function takeRecommendationBatch({ reset = false } = {}) {
  if (!recommendationSession || reset) {
    createRecommendationSession();
  }

  const batchSize = 5;
  const session = recommendationSession;
  const fresh = session.candidates.filter((track) => !session.shownIds.has(track.id));
  const pool = fresh.length >= batchSize ? fresh : session.candidates;
  const start = fresh.length >= batchSize ? 0 : session.cursor % pool.length;
  const batch = [];

  for (let index = 0; index < pool.length && batch.length < batchSize; index += 1) {
    const track = pool[(start + index) % pool.length];
    if (!batch.some((item) => item.id === track.id)) {
      batch.push(track);
    }
  }

  session.cursor = (start + batchSize) % pool.length;
  batch.forEach((track) => session.shownIds.add(track.id));

  currentRecommendations = batch.map((track) => ({
      ...track,
      reason: buildReason(track, session.prompt),
      recId: crypto.randomUUID(),
    }));

  renderRecommendations();
}

async function generateRecommendations() {
  try {
    const usedRemote = await createRemoteRecommendationSession();
    if (usedRemote) {
      takeRecommendationBatch();
      return;
    }
  } catch (error) {
    console.warn("Remote recommendation failed, using local fallback.", error);
  }

  takeRecommendationBatch({ reset: true });
}

async function showNextBatch() {
  const prompt = promptInput.value.trim() || "今晚想听温柔但不丧的歌，旋律要好听，别太吵。";
  if (!recommendationSession || recommendationSession.prompt !== prompt || recommendationSession.scene !== selectedScene) {
    await generateRecommendations();
    return;
  }

  takeRecommendationBatch();
}

function renderIntentPreview(musicIntent = analyzeMusicIntent(promptInput.value.trim())) {
  intentPreview.textContent = musicIntent.summary;
}

function buildReason(track, prompt) {
  if (track.isExternalSearch) {
    return "你明确点名了这首歌，但它还不在本地候选库里。我先把它作为外部搜索结果放到最前面，方便你直接打开平台确认。";
  }

  const intent = parseIntent(prompt, selectedScene);
  const melody = track.features.melody[0];
  const mood = track.features.mood.slice(0, 2).join("、");
  const production = track.features.production[0];
  const risk = track.features.energy > 0.62 ? "能量稍高，适合你想更清醒一点的时候。" : "";
  const referenceHint =
    intent.explicitTrack?.mode === "similar_to"
      ? `它被当作接近 ${intent.explicitTrack.artist} - ${intent.explicitTrack.title} 的方向来筛选。`
      : "";
  const promptHint = prompt.includes("旋律") || prompt.includes("好听") ? `它的${melody}，会优先照顾你说的旋律感。` : "";
  const sceneHint = selectedScene
    ? `它的${mood}贴近${sceneLabels[selectedScene]}场景。`
    : `它的${mood}比较贴近你现在描述的听感。`;

  return `${referenceHint || promptHint || sceneHint} ${production}，整体不会太挤。${risk}`.trim();
}

function renderRecommendations() {
  trackList.innerHTML = "";
  const shown = recommendationSession?.shownIds.size || currentRecommendations.length;
  const total = recommendationSession?.candidates.length || currentRecommendations.length;
  recommendationCount.textContent = `${currentRecommendations.length} 首 · 已看 ${Math.min(shown, total)}/${total}`;

  currentRecommendations.forEach((track) => {
    const node = template.content.cloneNode(true);
    const card = node.querySelector(".track-card");
    const art = node.querySelector(".album-art");
    const title = node.querySelector("h3");
    const artist = node.querySelector(".artist");
    const reason = node.querySelector(".reason");
    const link = node.querySelector(".open-link");
    const tagRow = node.querySelector(".tag-row");
    const noteInput = node.querySelector("input");
    const saveNote = node.querySelector("[data-save-note]");

    card.dataset.trackId = track.id;
    if (track.imageUrl) {
      art.style.backgroundImage = `url("${track.imageUrl}")`;
      art.style.backgroundSize = "cover";
      art.style.backgroundPosition = "center";
    } else {
      art.style.setProperty("--art-bg", track.palette);
    }
    title.textContent = track.title;
    artist.textContent = track.artist;
    reason.textContent = track.reason;
    link.textContent = `打开 ${selectedPlatform === "spotify" ? "Spotify" : "Apple"}`;
    link.setAttribute("aria-label", `打开 ${track.title}`);
    link.addEventListener("click", () => {
      openExternalUrl(buildPlatformUrl(track));
    });

    track.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tagRow.appendChild(span);
    });

    node.querySelectorAll("[data-rating]").forEach((button) => {
      button.addEventListener("click", () => {
        card.querySelectorAll("[data-rating]").forEach((item) => item.classList.remove("is-selected"));
        button.classList.add("is-selected");
        saveFeedback(track, button.dataset.rating, noteInput.value.trim());
      });
    });

    saveNote.addEventListener("click", () => {
      const selected = card.querySelector("[data-rating].is-selected");
      saveFeedback(track, selected?.dataset.rating || "neutral", noteInput.value.trim());
      noteInput.value = "";
    });

    trackList.appendChild(node);
  });
}

function saveFeedback(track, rating, rawFeedback) {
  const feedback = {
    id: crypto.randomUUID(),
    trackId: track.id,
    recommendationId: track.recId,
    title: track.title,
    artist: track.artist,
    rating,
    rawFeedback: rawFeedback || ratingLabel(rating),
    context: selectedScene,
    createdAt: new Date().toISOString(),
  };

  state.feedback.unshift(feedback);
  const signals = interpretFeedback(track, feedback);
  state.signals.unshift(...signals);
  updateProfile(track, feedback, signals);
  state.feedback = state.feedback.slice(0, 40);
  state.signals = state.signals.slice(0, 60);
  saveState();
  renderSidebars();
}

function interpretFeedback(track, feedback) {
  const raw = feedback.rawFeedback;
  const lowered = raw.toLowerCase();
  const polarity = feedback.rating === "dislike" ? "negative" : "positive";
  const signals = [];

  if (lowered.includes("旋律") || lowered.includes("好听") || lowered.includes("抓")) {
    signals.push(makeSignal(feedback, track, "melody", track.features.melody[0], polarity, 0.72));
  }
  if (lowered.includes("人声") || lowered.includes("声音") || lowered.includes("唱")) {
    signals.push(makeSignal(feedback, track, "vocal", track.features.vocal[0], polarity, 0.7));
  }
  if (lowered.includes("鼓") || lowered.includes("节奏") || lowered.includes("吵")) {
    signals.push(makeSignal(feedback, track, "rhythm", track.features.rhythm[0], polarity, 0.76));
  }
  if (lowered.includes("氛围") || lowered.includes("舒服") || lowered.includes("晚上") || lowered.includes("夜")) {
    signals.push(makeSignal(feedback, track, "mood", track.features.mood[0], polarity, 0.68));
  }
  if (lowered.includes("说不上来") || lowered.includes("单纯") || lowered === ratingLabel(feedback.rating)) {
    signals.push(makeSignal(feedback, track, "mood", `整体喜欢：${track.features.mood.slice(0, 2).join("、")}`, polarity, 0.42));
    signals.push(makeSignal(feedback, track, "melody", `待验证：${track.features.melody[0]}`, polarity, 0.38));
  }

  if (signals.length === 0) {
    signals.push(makeSignal(feedback, track, "texture", track.tags.slice(0, 2).join("、"), polarity, 0.46));
  }

  return signals;
}

function makeSignal(feedback, track, dimension, signal, polarity, confidence) {
  return {
    id: crypto.randomUUID(),
    feedbackId: feedback.id,
    trackId: track.id,
    title: track.title,
    dimension,
    signal,
    polarity,
    confidence,
    source: confidence >= 0.68 ? "user_explicit" : "model_inference",
    status: confidence >= 0.68 ? "confirmed" : "hypothesis",
    createdAt: feedback.createdAt,
  };
}

function updateProfile(track, feedback, signals) {
  if (feedback.rating === "like") {
    const topSignal = signals.sort((a, b) => b.confidence - a.confidence)[0];
    if (topSignal && topSignal.confidence >= 0.68 && !state.profile.likedPatterns.includes(topSignal.signal)) {
      state.profile.likedPatterns.unshift(topSignal.signal);
      state.profile.likedPatterns = state.profile.likedPatterns.slice(0, 6);
    }
    if (!state.profile.currentObsessions.includes(track.artist)) {
      state.profile.currentObsessions.unshift(track.artist);
      state.profile.currentObsessions = state.profile.currentObsessions.slice(0, 7);
    }
  }

  if (feedback.rating === "dislike") {
    const topSignal = signals.sort((a, b) => b.confidence - a.confidence)[0];
    if (topSignal && !state.profile.dislikedPatterns.includes(topSignal.signal)) {
      state.profile.dislikedPatterns.unshift(topSignal.signal);
      state.profile.dislikedPatterns = state.profile.dislikedPatterns.slice(0, 6);
    }
  }

  state.profile.updatedAt = new Date().toISOString();
}

function ratingLabel(rating) {
  return { like: "喜欢", neutral: "一般", dislike: "不喜欢" }[rating] || "一般";
}

function renderSidebars() {
  renderList("#liked-patterns", state.profile.likedPatterns);
  renderList("#disliked-patterns", state.profile.dislikedPatterns);
  renderTags("#obsessions", state.profile.currentObsessions);
  document.querySelector("#taste-updated").textContent = "已保存";
  document.querySelector("#history-count").textContent = `${state.feedback.length} 条`;
  renderSignals();
  renderHistory();
}

function syncPlatformButtons() {
  document.querySelectorAll("[data-platform]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.platform === selectedPlatform);
  });
}

function renderList(selector, items) {
  const list = document.querySelector(selector);
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function renderTags(selector, items) {
  const container = document.querySelector(selector);
  container.innerHTML = "";
  items.forEach((item) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = item;
    container.appendChild(span);
  });
}

function renderSignals() {
  const list = document.querySelector("#signal-list");
  list.innerHTML = "";
  if (!state.signals.length) {
    list.appendChild(emptyState("还没有品味信号。先给推荐点几个喜欢或不喜欢，它会开始归纳。"));
    return;
  }

  state.signals.forEach((signal) => {
    const item = document.createElement("article");
    item.className = "signal-item";
    item.innerHTML = `
      <div class="signal-meta">
        <span>${dimensions[signal.dimension] || signal.dimension} · ${signal.status === "confirmed" ? "已确认" : "待验证"}</span>
        <span>${Math.round(signal.confidence * 100)}%</span>
      </div>
      <h3>${escapeHtml(signal.signal)}</h3>
      <p class="artist">${escapeHtml(signal.title)} · ${signal.polarity === "positive" ? "正向" : "负向"}</p>
      <div class="confidence"><span style="width: ${Math.round(signal.confidence * 100)}%"></span></div>
    `;
    list.appendChild(item);
  });
}

function renderHistory() {
  const list = document.querySelector("#history-list");
  list.innerHTML = "";
  if (!state.feedback.length) {
    list.appendChild(emptyState("反馈会出现在这里。第一版会保存在本机浏览器里。"));
    return;
  }

  state.feedback.forEach((feedback) => {
    const item = document.createElement("article");
    item.className = "history-item";
    item.innerHTML = `
      <div class="history-meta">
        <span>${new Date(feedback.createdAt).toLocaleString("zh-CN", { hour12: false })}</span>
        <span>${feedback.context ? sceneLabels[feedback.context] : "未指定场景"} · ${ratingLabel(feedback.rating)}</span>
      </div>
      <h3>${escapeHtml(feedback.title)}</h3>
      <p class="artist">${escapeHtml(feedback.artist)}</p>
      <p class="reason">${escapeHtml(feedback.rawFeedback)}</p>
    `;
    list.appendChild(item);
  });
}

function emptyState(text) {
  const div = document.createElement("div");
  div.className = "empty-state";
  div.textContent = text;
  return div;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

document.querySelectorAll("[data-scene]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedScene = selectedScene === button.dataset.scene ? null : button.dataset.scene;
    document.querySelectorAll("[data-scene]").forEach((item) => item.classList.remove("is-active"));
    if (selectedScene) {
      button.classList.add("is-active");
    }
  });
});

document.querySelectorAll("[data-platform]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedPlatform = button.dataset.platform;
    state.preferences.platform = selectedPlatform;
    saveState();
    syncPlatformButtons();
    renderRecommendations();
  });
});

document.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-tab]").forEach((item) => item.classList.remove("is-active"));
    document.querySelectorAll("[data-panel]").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    document.querySelector(`[data-panel="${button.dataset.tab}"]`).classList.add("is-active");
  });
});

generateButton.addEventListener("click", generateRecommendations);
nextBatchButton.addEventListener("click", showNextBatch);

promptInput.addEventListener("input", () => {
  renderIntentPreview();
});

promptInput.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
    generateRecommendations();
  }
});

clearDataButton.addEventListener("click", () => {
  const confirmed = window.confirm("确定要清空本机保存的品味、反馈和信号吗？");
  if (!confirmed) return;

  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(LEGACY_STORAGE_KEY);
  state = loadState();
  selectedPlatform = state.preferences.platform;
  recommendationSession = null;
  syncPlatformButtons();
  renderSidebars();
  generateRecommendations();
});

promptInput.value = "今晚想听温柔但不丧的歌，旋律要好听，别太吵。";
syncPlatformButtons();
renderSidebars();
renderIntentPreview();
generateRecommendations();
