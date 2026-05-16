const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "script.js"), "utf8");
const appSource = source.split('document.querySelectorAll("[data-scene]")')[0];

function createElementMock() {
  return {
    value: "",
    textContent: "",
    innerHTML: "",
    dataset: {},
    style: { setProperty() {} },
    classList: { add() {}, remove() {}, toggle() {} },
    addEventListener() {},
    appendChild() {},
    setAttribute() {},
    querySelector() {
      return createElementMock();
    },
    querySelectorAll() {
      return [];
    },
  };
}

function loadApp() {
  const elements = new Map();
  const documentMock = {
    querySelector(selector) {
      if (!elements.has(selector)) {
        elements.set(selector, createElementMock());
      }
      return elements.get(selector);
    },
    querySelectorAll() {
      return [];
    },
    createElement() {
      return createElementMock();
    },
  };

  const sandbox = {
    console,
    document: documentMock,
    localStorage: {
      store: new Map(),
      getItem(key) {
        return this.store.get(key) || null;
      },
      setItem(key, value) {
        this.store.set(key, value);
      },
      removeItem(key) {
        this.store.delete(key);
      },
    },
    crypto: { randomUUID: () => `test-${Math.random().toString(16).slice(2)}` },
    structuredClone: (value) => JSON.parse(JSON.stringify(value)),
    window: { open() {}, location: { href: "" }, confirm: () => true },
  };

  vm.createContext(sandbox);
  vm.runInContext(
    `${appSource}
      globalThis.__app = {
        analyzeMusicIntent,
        buildPlatformUrl,
        createRecommendationSession,
        createSearchCandidate,
        parseIntent,
        scoreTrack,
        saveFeedback,
        setPrompt(value) { promptInput.value = value; },
        setScene(value) { selectedScene = value; },
        setPlatform(value) { selectedPlatform = value; },
        persistPlatform(value) {
          selectedPlatform = value;
          state.preferences.platform = value;
          saveState();
        },
        getSession() { return recommendationSession; },
        getState() { return state; },
        getStoredState() { return JSON.parse(localStorage.getItem(STORAGE_KEY)); },
      };
    `,
    sandbox,
    { filename: "script.js" },
  );

  return sandbox.__app;
}

function topTitles(session, count = 5) {
  return session.candidates.slice(0, count).map((track) => `${track.artist} - ${track.title}`);
}

const tests = [
  {
    name: "understands direct play request as a specific track lookup",
    run(app) {
      const intent = app.analyzeMusicIntent("我要听karinaPasian 的slow motion");
      assert.equal(intent.action, "play_track");
      assert.equal(intent.track.artist, "Karina Pasian");
      assert.equal(intent.track.title, "Slow Motion");
    },
  },
  {
    name: "understands recommend named track as a specific track lookup",
    run(app) {
      const intent = app.analyzeMusicIntent("给我推荐karinaPasian 的slow motion");
      assert.equal(intent.action, "recommend_track");
      assert.equal(intent.track.artist, "Karina Pasian");
      assert.equal(intent.track.title, "Slow Motion");
    },
  },
  {
    name: "include request must add the requested track as the first candidate",
    run(app) {
      app.setPrompt("给我推荐包含karinaPasian 的slow motion");
      app.setScene(null);
      app.createRecommendationSession();
      const titles = topTitles(app.getSession());
      assert.equal(titles[0], "Karina Pasian - Slow Motion");
    },
  },
  {
    name: "similar request must not insert the original track",
    run(app) {
      app.setPrompt("给我推荐类似karinaPasian 的slow motion");
      app.setScene(null);
      app.createRecommendationSession();
      const titles = topTitles(app.getSession());
      assert(!titles.includes("Karina Pasian - Slow Motion"));
      assert(titles.some((title) => /Frank Ocean|Kali Uchis|Steve Lacy|HONNE/.test(title)));
    },
  },
  {
    name: "prompt intent can move a non-default song to the top",
    run(app) {
      app.setPrompt("想听纯音乐钢琴，适合工作");
      app.setScene(null);
      app.createRecommendationSession();
      assert.equal(topTitles(app.getSession(), 1)[0], "Ryuichi Sakamoto - Merry Christmas Mr. Lawrence");
    },
  },
  {
    name: "negative intent avoids night-coded results",
    run(app) {
      app.setPrompt("不要夜晚感，来点新鲜的旋律");
      app.setScene(null);
      app.createRecommendationSession();
      assert.notEqual(topTitles(app.getSession(), 1)[0], "Men I Trust - Show Me How");
    },
  },
  {
    name: "Spotify URL opens a platform search query",
    run(app) {
      app.setPlatform("spotify");
      const url = app.buildPlatformUrl({ artist: "Karina Pasian", title: "Slow Motion" });
      assert.equal(url, "https://open.spotify.com/search/Karina%20Pasian%20Slow%20Motion");
    },
  },
  {
    name: "Apple Music URL opens a platform search query",
    run(app) {
      app.setPlatform("apple");
      const url = app.buildPlatformUrl({ artist: "Karina Pasian", title: "Slow Motion" });
      assert.equal(url, "https://music.apple.com/search?term=Karina%20Pasian%20Slow%20Motion");
    },
  },
  {
    name: "platform preference is persisted",
    run(app) {
      app.persistPlatform("apple");
      assert.equal(app.getStoredState().preferences.platform, "apple");
    },
  },
  {
    name: "disliked first batch is excluded from the next recommendation session",
    run(app) {
      app.setPrompt("今晚想听温柔但不丧的歌，旋律要好听，别太吵。");
      app.setScene(null);
      app.createRecommendationSession();
      const firstBatch = app.getSession().candidates.slice(0, 5);

      firstBatch.forEach((track) => {
        app.saveFeedback({ ...track, recId: "test-rec" }, "dislike", "不喜欢");
      });

      app.createRecommendationSession();
      const nextBatchIds = new Set(app.getSession().candidates.slice(0, 5).map((track) => track.id));
      firstBatch.forEach((track) => {
        assert(!nextBatchIds.has(track.id), `${track.title} should have been excluded after dislike`);
      });
    },
  },
];

let passed = 0;
for (const test of tests) {
  const app = loadApp();
  try {
    test.run(app);
    passed += 1;
    console.log(`PASS ${test.name}`);
  } catch (error) {
    console.error(`FAIL ${test.name}`);
    console.error(error);
    process.exitCode = 1;
    break;
  }
}

if (process.exitCode !== 1) {
  console.log(`\n${passed}/${tests.length} acceptance tests passed.`);
}
