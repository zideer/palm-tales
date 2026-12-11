<div align="center">

# 掌心童话 · Palm Tales

**把世界缩小一点，把想象放大一点。**

一个温柔、安静、有一点诗意的原创中文儿童童话网站，收录 **120 个原创小故事**，  
适合 **5—9 岁** 孩子阅读，也适合爸爸妈妈和孩子一起，慢慢读。

[线上访问](https://zideer.github.io/palm-tales/) · [功能特性](#功能特性) · [本地运行](#本地运行) · [部署指南](#部署到-github-pages)

<img src="docs/screenshots/home-desktop.webp" alt="掌心童话首页：森林插画与“把世界缩小一点，把想象放大一点”的主标题" width="960" />

</div>

---

## 项目简介

掌心童话不是一个“读完就走”的故事列表，而是一间可以反复回来的小小故事馆。

- **120 篇完整原创童话**，每篇 500—900 字，无重复的情节套路；
- 按 **森林秘密 / 动物朋友 / 天空与梦想 / 温暖日常 / 成长时光 / 海洋奇遇 / 四季来信 / 想象工坊 / 节日灯火 / 情绪花园** 分成十辑，每辑 12 篇；
- 每篇故事自带 **亲子共读提示**：一段 50—100 字的孩子反思，加 1—2 个可展开的问答；
- 全站插画由 AI 生成并本地化存放，统一为温暖的绘本画风，不依赖任何第三方图片服务；
- 纯前端实现：无登录、无后端、无数据库、无广告、无追踪，收藏只保存在浏览器本地。

视觉上采用奶油纸感底色、森林绿、暖棕与一点天空蓝，配合宋体标题与手绘感的留白排版，希望孩子点开网站时，像翻开一本安静的书。

---

## 功能特性

### 故事阅读

- **故事馆**：卡片式故事墙，支持分类筛选、标签筛选、标题 / 摘要 / 正文全文搜索与四种排序；
- **故事详情**：面包屑、金句摘要、大幅封面、年龄与阅读时长、正文、孩子反思、可展开的亲子问答；
- **阅读器**：小 / 中 / 大三档字号切换并记忆偏好，顶部阅读进度条实时跟随；
- **串门式阅读**：上一篇 / 下一篇、同分类相关推荐、“随便读一篇”随机跳转；
- **每日故事**：按日期稳定选出一篇“今天的童话”，也可以原地换一篇看看。

### 检索与收藏

- 全站搜索弹窗，可搜标题、小动物、正文里的一句话，支持快捷键 `Ctrl / ⌘ + K`；
- 收藏基于 `localStorage` 持久化，导航栏实时显示收藏数量；
- 收藏页支持单篇移除与一键清空，空状态有独立插画。

### 体验细节

- 全站 Hash 路由（`#/...`），GitHub Pages 深链接刷新不白屏；
- 自定义 404 页面 + `public/404.html` 兜底重定向；
- 移动端汉堡菜单、返回顶部按钮、柔和的出现动画与纸纹质感；
- 图片懒加载、加载失败自动切换到本地占位图；
- 无障碍：跳转到正文链接、`aria` 状态、键盘可操作、`prefers-reduced-motion` 降级；
- SEO：页面级 `title` / `description` 更新、Open Graph 信息、`sitemap.xml` 与 `robots.txt`。

---

## 页面结构

| 路由 | 页面 | 说明 |
| --- | --- | --- |
| `#/` | 首页 | 英雄区、每日故事、精选故事、十个主题入口、亲子共读建议 |
| `#/stories` | 故事馆 | 搜索、分类 / 标签筛选、排序、空状态、随机一篇 |
| `#/stories/:id` | 故事详情 | 正文阅读、字号切换、阅读进度、问答展开、收藏、上下篇、相关推荐 |
| `#/category/:slug` | 主题分类 | 十个主题各自的导读与故事列表 |
| `#/themes` | 主题阅读 | 十个“故事口袋”的总览 |
| `#/favorites` | 我的收藏 | 本地收藏列表、移除与清空 |
| `#/about` | 关于我们 | 项目理念、共读方法、隐私说明 |
| 其他任意路径 | 404 | 找不到故事时的温柔提示与返回入口 |

故事馆的筛选条件会同步到地址栏，便于分享与回退，例如：

```text
#/stories?q=月亮
#/stories?category=forest&tag=想象&sort=short
```

> `q` 搜索词 · `category` 分类 · `tag` 标签 · `sort` 排序（`short` 最短优先 / `long` 最长优先 / `newest` / `oldest`）

---

## 故事与主题

| 主题 | 辑数 | 篇数 | 关键词 |
| --- | --- | --- | --- |
| 森林秘密 Forest Secrets | 第一辑 · 森林里的小秘密 | 12 | 树影、蘑菇、借月光、蜗牛邮差、树洞回声、最后一片叶子 |
| 动物朋友 Animal Friends | 第二辑 · 小动物的大心事 | 12 | 怕雨的小鸭、不会说谢谢的狐狸、大耳朵小象、鲸鱼背上的小岛 |
| 天空与梦想 Sky & Dreams | 第三辑 · 天空与梦的旅行 | 12 | 云朵旅行箱、池塘里的月亮、星星邮局、晚霞的调色盘 |
| 温暖日常 Daily Warmth | 第四辑 · 藏在生活里的温柔 | 12 | 爸爸的旧伞、妈妈藏起的星星、冰箱留言条、第一颗掉的牙 |
| 成长时光 Growing Up | 第五辑 · 长大一点点 | 12 | 蒲公英的远方、旧玩具的新家、第一次自己睡、明年再见小燕子 |
| 海洋奇遇 Ocean Adventures | 第六辑 · 海洋的蓝信封 | 12 | 灯塔最后一夜、会唱歌的贝壳、小章鱼的八个口袋、深海月亮鱼 |
| 四季来信 Letters of Seasons | 第七辑 · 四季的信箱 | 12 | 第一片雪的地址、春天的门把手、秋天的邮差、大雪寄来的包裹 |
| 想象工坊 The Imagine Workshop | 第八辑 · 想象工坊 | 12 | 会走路的书架、铅笔的暑假、影子交换店、火柴盒里的剧院 |
| 节日灯火 Festival Lights | 第九辑 · 节日灯火 | 12 | 元宵兔子灯、端午粽子船、中秋月饼模子、冬至饺子耳朵 |
| 情绪花园 The Feeling Garden | 第十辑 · 情绪小花园 | 12 | 生气的小刺球、害羞的雾、担心口袋、害怕打雷的小鼓 |

主题覆盖友谊、家人、分享、勇气、自信、善良、误会、等待、自然变化、小小告别、成长、想象、责任、接纳差异、感恩与共情；新五辑再向外延伸出海洋与远航、四季流转、万物有灵、传统节日与情绪认识。每篇故事的数据都放在 `src/data/stories/` 下，一个文件一篇，字段结构统一，便于维护和扩展。

---

## 技术栈

| 类别 | 选型 |
| --- | --- |
| 构建工具 | [Vite 5](https://vitejs.dev/) |
| 语言 | 原生 HTML / CSS / JavaScript（ES Modules） |
| 框架 | 无（不依赖 React / Vue / Next.js） |
| 动画 | 纯 CSS 动画与过渡，无动画库 |
| 路由 | 自实现 Hash 路由，无路由库 |
| 状态 | `localStorage` + 自定义事件，无状态库 |
| 生产依赖 | **零**；开发依赖仅 `vite` |

---

## 目录结构

```text
palm-tales/
├─ .github/workflows/deploy.yml   # GitHub Pages 自动构建与部署
├─ docs/screenshots/              # README 使用的真实截图（WebP）
├─ public/
│  ├─ 404.html                    # Pages 兜底重定向页
│  ├─ favicon.svg
│  ├─ robots.txt
│  ├─ sitemap.xml                 # 构建前自动生成
│  └─ images/
│     ├─ hero/                    # 首页主视觉
│     ├─ decorations/             # 分类、空状态、404 等装饰插画
│     └─ stories/                 # 120 张故事封面
├─ scripts/
│  ├─ generate-sitemap.mjs        # 扫描故事数据生成 sitemap
│  └─ validate-content.mjs        # 故事内容完整性校验
├─ src/
│  ├─ app.js                      # 路由分发与全局交互
│  ├─ main.js                     # 样式与启动入口
│  ├─ assets/
│  ├─ components/                 # 页头、页脚、故事卡片、搜索弹窗、Toast 等
│  ├─ data/
│  │  ├─ categories.js            # 十个主题分类
│  │  └─ stories/                 # 120 篇故事，一篇一个文件
│  ├─ pages/                      # 首页、故事馆、详情、分类、主题、收藏、关于、404
│  ├─ styles/                     # base / layout / components / pages 四层样式
│  └─ utils/                      # 路由、存储、SEO、图片工具
├─ index.html
├─ package.json
└─ vite.config.js
```

---

## 本地运行

环境要求：Node.js 18+（推荐 20 LTS）。

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev

# 3. 生产构建（自动先生成 sitemap.xml）
npm run build

# 4. 本地预览构建产物
npm run preview
```

开发服务器默认地址为 `http://localhost:5173/palm-tales/`；预览地址为 `http://localhost:4173/palm-tales/`。

### 内容校验与站点地图

```bash
npm run validate   # 校验篇数、ID 唯一性、正文字数、问答、封面路径等
npm run sitemap    # 手动重新生成 public/sitemap.xml
```

`npm run build` 会通过 `prebuild` 自动执行一次 sitemap 生成；校验脚本建议在新增或修改故事后手动运行。

---

## 部署到 GitHub Pages

项目已内置 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，推送到 `main` 分支即自动构建并发布。

### 一次性配置

1. 在 GitHub 新建仓库 `palm-tales`，把本项目推送到 `main` 分支；
2. 打开仓库 **Settings → Pages**；
3. 在 **Build and deployment** 中，把 **Source** 设为 **GitHub Actions**；
4. 回到 **Actions** 页面，等待 `Deploy to GitHub Pages` 工作流完成；
5. 访问 `https://<用户名>.github.io/palm-tales/`。

工作流做了这些事：

- Node 20 环境，`npm ci` 安装依赖；
- `npm run build` 构建到 `dist/`（含 sitemap 生成）；
- 使用 `actions/configure-pages`、`actions/upload-pages-artifact` 与 `actions/deploy-pages` 发布；
- 权限为 `contents: read`、`pages: write`、`id-token: write`，并配置了 `pages` 并发组。

### 路径说明

[`vite.config.js`](vite.config.js) 中 `base: '/palm-tales/'` 对应仓库名。如果你把仓库改名，或部署到自定义域名根路径，请同步修改：

```js
export default defineConfig({
  base: '/palm-tales/' // 改成新的仓库名，或 '/'
});
```

同时更新 `index.html` 中的 canonical / Open Graph 地址、`src/utils/seo.js` 里的站点地址与 `scripts/generate-sitemap.mjs` 里的 `base`。

### 为什么深链接刷新不会白屏

全站使用 Hash 路由，形如 `#/stories/borrow-the-moon`，服务器始终请求 `index.html`。此外 `public/404.html` 提供了兜底跳转：

```text
https://<用户名>.github.io/palm-tales/#/故事路径
```

即使手输了不存在的页面地址，也会在约 2.6 秒后回到站内首页。

---

## 新增一篇故事

1. 在 `src/data/stories/` 新建文件，例如 `story-31-a-new-story.js`；
2. 按统一结构导出默认对象：

```js
export default {
  number: 31,
  id: 'a-new-story',              // 唯一，出现在 URL 中，只用小写字母与连字符
  title: '故事标题',
  category: 'forest',             // forest / animals / sky / daily / growth / ocean / seasons / imagination / festivals / emotions
  collection: '第一辑 · 森林里的小秘密',
  age: '5—8岁',
  minutes: 4,                     // 预计阅读分钟数
  excerpt: '一句可以印在扉页上的话。',
  cover: 'stories/31-a-new-story.webp',
  coverAlt: '对封面画面的具体中文描述，供读屏使用',
  tags: ['分享', '想象', '温暖'],
  paragraphs: ['第一段。', '第二段。'],
  reflection: '50—100 字的孩子反思，用一个温柔的问题收尾。',
  questions: [
    {
      q: '可以问孩子的问题？',
      a: '参考答案与给家长的引导建议。'
    }
  ]
};
```

3. 把封面放进 `public/images/stories/`，命名与 `cover` 字段一致（建议 WebP，宽高约 1024×720）；
4. 运行 `npm run validate` 检查字数、字段与图片路径；
5. 运行 `npm run sitemap`（或直接 `npm run build`）更新站点地图。

故事文件通过 `import.meta.glob` 自动注册，无需修改任何索引文件；首页“精选故事”可在 `src/data/stories/index.js` 的 `featuredIds` 中调整。

### 新增主题分类

编辑 `src/data/categories.js`，追加 `slug`、`name`、`en`、`tagline`、`description`、`cover`、`coverAlt` 即可。分类页、主题页、筛选器与 sitemap 都会自动读取。

---

## 插画资源

- 所有图片都存放在 `public/images/`，页面中通过 `src/utils/image.js` 的 `asset()` 拼接 `BASE_URL` 访问；
- 统一使用 WebP 格式，全站图片总量约 15 MB；
- 每张图片都必须提供具体的中文 `alt`，描述画面而不是重复标题；
- 图片加载失败时，`imageTag()` 会自动切换到本地占位图 `decorations/placeholder.svg`；
- AI 生成的原图（`vibe_images/`）不参与构建，已加入 `.gitignore`。

---

## 浏览器兼容与移动适配

- 支持现代常青浏览器：Chrome / Edge 90+、Safari 15+、Firefox 90+；
- 移动端覆盖 iOS Safari 15+ 与 Android Chrome，最小支持宽度 300px；
- 断点约在 1080px / 900px / 720px / 520px，桌面双栏在窄屏自动折叠为单栏；
- 首页、故事馆、详情页、主题页在 1440px 与 390px 宽度下均无横向滚动；
- 尊重系统“减少动态效果”设置，开启后关闭大部分动画与平滑滚动。

---

## 隐私说明

- 全站为静态站点，**不收集任何儿童或家长的个人信息**；
- 无账号、无表单提交、无第三方统计、无广告脚本、无 Cookie 追踪；
- 收藏与字号偏好仅写入当前浏览器的 `localStorage`，可随时通过浏览器设置清除；
- 所有图片本地托管，不向第三方图片服务发起请求。

---

## 截图

### 桌面端

| 首页 | 故事馆 |
| --- | --- |
| <img src="docs/screenshots/home-desktop.webp" alt="首页：森林主视觉与每日故事" /> | <img src="docs/screenshots/stories-desktop.webp" alt="故事馆：筛选栏与故事卡片墙" /> |

| 故事阅读 | 主题阅读 |
| --- | --- |
| <img src="docs/screenshots/story-reading-desktop.webp" alt="故事详情：正文排版与阅读进度" /> | <img src="docs/screenshots/themes-desktop.webp" alt="主题阅读：十个故事口袋" /> |

| 全站搜索 | 我的收藏 |
| --- | --- |
| <img src="docs/screenshots/search-modal-desktop.webp" alt="搜索弹窗：输入“狐狸”后的搜索结果" /> | <img src="docs/screenshots/favorites-desktop.webp" alt="收藏页：三篇已收藏的故事" /> |

| 关于我们 | 404 |
| --- | --- |
| <img src="docs/screenshots/about-desktop.webp" alt="关于我们：项目理念与共读建议" /> | <img src="docs/screenshots/not-found-desktop.webp" alt="404 页面：故事书刚刚打了个盹" /> |

### 移动端（390 × 844）

| 首页 | 故事馆 | 故事详情 | 导航菜单 |
| --- | --- | --- | --- |
| <img src="docs/screenshots/mobile-home.webp" alt="移动端首页" width="200" /> | <img src="docs/screenshots/mobile-stories.webp" alt="移动端故事馆" width="200" /> | <img src="docs/screenshots/mobile-story.webp" alt="移动端故事详情" width="200" /> | <img src="docs/screenshots/mobile-menu.webp" alt="移动端展开的导航菜单" width="200" /> |

> 截图均为项目真实运行画面，存放在 [`docs/screenshots/`](docs/screenshots/)，格式为 WebP。

---

## 版权与使用

故事文本与插画均为本项目原创内容，欢迎在家庭与课堂中阅读、共读；未经许可，请勿将故事或插画用于商业用途或再分发。代码部分可自由参考学习。

<div align="center">

---

**愿每个孩子，都有一片可以装进口袋的森林。**

</div>
