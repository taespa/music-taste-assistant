# 私人音乐品味助手

一个面向个人音乐推荐的本地 Web 应用。它的核心不是做播放器，而是理解用户的自然语言需求、记录反馈，并把“喜欢/不喜欢/类似某首歌/包含某首歌”转成可执行的推荐逻辑。

## 当前能力

- 自然语言输入音乐需求。
- 区分指定歌曲、包含歌曲、相似歌曲和开放式推荐。
- 支持 Spotify / Apple Music 外部搜索跳转。
- 可选接入 OpenAI + Spotify Search API，生成更大的真实候选池。
- 支持可选场景：夜晚、散步、工作、通勤。
- 支持“换一批”。
- 支持喜欢、一般、不喜欢反馈。
- 用户不喜欢的歌曲会从后续推荐中排除，除非用户明确指定。
- 自动抽象反馈信号，例如旋律、人声、节奏、情绪。
- 使用浏览器本地存储保存品味档案、反馈历史和平台偏好。
- 提供零依赖产品验收测试。

## 本地运行

### 离线模式

直接打开：

```text
index.html
```

或启动本地服务器：

```bash
python3 -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

离线模式会使用内置小候选库，适合验证交互，但推荐数量有限。

### 真实候选池模式

配置环境变量后，用内置后端启动：

```bash
export OPENAI_API_KEY="你的 OpenAI API key"
export SPOTIFY_CLIENT_ID="你的 Spotify Client ID"
export SPOTIFY_CLIENT_SECRET="你的 Spotify Client Secret"
python3 server.py
```

然后访问：

```text
http://localhost:8000
```

这时推荐流程会变成：

```text
用户需求
  -> OpenAI 生成候选歌曲和搜索策略
  -> Spotify Search API 校验真实歌曲、歌手、封面和链接
  -> 前端结合本地反馈排除不喜欢的歌曲
```

没有配置密钥时，`server.py` 仍可运行，但会降级为搜索候选或本地兜底。

## 测试

运行产品验收测试：

```bash
node tests/acceptance.test.js
```

当前测试覆盖：

- 指定歌曲理解。
- 包含歌曲与相似歌曲的语义区别。
- 不同意图对排序的影响。
- Spotify / Apple Music 跳转 URL。
- 平台偏好保存。
- 不喜欢一整批后，不应继续推荐同一批。

详细说明见 [TESTING.md](./TESTING.md)。

## 产品文档

初版产品需求文档见 [music-assistant-prd.md](./music-assistant-prd.md)。

## 当前边界

- 不配置 API 凭证时，候选曲库仍是内置小样本。
- 当前 Spotify 集成使用 Client Credentials + Search API，不读取用户私人歌单，不控制播放。
- 当前 OpenAI 用于候选生成，前端仍保留规则版意图解析作为产品护栏。
- 当前反馈和品味档案保存在本机浏览器，不支持多设备同步。

## 下一阶段

- 把意图解析、候选召回、重排和反馈学习拆成后端服务。
- 扩大候选曲库并引入 embedding 相似检索。
- 增加“更准一点 / 换一批 / 冒险一点”的探索控制。
- 做多人测试后，再评估 iOS 原生 App 或移动端市场。
