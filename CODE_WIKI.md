# 一楼越千年，忧乐照江湖——岳阳楼“忧乐精神”数字导览 — Code Wiki

> 本文档面向维护者与二次开发者，系统说明该项目的定位、架构、页面结构、JavaScript 模块、CSS 设计系统、交互流程、静态资源及扩展方式。

---

## 目录

1. [项目概览](#1-项目概览)
2. [快速开始](#2-快速开始)
3. [整体架构](#3-整体架构)
4. [页面结构（index.html）](#4-页面结构indexhtml)
5. [JavaScript 模块详解（js/app.js）](#5-javascript-模块详解jsappjs)
6. [CSS 设计系统（css/style.css）](#6-css-设计系统cssstylecss)
7. [交互功能总览](#7-交互功能总览)
8. [静态资源与版权](#8-静态资源与版权)
9. [可访问性与渐进增强](#9-可访问性与渐进增强)
10. [扩展与维护指南](#10-扩展与维护指南)
11. [已知约束与观察](#11-已知约束与观察)
12. [修改速查表](#12-修改速查表)

---

## 1. 项目概览

### 1.1 项目定位

「一楼越千年，忧乐照江湖——岳阳楼“忧乐精神”数字导览」是一个**零依赖、零构建、纯静态的单页文化导览网站**，以岳阳楼与忧乐精神为主线，融合历史沿革、建筑特色、诗文文化、游览路线、洞庭南路街区更新与互动问答六大内容板块；内容中融入中华优秀传统文化、习近平文化思想与建设文化强国等思政元素，并结合洞庭南路文创、非遗、演艺等新业态，提供沉浸式数字导览体验。

### 1.2 核心特征

| 特征 | 说明 |
| --- | --- |
| 纯静态 | 仅由 HTML / CSS / JS 与本地图片组成，无后端、无数据库、无 API 请求 |
| 零构建 | 没有 `package.json`、打包器、预处理器或第三方库，浏览器可直接运行 |
| 零外部依赖 | 字体使用系统字体栈，图标与插画全部为内联 SVG，不加载任何 CDN 资源 |
| 单页锚点导航 | 所有内容在同一页面，通过 `#history` 等哈希锚点跳转，不使用前端路由 |
| 数据驱动渲染 | 历史、建筑、诗文、路线、问答数据集中在 `js/app.js` 顶部，由脚本渲染到 HTML 容器 |
| 动效丰富 | 加载动画、滚动揭示、数字滚动、SVG 路径描绘、扫描线、灯笼呼吸等，均尊重 `prefers-reduced-motion` |
| 无状态持久化 | 不写入 `localStorage` / `sessionStorage` / Cookie，刷新即重置 |

### 1.3 技术栈

| 层级 | 技术 |
| --- | --- |
| 结构 | HTML5（语义化标签、ARIA、内联 SVG） |
| 样式 | 原生 CSS3（自定义属性、Grid/Flex、clamp 流体排版、媒体查询、关键帧动画） |
| 行为 | 原生 JavaScript（ES6+ 语法，IIFE 封装，`IntersectionObserver`，`requestAnimationFrame`） |
| 资源 | 8 张本地 JPG 图片（Wikimedia Commons / 公有领域，详见[第 8 节](#8-静态资源与版权)） |

### 1.4 目录结构

```text
yueyangtower/
├── 点此启动.bat            # 一键启动脚本：双击直接用默认浏览器打开 index.html
├── .gitignore              # 忽略 .idea/、预览临时产物与系统临时文件
├── index.html              # 唯一页面：结构、内联 SVG、全部板块骨架（874 行）
├── css/
│   └── style.css           # 全站样式：设计令牌、组件、动效、响应式（约 4001 行）
├── js/
│   └── app.js              # 全站交互与数据（975 行，单 IIFE）
├── assets/
│   └── images/             # 8 张 JPG 图片（总计约 5.5 MB）
│       ├── hero-tower.jpg      # 首屏主视觉 / 主楼路线点位
│       ├── tower-front.jpg     # 建筑特色主图（主楼正面）
│       ├── ancient-1804.jpg    # 历史沿革古图 / 洞庭湖岸点位
│       ├── entrance.jpg        # 巴陵胜状入口点位
│       ├── zhanyue-gate.jpg    # 瞻岳门点位
│       ├── tower-side.jpg      # 多个亭台点位复用图
│       ├── wooden-screen.jpg   # 诗文文化旁图（《岳阳楼记》木雕屏）
│       └── caisson.jpg         # 建筑特色藻井小卡
└── CODE_WIKI.md            # 本文档
```

---

## 2. 快速开始

因无构建步骤，任选一种方式即可运行：

```text
方式一（推荐）：双击项目根目录的 点此启动.bat，脚本会直接用系统默认浏览器打开 index.html，无需启动本地服务器。
方式二：直接双击 index.html，用浏览器打开（file:// 协议）。
方式三：使用任意静态服务器（适合需要 http 协议的场景）：
cd d:\yueyangtower
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

部署时只需将整个目录作为静态站点托管（GitHub Pages / Nginx / 对象存储等），无需任何构建命令。

---

## 3. 整体架构

### 3.1 分层架构

```mermaid
flowchart TB
    subgraph Browser["浏览器运行时"]
        HTML["index.html<br/>页面骨架 + 静态文本 + 内联 SVG + ARIA"]
        CSS["css/style.css<br/>设计令牌 + 布局 + 动效 + 响应式"]
        JS["js/app.js<br/>IIFE：数据字典 + setup* 模块"]
        IMG["assets/images/*.jpg"]
    end
    HTML -->|"link 引入"| CSS
    HTML -->|"script 引入（body 末尾）"| JS
    JS -->|"getElementById / querySelector 挂载与渲染"| HTML
    JS -->|"设置 class / style / dataset"| CSS
    HTML -->|"img src"| IMG
    JS -->|"路线详情动态注入 img src"| IMG
    JS -->|"IntersectionObserver / scroll / click / keydown"| HTML
```

### 3.2 页面渲染模型

项目采用 **「静态骨架 + JS 局部渲染」** 的混合模式：

- **静态写在 HTML 中**：首屏 Hero、历史时间轴列表按钮（6 个 `history-item`）、建筑图上的 5 个热点按钮（`arch-pin`）、洞庭南路插画与数据块、页脚、以及各板块的标题区。
- **由 `app.js` 数据驱动渲染**：
  - 建筑特色：`#archTabs`、`#archDetail`
  - 诗文文化：`#poemTabs`、`#poemText` 及右侧标题/注释/图注
  - 游览路线：`#routeMarkers`、`#modeTabs`、`#routeStops`、`#routeDetail`、SVG 路径 `d`
  - 互动问答：`#quizMain` 的全部内容（开始页 / 题目页 / 结果页）
  - 历史沿革：`#historyEra`、`#historyYear`、`#historyTitle`、`#historyDesc` 由 `historyData` 填充
- **CSS 通过状态类切换视觉**：`body.is-loading` / `body.is-ready`、`is-hidden`、`is-active`、`in`、`is-open`、`is-swapped`、`is-in`、`is-correct`、`is-wrong`、`is-dim`、`is-swapping`、`is-scrolled` 等。

### 3.3 启动时序

```mermaid
sequenceDiagram
    participant B as 浏览器
    participant D as document
    participant L as runLoader()
    participant Boot as boot()
    participant M as setup* 模块
    B->>D: 解析 HTML / CSS / 引入 app.js
    D->>D: readyState 判断
    alt readyState === "loading"
        D->>D: 监听 DOMContentLoaded
    end
    D->>L: init()
    L->>L: 启动进度动画（900ms，减弱动效 160ms）
    L->>L: 进度到达 100%（或兜底定时器）
    L->>D: body: 移除 is-loading，添加 is-ready
    L->>D: #loader 添加 is-hidden，750ms 后 aria-hidden=true
    L->>Boot: callback() → boot()
    Boot->>Boot: 更新页脚年份 #year
    Boot->>M: setupNav / setupHistory / setupArch / setupPoem / setupRoute / setupQuiz / setupObservers
    M->>D: 渲染动态内容、绑定事件、启动观察器
```

关键点：

- 脚本位于 `</body>` 前（`index.html:872`），并以 `DOMContentLoaded` 兜底。
- 加载层完全结束后才调用 `boot()`，保证所有 DOM 在初始化时已就绪，同时让首屏入场动画在 `body.is-ready` 之后触发。
- 初始化完成后页面进入无网络请求、无定时轮询的纯事件驱动状态（除 CSS 动画与 `requestAnimationFrame` 过渡外）。

---

## 4. 页面结构（index.html）

### 4.1 文档头与 head

`index.html:1-19`

| 项 | 内容 |
| --- | --- |
| 语言 | `lang="zh-CN"` |
| 视口 | `width=device-width, initial-scale=1` |
| 标题 | `一楼越千年，忧乐照江湖——岳阳楼“忧乐精神”数字导览` |
| 描述 | 以岳阳楼“忧乐精神”为主线，从《岳阳楼记》出发，含历史、建筑、诗文、路线、洞庭南路与问答 |
| 主题色 | `#06151a` |
| Favicon | 内联 SVG data URI（金色楼阁线稿） |
| 样式 | `css/style.css` |
| no-JS 降级 | `<noscript><style>` 强制 `#app` 可见、隐藏 `.loader`、`.reveal` 恢复可见、`body` 可滚动 |

### 4.2 板块与锚点总览

| 顺序 | 锚点 ID | 板块 | 行号范围 | 主要内容与 JS 挂钩 |
| --- | --- | --- | --- | --- |
| — | — | 噪点覆盖层 `.grain` | 21 | 固定全屏 SVG 噪点纹理，`pointer-events:none` |
| — | `#loader` | 加载层 | 23-33 | 进度条 `#loaderBar`、百分比 `#loaderPct`、文案 `#loaderText` |
| — | `#nav` | 顶部导航 | 35-60 | 桌面导航 `.nav-links`、指示器 `.nav-indicator`、移动菜单按钮 `#menuToggle`、滚动进度 `#navProgress` |
| — | `#mobileMenu` | 移动端菜单 | 62-69 | 6 个锚点链接 |
| — | `#app` | 主内容容器 | 71 | 初始 `opacity:0`，`body.is-ready` 后显示 |
| 首屏 | `#top` | Hero | 73-150 | 主图、主副标题、行动按钮、三项统计计数 `[data-count]`、竖排题句、底部波浪 SVG |
| 01 | `#history` | 历史沿革 | 152-217 | 左侧古图与叠加信息 `#historyEra/#historyYear/#historyTitle/#historyDesc`；右侧时间轴 `#historyList`（6 个 `button.history-item`）+ 进度线 `#historyProgress` |
| 02 | `#architecture` | 建筑特色 | 219-278 | 主图 `tower-front.jpg` + 5 个热点 `.arch-pin[data-key]` + 藻井小卡；右侧 `#archTabs`、`#archDetail`、三项指标、引文 |
| 03 | `#poetry` | 诗文文化 | 281-356 | `#poemTabs`；左侧诗卷 `#poemText`、`#poemFoot`；右侧木雕屏图与图注 `#poemPhotoCaption`、`#poemDynasty/#poemTitle/#poemAuthor/#poemNote`；底部楹联条与「忧乐精神 · 习近平文化思想」双卡区 `.thought-extension--culture`（328-354） |
| 04 | `#route` | 游览路线 | 358-478 | 左侧 SVG 导览图（`#routeMap`，380-453）与 `#routeMarkers`、三条路径 `#routePathBase/#routePathDash/#routePath`；右侧 `#modeTabs`、统计 `#routeTime/#routeDistance/#routeCount`、`#routeStops`、`#routeDetail`；底部游览信息条 |
| 05 | `#dongting-south` | 洞庭南路巨变 | 481-774 | 顶部「守护好一江碧水」华龙码头金句横幅 `.quote-banner`（492-506）；左侧 SVG 夜景插画、街名标签、改造前后对比；右侧 6 项统计数字 `[data-count]` 与四段故事 `ol.street-story`；底部「思想延伸」`.thought-extension`（728-772，含忧乐精神 / 文脉守护 / 长江文化 / 文旅融合四张 `.thought-card`，2×2 网格） |
| 06 | `#quiz` | 互动问答 | 777-827 | 左侧圆环进度 `#quizRingProgress`、`#quizRingNum`、`#quizAsideLabel`、`#quizAsideScore`；右侧 `#quizMain`（814-824） |
| — | — | 页脚 `.footer` | 830-870 | 品牌、页脚导航、`details.footer-credits` 影像与资料说明（含金句及文化思想引文出处，854-862）、动态年份 `#year` |
| — | — | 脚本引入 | 872 | `js/app.js` |

### 4.3 各板块细节

#### 加载层与导航

- `.loader` 为 `position:fixed; inset:0; z-index:300`，内含楼阁线稿、标题「岳陽樓」、四段文案、进度轨道与百分比。
- `header.nav` 为悬浮胶囊式玻璃拟态导航：`position:fixed; top:18px; max-width:1240px`，三列 Grid（品牌 / 导航链接 / 右侧标注）。滚动超过 24px 时添加 `.is-scrolled`（上移、变矮、背景加深）。
- 桌面导航的 `.nav-indicator` 是一块随当前激活项/悬停项滑动的下划线指示层；滚动进度条 `#navProgress` 通过 `transform: scaleX()` 驱动。
- 移动端菜单 `#mobileMenu` 通过 `.is-open` 显隐，受 `aria-hidden` 与按钮 `aria-expanded` 同步控制。

#### 首屏（Hero）

- 背景图 `hero-tower.jpg`（`fetchpriority="high"`）叠加遮罩、网格、光晕球 `.orb-a/.orb-b` 与底部双层波浪 SVG（`wave-1` 金色、`wave-2` 青绿，均为无限平移动画）。
- 三项核心数据用 `data-count` + `data-dec` 声明，进入视口后由 JS 做数字滚动：
  - `1700`（0 位小数）年历史沿革
  - `19.42`（2 位小数）米主楼通高
  - `3`（0 位小数）层飞檐盔顶
- 眉题为「忧乐精神 · 千年回响」，副标题「一楼越千年，忧乐照江湖」，与作品名称「一楼越千年，忧乐照江湖——岳阳楼“忧乐精神”数字导览」呼应。
- 右侧竖排题句「洞庭天下水 / 岳阳天下楼」+ 朱红印章「岳陽樓」+ 出处「明 · 魏允贞《岳阳楼》」。
- 底部元信息：湖南 · 岳阳 / 全国重点文物保护单位 / 国家 5A 级旅游景区；滚动提示 `.hero-scroll`。

#### 01 历史沿革

- 左侧 `.history-visual` 在桌面端 `position:sticky; top:108px`，展示《巴陵县志》古图与当前选中节点的年份/朝代/标题/描述。
- 右侧 `#historyList` 为 6 个 `button.history-item`（`role="tab"`，`aria-selected`），每个按钮内静态写有年份、标签、标题与摘要。
- 时间轴左侧有竖向 `.history-progress`，高度随选中项 `offsetTop + 28px` 动画变化。
- 三个层次的文本需要注意：按钮上的简短摘要写在 HTML；左侧叠加的详细描述来自 `app.js` 的 `historyData`；两处内容语义一致但文案不完全相同（详见[第 11 节](#11-已知约束与观察)）。

#### 02 建筑特色

- 主图 `tower-front.jpg` 上叠有网格 `.arch-grid`、扫描光 `.arch-scan`、渐隐遮罩与提示标签「点击金点 · 拆解名楼」。
- 5 个热点按钮 `.arch-pin` 使用 CSS 变量 `--x/--y` 定位，`data-key` 取值：`roof`、`eave`、`dougong`、`column`、`joint`，分别对应 5 个建筑细部。
- 右侧 `#archTabs` 与 `#archDetail` 由 JS 从 `archData` 渲染；`#archDetail` 渲染序号、标题、英文名、描述与 `facts` 列表。
- 下方藻井小卡使用 `caisson.jpg`，配文案「抬头，见藻井」。
- 指标条：主楼通高 `19.42m`、面宽 `17.24m`、占地 `250.66㎡`。

#### 03 诗文文化

- 4 首诗/文：杜甫《登岳阳楼》、孟浩然《望洞庭湖赠张丞相》、范仲淹《岳阳楼记》（节选）、李白《与夏十二登岳阳楼》。
- 左侧诗卷 `.poem-scroll` 设定 `min-height:540px`，背景有巨大「詩」字水印、两侧竖线装饰与印章；`#poemText` 内逐句生成 `.poem-line`，名句加 `.is-key`，并以 `--i` 变量实现逐句入场延迟。
- 右侧上方为 `wooden-screen.jpg`（二楼《岳阳楼记》木雕屏）与动态图注；下方是朝代标签、标题、作者与「读诗 / 读文」注释（注释含 `<strong>` 富文本）。
- 底部 `.couplet-band` 楹联横幅：「洞庭天下水 · 岳阳天下楼」。
- 楹联下方为「忧乐精神 · 习近平文化思想」区块 `.thought-extension.thought-extension--culture`（`index.html:328-354`），复用思想卡片样式 `.thought-grid--two` 两张卡：
  1. **精神命脉 / CULTURAL ROOTS**：「中华优秀传统文化是中华民族的精神命脉，是涵养社会主义核心价值观的重要源泉，也是我们在世界文化激荡中站稳脚跟的坚实根基。」—— 2014 年 10 月，习近平总书记在文艺工作座谈会上指出；在地阐释：《岳阳楼记》写下「先天下之忧而忧，后天下之乐而乐」，习近平总书记多次引用这名句，千年忧乐精神是中华优秀传统文化滋养当代中国的生动写照。
  2. **守正创新 / CREATIVE TRANSFORMATION**：「只有全面深入了解中华文明的历史，才能更有效地推动中华优秀传统文化创造性转化、创新性发展，更有力地推进中国特色社会主义文化建设，建设中华民族现代文明。」—— 2023 年 6 月 2 日，习近平总书记在文化传承发展座谈会上指出；在地阐释：习近平文化思想强调坚定文化自信、秉持开放包容、坚持守正创新，让忧乐精神走出碑刻与典籍，融入城市治理、生态守护与日常生活。

#### 04 游览路线

- 左侧地图为 800 × 560 的 SVG 示意地图（洞庭湖、陆地、湖水纹、古城墙、街区、树木、地名标注），`preserveAspectRatio="xMidYMid slice"`。
- 点位坐标以百分比形式记录在 `stops` 中，渲染时转换为 SVG 坐标：`x * 8`、`y * 5.6`。
- 三条叠加路径：
  - `#routePathBase`：粗底虚线基座
  - `#routePathDash`：白色流动虚线（CSS `routeDash` 动画）
  - `#routePath`：渐变主路径（金 → 青），带 `routeGlow` 辉光滤镜，切换路线时通过 `stroke-dashoffset` 做 1.15s 描绘动画
- 右侧 `#modeTabs` 提供 3 种游览模式；统计区显示时长、距离、站数；`#routeStops` 列出当前路线站点；`#routeDetail` 显示选中点位的图片、名称、描述与贴士。
- 底部 `.visit-strip`：地址、建议时长、最佳时段、温馨提示。

#### 05 洞庭南路巨变

该板块按「嘱托 — 实践 — 延伸」三段式组织：

- **嘱托**：板块标题下首先是一块时代金句横幅 `blockquote.quote-banner`（`index.html:492-506`）：
  - 主金句：「守护好一江碧水」（金色衬线大字 `.quote-text`），眉题 `殷殷嘱托 · 华龙码头 / A PLEDGE FOR THE LAKE`
  - 副引文：「绝不容许长江生态环境在我们这一代人手上继续恶化下去，一定要给子孙后代留下一条清洁美丽的万里长江。」
  - 出处：`—— 2018 年 4 月 25 日，习近平总书记在湖南岳阳君山华龙码头考察东洞庭湖生态环境时指出`
  - 阐释 `.quote-note`：从君山区华龙码头「守护好一江碧水」的殷殷嘱托，到长江经济带「共抓大保护、不搞大开发」，再到洞庭湖生态环境治理，连接生态优先、绿色发展以及洞庭南路补齐管网排水、修旧如旧的治理更新
  - 视觉装饰：`“` 引号 `.quote-mark`、朱红竖排印章「一江碧水」`.quote-seal`、双层水波 SVG `.quote-waves`；整体沿用 `--gold` / `--mint` / `--cinnabar` 令牌与玻璃拟态渐变
- 左侧 `.street-scene` 是一幅纯内联 SVG 夜景插画：慈氏塔、洞庭南路/街河口/春风街建筑、串灯、行人、观光小火车，灯笼带 `lanternPulse` 呼吸动画；左上角标签（慈氏塔 / 街河口 / 春风街 / 老火车站）与右下角叠字。
- 下方 `.street-compare` 对比改造前 / 改造后（改造后描述补入「补齐管网与排水」「老城烟火与一湖碧水相映」）。
- 右侧 6 项统计数字（带数字滚动）：
  - 3.19 km² 示范片区规划总面积
  - 59 栋 历史建筑修缮
  - 118 栋 传统风貌建筑修缮
  - 73 家 文创、非遗、演艺等业态
  - 455 万人次 开街以来接待游客
  - 3.03 亿元 开街以来营收
- 数据说明：据岳阳市政府、湖南省政府门户网站及公开报道整理；游客与营收统计区间为 2025 年 5 月底开街至 2025 年 11 月。
- 四段故事（`.street-story`）：修旧如旧、从「渔码头」到「潮码头」、从「路过」到「停留」、新增「守护一江碧水，老城与湖共生」（补齐管网与排水、提升沿湖环境，将生态优先、绿色发展写入老街肌理，串联街河口渔市、沿江环湖生态旅游廊道、慈氏塔与老火车站）。
- **延伸**（`index.html:728-772`）：`.thought-extension` 由 `.thought-head`（眉题「思想延伸 · 习近平文化思想 / FROM VISION TO PRACTICE」、标题「忧乐精神，老城新生」、引导语）与 `.thought-grid.thought-grid--two` 四张 `.thought-card`（2×2 网格）组成：
  1. **忧乐精神 / CULTURAL CONFIDENCE**：「文化自信是更基础、更广泛、更深厚的自信。」—— 2016 年 7 月 1 日，习近平总书记在庆祝中国共产党成立 95 周年大会上指出；在地阐释：从《岳阳楼记》的忧乐精神到新时代守护碧水、更新老城，成为岳阳人守护碧水、建设家园的文化底气。
  2. **文脉守护 / HERITAGE**：「更多采用微改造这种‘绣花’功夫，注重文明传承、文化延续，让城市留下记忆，让人们记住乡愁。」—— 2018 年 10 月，习近平总书记在广东广州考察时指出；在地阐释：不大拆大建，青石板、老墙板、瓦片尽量保留原貌。
  3. **长江文化 / YANGTZE CULTURE**：「要保护好长江文物和文化遗产，深入研究长江文化内涵，推动优秀传统文化创造性转化、创新性发展。」—— 2020 年 11 月，习近平总书记在全面推动长江经济带发展座谈会上指出；在地阐释：岳阳依长江、临洞庭，串起长江文化、湖湘文脉与街巷烟火。
  4. **文旅融合 / CULTURE & TOURISM**：「坚持以文塑旅、以旅彰文，推进文化和旅游深度融合发展。」—— 党的二十大报告；在地阐释：从岳阳楼到洞庭南路、从白日登楼到夜间街区，文创、非遗、演艺等新业态让文化成为旅游的灵魂。

#### 06 互动问答

- 左侧圆环：`r=62` 的 SVG 圆，`stroke-dasharray = 2π×62`，通过 `stroke-dashoffset` 显示答题进度/最终得分；中心显示 `n/5` 与标签；另有「已答对 n 题」与印章。
- 右侧 `#quizMain` 是完整状态容器：开始页 → 题目页 → 成绩页，全部由 `setupQuiz` 通过 `innerHTML` 重绘。

#### 页脚

- 品牌与 6 个页脚导航链接。
- `<details class="footer-credits">` 折叠展示图片来源与资料说明。
- 版权年份 `<span id="year">` 由 JS 取当前年份填充（初始静态值 2026）。

---

## 5. JavaScript 模块详解（js/app.js）

### 5.1 组织方式与约定

- 全文件包在一个 IIFE 中：`(function () { 'use strict'; ... })();`，不向全局暴露任何变量。
- 通过 DOM 选择器查询元素；用 `if (!el) return;` 做防御性退出，保证某板块 DOM 被移除时其余模块仍可运行。
- 命名约定：`setupXxx` 为功能初始化函数，均无返回值；数据字典统一放在文件顶部。
- 渲染方式：模板字符串 + `innerHTML`（数据均为文件内静态可信内容），事件使用委托或渲染后直接绑定。
- 查询顺序：脚本在 `index.html` 末尾，`#loader` 等在 DOM 解析完成后执行。

### 5.2 工具函数

`js/app.js:4-6, 241-265`

| 名称 | 签名 | 说明 |
| --- | --- | --- |
| `qs` | `(selector, root = document) => Element \| null` | `querySelector` 简写 |
| `qsa` | `(selector, root = document) => Element[]` | `querySelectorAll` 转数组 |
| `reduceMotion` | 布尔值 | `window.matchMedia('(prefers-reduced-motion: reduce)').matches`，供 JS 动效降级使用 |
| `formatNumber` | `(value, decimals) => string` | `Number(value).toFixed(decimals)` |
| `animateCount` | `(el) => void` | 读取 `data-count` 与 `data-dec`，用 1400ms `requestAnimationFrame` + easeOutCubic 从 0 滚动到目标值；`reduceMotion` 或值非法时直接写入终值 |

### 5.3 数据层

所有业务数据集中在 `js/app.js:9-238`。

#### `historyData`（历史沿革，6 条）

`js/app.js:9-46`，字段：`year`、`era`、`title`、`desc`。

| # | year | era | title |
| --- | --- | --- | --- |
| 0 | 215 | 东汉 · 建安二十年 | 肇始 · 阅军楼 |
| 1 | 716 | 唐 · 开元四年 | 定名 · 岳阳楼 |
| 2 | 1045—1046 | 北宋 · 庆历五年至六年 | 名篇 · 岳阳楼记 |
| 3 | 1880 | 清 · 光绪六年 | 重修 · 留存形制 |
| 4 | 1984 | 当代 · 落架大修 | 大修 · 整旧如旧 |
| 5 | 1988 · 2011 | 当代 · 国保与 5A | 国保 · 五 A |

#### `archData`（建筑细部，5 条）

`js/app.js:48-94`，字段：`key`、`num`、`label`、`title`、`en`、`desc`、`facts[]`。

| key | num | label/title | en |
| --- | --- | --- | --- |
| `roof` | 01 | 盔顶 | HELMET ROOF |
| `eave` | 02 | 飞檐 | UPTURNED EAVES |
| `dougong` | 03 | 如意斗拱 | DOUGONG BRACKETS |
| `column` | 04 | 楠木金柱 | NANMU COLUMNS |
| `joint` | 05 | 纯木榫卯 | MORTISE & TENON |

#### `poems`（诗文，4 条）

`js/app.js:96-137`，字段：`dynasty`、`author`、`title`、`foot`、`lines[]`、`key[]`（需高亮的句索引）、`caption`、`note`（支持 HTML）。

| # | dynasty | author | title | 名句高亮索引 `key` |
| --- | --- | --- | --- | --- |
| 0 | 唐 | 杜甫 | 登岳阳楼 | `[2, 3]`（吴楚东南坼 / 乾坤日夜浮） |
| 1 | 唐 | 孟浩然 | 望洞庭湖赠张丞相 | `[2, 3]`（气蒸云梦泽 / 波撼岳阳城） |
| 2 | 宋 | 范仲淹 | 岳阳楼记 | `[6, 7]`（先天下之忧而忧 / 后天下之乐而乐） |
| 3 | 唐 | 李白 | 与夏十二登岳阳楼 | `[2, 3]`（雁引愁心去 / 山衔好月来） |

#### `stops`（路线点位，9 个）

`js/app.js:139-194`，字段：`name`、`x`、`y`（百分比坐标）、`align`（标签对齐方向）、`time`、`img`、`alt`、`desc`、`tip`。

| key | 名称 | x / y | align | 停留时长 | 图片 |
| --- | --- | --- | --- | --- | --- |
| `entrance` | 巴陵胜状入口 | 12 / 82 | top | 10 分钟 | `entrance.jpg` |
| `zhanyue` | 瞻岳门 | 26 / 66 | top | 15 分钟 | `zhanyue-gate.jpg` |
| `wuchao` | 五朝楼观 | 40 / 54 | right | 20 分钟 | `tower-side.jpg` |
| `shuanggong` | 双公祠 | 54 / 64 | right | 20 分钟 | `tower-side.jpg` |
| `tower` | 岳阳楼主楼 | 62 / 40 | right | 40 分钟 | `hero-tower.jpg` |
| `sanzui` | 三醉亭 | 74 / 44 | right | 10 分钟 | `tower-side.jpg` |
| `xianmei` | 仙梅亭 | 82 / 56 | left | 10 分钟 | `tower-side.jpg` |
| `huaifu` | 怀甫亭 | 88 / 68 | left | 15 分钟 | `tower-side.jpg` |
| `lake` | 洞庭湖岸 | 66 / 84 | top | 20 分钟 | `ancient-1804.jpg` |

#### `routeModes`（游览方案，3 条）

`js/app.js:196-200`，字段：`id`、`name`、`short`、`time`、`distance`、`stops[]`（有序 key 列表）。

| id | name | short | time | distance | stops |
| --- | --- | --- | --- | --- | --- |
| `essence` | 精华速览 | 90 分钟 | 约 90 分钟 | 约 1.2 公里 | entrance → wuchao → tower → lake（4 站） |
| `culture` | 文化深度 | 150 分钟 | 约 150 分钟 | 约 1.8 公里 | entrance → zhanyue → wuchao → shuanggong → tower → sanzui → xianmei → huaifu（8 站） |
| `family` | 亲子慢游 | 120 分钟 | 约 120 分钟 | 约 1.4 公里 | entrance → zhanyue → wuchao → tower → xianmei → lake（6 站） |

#### `quizData`（互动问答，5 题）

`js/app.js:202-238`，字段：`cat`、`q`、`options[4]`、`answer`（正确选项下标）、`explain`。

| # | 分类 | 题目 | 正确答案 | 选项下标 |
| --- | --- | --- | --- | --- |
| 0 | 历史 | 岳阳楼的前身是什么？ | 鲁肃的阅军楼 | 1（B） |
| 1 | 诗文 | “先天下之忧而忧，后天下之乐而乐”出自哪篇文章？ | 《岳阳楼记》 | 2（C） |
| 2 | 建筑 | 岳阳楼主楼最独特的屋顶形制是？ | 盔顶 | 3（D） |
| 3 | 建筑 | 岳阳楼全楼的木构主要采用什么方式连接？ | 插榫法（榫卯） | 0（A） |
| 4 | 诗文 | 杜甫《登岳阳楼》中“吴楚东南坼”的下一句是？ | 乾坤日夜浮 | 1（B） |

### 5.4 `runLoader(callback)` — 加载动画

`js/app.js:268-314`

- 时长：`reduceMotion ? 160 : 900` ms；缓动为 easeOutQuad（`1 - (1 - p)^2`）。
- 进度值 0–100 同时驱动：`#loaderBar` 宽度、`#loaderPct` 文本、`#loaderText` 文案阶段：
  - 0 → `展卷 · 登楼`
  - 38 → `翻阅千年沿革…`
  - 74 → `点亮楼阁灯火…`
  - 94 → `即将入楼…`
- `finish()` 幂等（`finished` 标志）：
  1. `body.classList.remove('is-loading')`
  2. `body.classList.add('is-ready')`（`#app` 淡入、Hero 入场动画开始）
  3. `#loader.classList.add('is-hidden')`
  4. 750ms 后设置 `#loader[aria-hidden="true"]`
  5. 调用 `callback()`（即 `boot`）
- 兜底：`setTimeout(finish, duration + 1400)` 防止 `requestAnimationFrame` 异常导致卡死。

### 5.5 `setupNav()` — 导航与滚动

`js/app.js:317-431`

| 能力 | 实现要点 |
| --- | --- |
| 吸顶状态 | `scroll` 事件（passive）中按 `window.scrollY > 24` 切换 `nav.is-scrolled` |
| 滚动进度条 | `#navProgress` 的 `style.transform = scaleX(scrollY / (scrollHeight - innerHeight))`，比值钳制在 0–1 |
| 指示器定位 | `moveIndicator(link)` 设置 `width = link.offsetWidth`、`transform = translateX(link.offsetLeft)`，无链接时 `opacity:0`；窗口 `resize` 时重算 |
| 悬停跟随 | 桌面链接 `mouseenter` 时 `isHovering = true` 并把指示器移到悬停项；`.nav-links` 的 `mouseleave` 恢复激活项 |
| 激活态同步 | 点击链接时更新桌面与移动端所有链接的 `.active`；`IntersectionObserver` 以 `rootMargin: '-45% 0px -50% 0px'` 观察各 `section`，相交时切换对应链接 |
| 移动菜单 | 点击 `#menuToggle` 切换 `aria-expanded`、`aria-label`（打开/关闭导航菜单）、`#mobileMenu.is-open`、`aria-hidden` |
| 菜单关闭 | 点击任一菜单链接、按 `Escape`、或点击菜单/按钮外部区域时关闭 |
| 延迟校准 | `boot` 末尾立即与 420ms 后各调用一次 `moveIndicator(activeLink())`，处理字体加载/布局稳定后的宽度变化 |

### 5.6 `setupObservers()` — 入场揭示与数字滚动

`js/app.js:434-481`

- **降级路径**：无 `IntersectionObserver` 时，直接给所有 `.reveal` 加 `.in`，并立即调用 `animateCount`。
- **滚动方向记录**：在 `body.dataset.scrollDir` 写入 `up` / `down`（阈值 ±4px），CSS 据此让未进入视口的 `.reveal` 从下方或上方滑入（`body[data-scroll-dir="up"] .reveal:not(.in)`）。
- **揭示观察器**：`threshold: 0.08`、`rootMargin: '0px 0px -30px 0px'`，对 `.reveal` 切换 `.in`（进入出现，离开移除，可重复触发）。
- **计数观察器**：`threshold: 0.4`，对 `.num[data-count]` 触发一次 `animateCount` 后立即 `unobserve`，只播放一次。

### 5.7 `setupHistory()` — 历史时间轴

`js/app.js:484-526`

- 获取 6 个 `.history-item` 与 `#historyProgress`。
- `select(index)`：
  - 切换按钮 `.is-active` 与 `aria-selected`
  - 用 `historyData[index]` 写入 `#historyEra`、`#historyYear`、`#historyTitle`、`#historyDesc`
  - `updateProgress(index)`：`#historyProgress.style.height = items[index].offsetTop + 28 + 'px'`
- 每个按钮绑定 `click`；初始化执行 `select(0)`；窗口 `resize` 时按当前激活项重算进度线高度。

### 5.8 `setupArch()` — 建筑细部

`js/app.js:529-593`

- 用 `archData` 生成 5 个 `.arch-tab`（`role="tab"`，`data-index`）写入 `#archTabs`。
- `renderDetail(index)` 写入 `#archDetail`：
  - 序号 `nn / 05`、`h3` 标题、英文名 `.en`、描述 `<p>`、`.arch-facts` 列表。
- `select(index, animate)`：
  - 更新 tabs 激活态与 `aria-selected`
  - 按 `pin.dataset.key === archData[index].key` 同步 5 个 `.arch-pin` 的 `.is-active`
  - `animate=true` 且非 `reduceMotion` 时：给 `#archDetail` 加 `.is-swapping`，180ms 后换内容并移除该类；否则立即替换
- 事件绑定：`#archTabs` 委托点击 `.arch-tab`；每个 `.arch-pin` 点击时按 `data-key` 反查索引并 `select(index, true)`。
- 初始化 `select(0, false)`。

### 5.9 `setupPoem()` — 诗文切换

`js/app.js:596-657`

- 用 `poems` 生成 4 个 `.poem-tab`（含朝代、标题、作者）写入 `#poemTabs`。
- `render(index)`：
  - 同步 tabs 激活态与 `aria-selected`
  - 生成诗行 `<span class="poem-line is-key?" style="--i:${i}">` 到 `#poemText`
  - 更新 `#poemDynasty`、`#poemTitle`、`#poemAuthor`、`#poemNote`（`innerHTML`）、`#poemPhotoCaption`、`#poemFoot`
- 事件：`#poemTabs` 点击委托；`keydown` 支持 `ArrowLeft` / `ArrowRight` 循环切换，并把焦点移到新选中 tab。
- 初始化 `render(0)`。

### 5.10 `buildPath(points)` 与 `setupRoute()` — 游览路线

`js/app.js:660-793`

#### `buildPath(points)`

- 输入 SVG 坐标点数组；少于 2 点返回空串。
- 输出二次贝塞尔平滑路径：起点 `M`，中间每段用当前点作为控制点、与下一点的中点作为终点 `Q`，末点再以自身为控制点/终点收尾。
- 用于底路径、流动虚线、主渐变路径三条 `<path>`。

#### `setupRoute()`

- 初始化渲染：
  - 遍历 `Object.keys(stops)` 生成 9 个 `.route-marker`（`data-stop`、`data-align`、`--x/--y` 定位、`aria-label`），初始不含 `.is-in`。
  - 遍历 `routeModes` 生成 3 个 `.mode-tab`（`data-mode`、名称 + 简称）。
- 默认模式 `routeModes[0]`（精华速览）。
- `drawPath()`：
  - 将当前模式的站点坐标映射为 `x * 8`、`y * 5.6`
  - 将同一 `d` 写入 `#routePathBase`、`#routePathDash`、`#routePath`
  - 主路径利用 `getTotalLength()` 设置 `strokeDasharray/strokeDashoffset`，下一帧以 grab 式强制回流后过渡到 `strokeDashoffset:0`（1.15s）；`reduceMotion` 时取消虚线直接显示
- `renderStops()`：按当前模式顺序生成 `.route-stop`（序号、名称、停留时长）。
- `selectStop(id)`：
  - 仅当 `id` 属于当前模式时生效
  - 同步 marker 与 stop 项的 `.is-active`
  - `#routeDetail` 渲染图片、名称、描述、「贴士 · ...」；图片懒加载
- `updateMode(modeId)`：
  - 更新模式 tab 激活态与 `aria-selected`
  - 更新 `#routeTime`、`#routeDistance`、`#routeCount`（`n 站`）
  - 对所有 marker：按是否属于当前路线切换 `.is-in`、清空 `.is-active`，属于时写入序号，不属于时清空编号
  - 依次 `renderStops()` → `drawPath()` → `selectStop(first)`
- 事件委托：`#modeTabs` 点击 `.mode-tab`；`#routeMarkers` 点击 `.route-marker.is-in`；`#routeStops` 点击 `.route-stop`。
- 初始化 `updateMode('essence')`。

### 5.11 `setupQuiz()` — 互动问答状态机

`js/app.js:796-950`

#### 状态与常量

- `total = quizData.length`（5）
- 圆环周长 `circumference = 2 * Math.PI * 62`，写入 `#quizRingProgress` 的 `strokeDasharray`，初始偏移为整周长。
- 状态对象：`{ index: 0, score: 0, answered: false, finished: false }`。

#### 状态流转

```mermaid
stateDiagram-v2
    [*] --> Start: renderStart()
    Start --> Question: 点击 #quizStartBtn → startQuiz()
    Question --> Answered: 点击选项 → answer(choice)
    Answered --> Question: 点击 #quizNext（非末题）→ index+1 → renderQuestion()
    Answered --> Result: 点击 #quizNext（末题）→ finishQuiz()
    Result --> Question: 点击 #quizRestartBtn → startQuiz()
```

#### 关键函数

| 函数 | 行为 |
| --- | --- |
| `setRing(ratio, centerText, label)` | 设置圆环偏移 `circumference * (1 - clamp(ratio, 0, 1))`，可选更新中心数字与标签 |
| `renderStart()` | 重置状态；圆环 `0/5`、标签「答题进度」；`#quizMain` 写入开始页（说明 + 开始按钮）；绑定开始按钮 |
| `startQuiz()` | 重置 `index/score/answered/finished` 并 `renderQuestion()` |
| `renderQuestion()` | 读取 `quizData[index]`；圆环显示 `(index+1)/5`（进度）；写入题号、分类 chip、题干、A–D 选项按钮、反馈区、下一题/查看结果按钮（隐藏）；绑定选项点击与下一题点击 |
| `answer(choice)` | 若已答直接返回；标记 `answered`；判定正确并累加 `score`；所有选项禁用并标记 `is-correct` / `is-wrong` / `is-dim`；`#quizFeedback` 显示「答对了」或「再想想」+ 解析；更新左侧「已答对 n 题」；显示并聚焦 `#quizNext` |
| `finishQuiz()` | 圆环切换为 `score/total`、中心显示得分、标签「答对题数」；左侧文案改为「答对 n 题 · 共 5 题」；按得分写入成绩标题与描述；渲染成绩页（分数、文案、再答一次 / 去规划路线按钮）；绑定重开 |
| `init` 末尾 | 调用 `renderStart()` 覆盖 `index.html` 内的静态开始页 |

#### 成绩分档

| 得分 | 标题 | 描述要点 |
| --- | --- | --- |
| 5/5 | 登楼有成 · 一楼尽在胸中 | 五题全对，从阅军楼读到忧乐 |
| 4/5 | 已得楼中三昧 | 只差一问，回看历史与建筑再来一次 |
| 3/5 | 略识岳阳风骨 | 已抓住主线，再读《岳阳楼记》 |
| 0–2/5 | 再读一楼，再来一答 | 回到历史沿革与诗文文化慢慢看 |

### 5.12 `boot()` 与 `init()`

`js/app.js:953-975`

```js
function boot() {
  const yearEl = qs('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  setupNav();
  setupHistory();
  setupArch();
  setupPoem();
  setupRoute();
  setupQuiz();
  setupObservers();
}

function init() {
  runLoader(boot);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
```

初始化顺序特点：

- 先导航、各内容板块，最后 `setupObservers()`，确保动态渲染出的元素（如 `.num[data-count]` 不在此列，但 `.reveal` 结构已存在）与监听就绪后再启动观察器。
- `setupNav()` 在 `setupHistory()` 等之前执行，但 `moveIndicator` 在 420ms 后有一次延迟校准。

---

## 6. CSS 设计系统（css/style.css）

### 6.1 设计令牌（`:root`）

`css/style.css:1-23`

| 变量 | 值 | 用途 |
| --- | --- | --- |
| `--bg` | `#06151a` | 页面主背景（深墨青） |
| `--bg-2` | `#0a2026` | 次级背景 |
| `--bg-3` | `#0d2a31` | 三级背景 |
| `--ink` | `#f3ecdd` | 主文字（暖米白） |
| `--ink-2` | `#d9d1bf` | 次级文字 |
| `--muted` | `#a3b8b2` | 说明文字 |
| `--muted-2` | `#7d9690` | 弱化/标签文字 |
| `--gold` | `#e7b96f` | 主题金（边框、强调） |
| `--gold-bright` | `#f7d79b` | 高亮金（标题、激活态） |
| `--gold-deep` | `#c89348` | 深金（渐变起点） |
| `--mint` | `#43e0a8` | 青绿辅色（渐变终点、提示点） |
| `--cyan` | `#63d3ef` | 湖蓝（水纹、高光） |
| `--cinnabar` | `#c7523c` | 朱砂红（印章、点缀） |
| `--line` | `rgba(231,185,111,.18)` | 金色描边线 |
| `--line-soft` | `rgba(160,214,204,.12)` | 柔和青色描边线 |
| `--font-sans` | HarmonyOS Sans SC / Microsoft YaHei / PingFang SC / system-ui… | 正文无衬线 |
| `--font-serif` | Noto Serif SC / Source Han Serif SC / Songti SC / STSong / SimSun… | 标题与诗文衬线 |
| `--font-num` | Bahnschrift / DIN Alternate / Georgia / Times New Roman… | 数字与编号 |
| `--radius` | `22px` | 卡片/图版圆角 |
| `--ease` | `cubic-bezier(.2,.7,.2,1)` | 通用缓动 |
| `--nav-h` | `64px` | 导航高度 |

### 6.2 全局与基础样式

`css/style.css:25-114`

- 全局 `box-sizing: border-box`；`html` 开启平滑滚动与 `scroll-padding-top: 96px`（锚点跳转偏移导航）。
- `body` 多层径向渐变背景（右上金色光晕、左侧青绿光晕）+ `--bg`；`overflow-x:hidden`；`isolation:isolate`。
- `body::before` 固定定位的极光渐变层，声明 `animation: auroraDrift 32s ...`（关键帧定义见样式表末尾 `style.css:3964`）。
- `body.is-loading { overflow: hidden; }` 锁滚动。
- 自定义 `::selection`、WebKit 滚动条（深色轨道 + 半透明金滑块）。
- `.grain`：固定全屏、z-index 999、3.5% 透明度的 SVG 噪点（内联 data URI），不拦截指针。
- 加载期间 `#app { opacity:0 }`，`body.is-ready #app { opacity:1 }` 并 0.9s 过渡。

### 6.3 布局与通用组件

| 选择器 / 区域 | 关键设计 |
| --- | --- |
| `.section` | 上下 `112px` 内边距，`scroll-margin-top:80px` |
| `.section-alt` | 上下渐隐的深青背景带，用于 02 建筑、04 路线，形成明暗交替节奏 |
| `.container` | 最大宽 `1240px`，左右 `clamp(20px, 4vw, 48px)` 流体留白 |
| `.sec-head` | 三列 Grid（大号描边序号 `110px` / 标题区 / 描述 `230–350px`），底部渐变分隔线 |
| `.sec-index` | `-webkit-text-stroke` 描边数字，带 `indexGlow` 金/青呼吸 |
| `.sec-kicker` / `.mini-kicker` | 宽字距小号英文/中文眉题 |
| `.reveal` / `.reveal.in` | 默认透明下移 26px，进入视口后归位（0.85s） |
| `.btn`、`.btn-primary`、`.btn-ghost` | 胶囊按钮，主按钮带流光 `btnFlow` 动效 |
| `.num` | 配 `font-variant-numeric: tabular-nums` 的计数数字样式 |
| `.interact-hint` | 嵌在 `.sec-desc` 内的交互引导标语：金色描边小胶囊 + 薄荷绿呼吸圆点（复用 `tagPulse`），提示各板块可点击的控件及内容联动 |

### 6.4 模块样式映射

| CSS 区段 | 起始行 | 主要类/职责 |
| --- | --- | --- |
| 设计令牌与全局 | 1–114 | `:root`、重置、背景、滚动条、`.grain` |
| 加载层 | 116–204 | `.loader`、`.loader-mark/title/text/track/pct`、`is-hidden`、`#app` 透明过渡 |
| 导航 | 206–463 | `.nav` 玻璃胶囊、`.brand`、`.nav-links`、`.nav-indicator`、`.nav-progress`、`.menu-toggle`、`.mobile-menu`、`navIn` |
| 首屏 | 465–900 | `.hero` 及其媒体/遮罩/网格/光晕/文案/统计/竖排题句/滚动提示/波浪；`heroZoom`、`float`、`pulse`、`btnFlow`、`scrollDot`、`waveShift`、`heroUp`、`heroSideIn` |
| 通用版块 | 902–1001 | `.section`、`.section-alt`、`.container`、`.sec-head`、`.sec-index`（`indexGlow`）、`.reveal` |
| 01 历史沿革 | 1003–1205 | `.history-layout`（0.95fr / 1.05fr）、sticky 视觉区、时间轴、`position/height` 进度线、`.history-item.is-active` |
| 02 建筑特色 | 1207–1591 | `.arch-layout`、`.arch-figure` 网格/扫描/遮罩、`.arch-pin` 及 `pinPulse`、`.arch-tabs`/`.arch-tab`/`.arch-detail`/`.arch-facts`、`.arch-metrics`、`.arch-caisson` |
| 03 诗文文化 | 1593–1903 | `.poem-tabs`、`.poem-scroll`（巨型「詩」水印）、`.poem-paper`、`.poem-line` 及 `poemLineIn`（`--i` 逐句延迟）、`.poem-aside`、`.poem-note`、`.couplet-band` |
| 04 游览路线 | 1905–2328 | `.route-layout`（1.18fr / 0.82fr）、`.route-map`、三条路径样式、`routeDash`、`.route-marker`（`.is-in`、`.is-active`、对齐变体）、`.mode-tabs`、`.route-stats`、`.route-stops`、`.route-detail`、`.visit-strip` |
| 05 洞庭南路 | 2330–2873 | `.quote-banner`（金句横幅：`.quote-mark`、`.quote-body`、`.quote-kicker`、`.quote-text`、`.quote-sub`、`.quote-src`、`.quote-note`、`.quote-seal`、`.quote-waves`）、`.street-layout`、`.street-scene` 与 SVG 插画叠层、`.street-lanterns`（`lanternPulse`）、`.street-tags`、`.street-overlay`、`.street-compare`、`.street-stats` 六宫格、`.street-story`、`.thought-extension`（同时被 03 诗文板块复用，含 `.thought-extension--culture` 修饰类）、`.thought-head`、`.thought-grid` / `.thought-grid--two`、`.thought-card`、`.thought-card-top`、`.thought-num`、`.thought-cat`、`.thought-quote`、`.thought-src`、`.thought-local` |
| 06 互动问答 | 2875–3245 | `.quiz-shell`（0.72fr / 1.28fr）、`.quiz-aside`、`.quiz-ring`、`.quiz-seal`、`.quiz-start`、`.quiz-options`/`.quiz-option`（正确/错误/弱化态）、`.quiz-feedback`（`feedbackIn`）、`.quiz-result` |
| 页脚 | 3247–3386 | `.footer`、`.footer-top`、`.footer-credits`（`details`）、`.footer-bottom` |
| 响应式 | 3388–3920 | 三档媒体查询（见 6.6）；980px 以下 `.thought-grid` / `.thought-grid--two` 均改为单列；760px 断点下金句横幅折叠为单列并隐藏引号/印章、缩小字号，思想卡片紧凑排版 |
| 减少动态效果 | 3922–3961 | `prefers-reduced-motion: reduce` 全局降级 |
| 交互引导提示 | 3974–4001 | `.interact-hint` 胶囊标语与 `.interact-hint i` 呼吸圆点（位于样式表末尾，不改变前面区段行号） |

### 6.5 动效（keyframes）清单

| 名称 | 定义位置 | 触发/用途 |
| --- | --- | --- |
| `navIn` | `style.css:233` | 导航首次从上方淡入 |
| `heroZoom` | `style.css:495` | Hero 背景图缓慢缩放（Ken Burns） |
| `float` | `style.css:548` | 首屏光晕球漂浮 |
| `pulse` | `style.css:588` | 眉题前的光点脉冲 |
| `btnFlow` | `style.css:698` | 主按钮流光扫过 |
| `scrollDot` | `style.css:858` | 首屏滚动提示圆点下落 |
| `waveShift` | `style.css:877` | 底部双层波浪横向平移 |
| `heroUp` | `style.css:892` | Hero 文案逐块上浮入场（`is-ready` 后） |
| `heroSideIn` | `style.css:897` | 首屏右侧题句入场 |
| `indexGlow` | `style.css:951` | 板块大号序号描边金/青变色 |
| `chartScan` | `style.css:1270` | 建筑主图上的扫描光带 |
| `tagPulse` | `style.css:1305` | 提示标签圆点呼吸 |
| `pinPulse` | `style.css:1340` | 建筑热点金点脉冲 |
| `poemLineIn` | `style.css:1733` | 诗行逐句入场（配合 `--i`） |
| `routeDash` | `style.css:2002` | 路线流动虚线偏移 |
| `lanternPulse` | `style.css:2521` | 洞庭南路灯笼呼吸（按 `nth-child` 错峰延迟） |
| `feedbackIn` | `style.css:3154` | 问答解析反馈浮现 |
| `auroraDrift` | `style.css:3964` | `body::before` 极光渐变缓慢漂浮（由 `style.css:65` 引用） |

### 6.6 响应式断点

| 断点 | 位置 | 主要调整 |
| --- | --- | --- |
| `max-width: 1120px` | `style.css:3389` | `.sec-head` 改为两列（序号 + 内容，描述下移）；历史/建筑/诗文/路线/街区/问答等主布局由双列折叠为单列；历史视觉区取消 sticky 并改为 16:9；建筑图改 16:10；问答侧栏改为横向排列、圆环缩小并重排 |
| `max-width: 980px` | `style.css:3472` | 平板/小型桌面适配（导航、网格、字号等进一步收缩）；`.thought-grid` / `.thought-grid--two`（思想延伸卡片）改为单列 |
| `max-width: 760px` | `style.css:3505` | 移动端：导航切换为菜单按钮 + 抽屉；大量布局单列化、字号与内边距收紧；金句横幅改为单列、隐藏引号与印章（`style.css:3798-3822`）；思想延伸区标题纵向排列、卡片收紧（`style.css:3824-3851`）；页脚底部纵向堆叠等 |
| `prefers-reduced-motion: reduce` | `style.css:3923` | 见 6.7 |

### 6.7 减弱动态效果（reduced motion）

- CSS 层：将所有元素动画/过渡时长压到 `0.001ms`、迭代 1 次；强制 `.reveal`、`.poem-line`、Hero 各元素与 `hero-media img` 恢复 `opacity:1; transform:none`；隐藏 `.arch-scan`、`.arch-pin::before`、`.route-path-dash`；`html { scroll-behavior:auto }`。
- JS 层：
  - `runLoader` 把加载时长缩短至 160ms
  - `animateCount` 直接写终值，不再逐帧动画
  - `setupArch` 切换详情不做 180ms 延迟
  - `setupRoute` 路径不做虚线描绘，直接显示
- HTML 层：`noscript` 中同样兜底让内容可见、隐藏加载层、恢复滚动。

### 6.8 性能相关细节

- 首屏主图 `fetchpriority="high"`；其余内容图使用 `loading="lazy"` 与 `decoding="async"`；路线详情图在注入时同样带 `loading="lazy"`。
- 纯 CSS 实现的噪点、网格、光晕、SVG 插画，无额外图片请求。
- 所有事件监听：滚动监听使用 `{ passive: true }`；动画统一使用 `requestAnimationFrame`；计数观察器一次性 `unobserve`。
- 样式全部写入单个 `style.css`（约 73 KB，未压缩）。
- 图片均为原图 JPG，总大小约 5.5 MB，未见 WebP/AVIF 或 `srcset` 响应式变体。

---

## 7. 交互功能总览

| 功能 | 触发方式 | 核心 DOM / 状态 | 输出 |
| --- | --- | --- | --- |
| 加载入场 | 页面加载 | `body.is-loading → is-ready`，`.loader.is-hidden` | 进度条、文案、首屏入场动画 |
| 桌面导航激活 | 滚动、悬停、点击 | `.nav-links a.active`、`.nav-indicator` | 当前板块高亮与指示器滑动 |
| 导航吸顶与进度 | 滚动 | `.nav.is-scrolled`、`#navProgress` | 导航变矮、页面滚动进度条 |
| 移动端菜单 | 点击按钮 / 链接 / Esc / 外部点击 | `#menuToggle[aria-expanded]`、`#mobileMenu.is-open` | 全屏或抽屉式菜单显隐 |
| 交互引导提示 | 各板块 `.sec-desc` 内的 `.interact-hint` 静态提示 | `.interact-hint`（01 年代、02 金点/标签、03 诗签、04 路线模式、06 开始答题） | 在操作前告知点击对象与内容联动，圆点复用 `tagPulse` 呼吸 |
| 滚动揭示 | 元素进入视口 | `.reveal.in` | 淡入上浮；向上滚动时反向滑入 |
| 数字滚动 | 元素 40% 可见 | `.num[data-count]/[data-dec]` | 统计数字从 0 增至目标值（一次） |
| 历史时间轴 | 点击 6 个时间节点 | `.history-item.is-active`、`#historyProgress` | 切换古图上的年份/朝代/标题/描述，进度线移动 |
| 建筑热点/标签 | 点击 5 个热点或 tab | `.arch-pin.is-active`、`.arch-tab.is-active`、`#archDetail` | 切换建筑细部详情（180ms 淡换） |
| 诗文切换 | 点击 4 个诗文标签或左右方向键 | `.poem-tab.is-active`、`#poemText`、右侧信息区 | 切换诗文、名句高亮、注释与图注 |
| 路线模式 | 点击 3 个模式 tab | `.mode-tab.is-active`、`#routeMarkers/.is-in`、SVG 路径 | 更新时长/距离/站数、站点列表、路径描绘动画 |
| 点选路线站点 | 点击路线点位或站点列表 | `.route-marker/.route-stop.is-active` | 显示该点位图片、描述与贴士 |
| 互动问答 | 开始 → 选择选项 → 下一题 → 重答 | `#quizMain` 重绘、`#quizRingProgress`、`#quizAsideScore` | 题目反馈、解析、进度与最终成绩页 |
| 页脚年份 | 初始化 | `#year` | 显示当前年份 |

---

## 8. 静态资源与版权

### 8.1 图片使用映射

| 文件 | 大小 | 引用位置 | 说明 |
| --- | --- | --- | --- |
| `assets/images/hero-tower.jpg` | 678,866 B | `index.html:75`（Hero 背景）、`app.js:166`（主楼点位） | 首屏主视觉 |
| `assets/images/tower-front.jpg` | 191,506 B | `index.html:234` | 建筑特色主图（三层飞檐与盔顶） |
| `assets/images/ancient-1804.jpg` | 917,687 B | `index.html:167`、`app.js:190` | 清嘉庆九年《巴陵县志》岳阳楼图；亦用于洞庭湖岸点位 |
| `assets/images/entrance.jpg` | 567,400 B | `app.js:142` | 「巴陵胜状」入口 |
| `assets/images/zhanyue-gate.jpg` | 984,853 B | `app.js:148` | 瞻岳门 |
| `assets/images/tower-side.jpg` | 941,560 B | `app.js:154/160/172/178/184` | 五朝楼观、双公祠、三醉亭、仙梅亭、怀甫亭共用 |
| `assets/images/wooden-screen.jpg` | 669,696 B | `index.html:305` | 二楼《岳阳楼记》木雕屏（清 · 张照书） |
| `assets/images/caisson.jpg` | 531,703 B | `index.html:258` | 楼内藻井 |

### 8.2 版权与资料来源（摘自页脚 `footer-credits`）

- 主楼正面：`岳阳楼2026.2.jpg`，作者 ScareCriterion12，CC BY-SA 4.0（Wikimedia Commons）。
- 侧景、藻井、雕屏、瞻岳门、入口：Huangdan2060 / Azload，Wikimedia Commons（CC0 / CC BY 3.0 / CC BY-SA 4.0）。
- 古图：陈玉垣、庄绳武《巴陵县志》岳阳楼图（1804），公有领域。
- 文字内容根据岳阳市人民政府、岳阳楼区人民政府、湖南省文化和旅游厅等公开资料整理；洞庭南路数据与叙述根据岳阳市政府、湖南省政府门户网站、湖南日报、中国新闻网等公开报道（2025—2026）整理，仅用于文化科普与学习展示。

### 8.3 内联图形资源

- Favicon：`index.html:9`（SVG data URI，楼阁线稿）。
- 噪点纹理：`style.css:113`（SVG data URI）。
- 首屏波浪：`index.html:129-149`。
- 路线示意地图：`index.html:380-453`。
- 金句横幅水波：`index.html:502-505`。
- 洞庭南路夜景插画：`index.html:511-657`。
- 品牌/加载/按钮/圆环等图标均为内联 SVG。

---

## 9. 可访问性与渐进增强

### 9.1 语义与 ARIA

- 文档 `lang="zh-CN"`；使用 `header`、`nav`、`main`、`section`、`aside`、`figure`/`figcaption`、`dl`、`ol`、`details`、`footer` 等语义标签。
- 导航：`aria-label="页面导航"` / `"页脚导航"`；菜单按钮带 `aria-label`、`aria-expanded`、`aria-controls`；移动菜单 `aria-hidden` 同步。
- Tab 模式：历史列表 `role="tablist"`、按钮 `role="tab"` + `aria-selected`；建筑 tabs、诗文 tabs、路线模式同为 `tablist/tab/tabpanel` 结构；动态区域配 `aria-live="polite"`。
- 装饰性元素统一 `aria-hidden="true"`（背景图、遮罩、光晕、波浪、图标、印章等）。
- 图片均有描述性 `alt`（Hero 背景图因纯装饰使用空 `alt`）。
- 问答：选项按钮是原生 `button`（天然可聚焦/键盘操作），禁用态用 `disabled`；反馈区 `role="status" aria-live="polite"`；下一题按钮出现后自动聚焦。

### 9.2 键盘操作

| 交互 | 支持情况 |
| --- | --- |
| 跳转导航/链接 | 原生 `a` 可 Tab 聚焦、Enter 触发 |
| 关闭移动菜单 | `Escape` 键 |
| 关闭移动菜单（点击外部） | 全局点击监听 |
| 诗文切换 | 聚焦诗文 tab 时 `ArrowLeft` / `ArrowRight` 循环切换并转移焦点 |
| 问答作答 | 原生按钮可聚焦、Enter/Space 作答；下一题自动聚焦 |
| 建筑/历史/路线 tab | 可 Tab 聚焦并 Enter 点击（未实现方向键切换） |

### 9.3 渐进增强与降级

- **无 JS（`noscript`）**：隐藏加载层、解除 `#app` 透明与 `overflow:hidden`、强制 `.reveal` 可见、`body` 可滚动。但需注意：由 JS 渲染的区块（建筑 tabs/详情、诗文 tabs/正文、路线点位/详情、问答主区）在 HTML 中为空容器，无 JS 时不会显示完整内容（详见第 11 节）。
- **减弱动效**：CSS 与 JS 双层响应 `prefers-reduced-motion: reduce`，动画时长趋零、直接显示终态、取消路径描绘与数字滚动动画。
- **无 `IntersectionObserver`**：自动降级为直接显示 `.reveal` 与直接写入计数终值。
- **无 `requestAnimationFrame` 异常兜底**：加载层由 `setTimeout(duration + 1400)` 保证最终进入 `boot()`。

---

## 10. 扩展与维护指南

> 原则：业务数据绝大多数在 `js/app.js` 顶部字典中；HTML 中仅负责容器与静态骨架。新增内容后刷新页面即可验证，无需构建。

### 10.1 新增/修改历史节点

1. 在 `historyData`（`app.js:9-46`）追加或修改对象：`year`、`era`、`title`、`desc`。
2. 在 `index.html` 的 `#historyList`（约 `184-213`）同步新增 `<button class="history-item" data-index="n" role="tab" aria-selected="false">`，包含 `h-year`、`h-tag`、标题与摘要。
3. 索引必须与 `historyData` 顺序一一对应（代码按索引取值）；按钮数量决定 `items` 长度。
4. 进度线高度由 CSS/JS 自动计算，无需手调。

### 10.2 新增建筑细部

1. 在 `archData`（`app.js:48-94`）追加对象，确保 `key` 唯一、`num` 为两位数编号，并补 `title/en/desc/facts`。
2. 在 `index.html` 的建筑主图内新增热点按钮：
   ```html
   <button class="arch-pin" type="button" data-key="新key" style="--x:50%;--y:30%" aria-label="查看xx结构">
     <span class="pin-num">06</span><span class="pin-label">xx</span>
   </button>
   ```
3. `#archTabs` 与详情会自动按数组生成；`key` 必须与 `archData[].key` 一致，热点高亮才能联动。
4. 若热点位置不理想，调整 `--x`/`--y` 百分比；底部指标如需修改，直接改 `index.html:269-273` 的静态数值。

### 10.3 新增诗文

1. 在 `poems`（`app.js:96-137`）追加对象：
   - `dynasty`、`author`、`title`、`foot`
   - `lines`：逐句数组（数组长度任意）
   - `key`：需要高亮的名句索引数组（可空）
   - `caption`：右侧图片图注
   - `note`：赏析，可用 `<strong>` 等 HTML
2. tabs、诗行与右侧信息全部自动渲染；无需改 HTML。
3. 若需为不同诗文配不同图片，可在 poems 增加 `img` 字段并修改 `setupPoem()` 的 `render()` 更新 `<img>` 的 `src`（当前未实现，右侧图片为固定 `wooden-screen.jpg`）。

### 10.4 新增路线点位 / 游览方案

1. 在 `stops`（`app.js:139-194`）新增 key（建议英文短横线命名），提供：
   - `name`、`x`、`y`（百分比，`0–100`，对应 SVG `x*8`、`y*5.6`；建议保持在地图陆地范围内）
   - `align`：`left` / `right` / `top`（控制标签展开方向）
   - `time`、`img`（相对路径）、`alt`、`desc`、`tip`
2. 在 `routeModes`（`app.js:196-200`）的对应方案 `stops` 数组中按顺序插入点位 key。
3. 地图上的 marker 会自动为所有 `stops` 生成；仅当前方案内的点位带 `.is-in` 并可点击、显示序号。
4. 如新增方案，在 `routeModes` 追加 `{ id, name, short, time, distance, stops }` 即可，tab 与统计自动生成。
5. 路线路径由 `buildPath()` 自动平滑连线；如需调整坐标与地图标注位置对应，需对照 `index.html:380-453` 的 SVG 视口（800×560）。

### 10.5 新增/修改问答题目

1. 在 `quizData`（`app.js:202-238`）追加对象：
   - `cat`（分类标签，如 历史/诗文/建筑）
   - `q`（题干）、`options`（4 个选项字符串，会自动映射 A–D）
   - `answer`（正确项下标，0–3）
   - `explain`（解析）
2. 题目总数自动取 `quizData.length`：进度 `n/总数`、圆环比例、开始页文案中的「五道选择题」、成绩番位判断目前是**硬编码 5 题**的，需要注意：
   - `index.html:783` 标题「登楼之前，先答五问」、`index.html:818`「五道选择题」、`index.html:790/809/805` 等静态文案需手动同步；
   - `finishQuiz()` 中的分档逻辑 `score === total` / `4` / `3` 假设 `total = 5`，若改题量需同步调整。
3. 选项数多于/少于 4 时，`'ABCD'[index]` 仅覆盖前 4 个（超出会得到 `undefined`），如需更多选项请扩展字母表。

### 10.6 修改样式主题 / 配色

- 修改 `css/style.css:1-23` 的 `:root` 令牌即可全局换肤；但 SVG 及内联图中有大量硬编码颜色（如 `#e7b96f`、`#06151a`、`#43e0a8`），若要彻底换色需同步替换 HTML 中内联 SVG 的描边/填充以及 CSS 内的 `rgba(...)` 值。
- 新增板块可复用 `.section` / `.section-alt` / `.container` / `.sec-head` / `.reveal`，保持版式与动效一致。

### 10.7 新增图片资源

- 放在 `assets/images/`，在 HTML 或 `stops` 数据中引用相对路径 `assets/images/xxx.jpg`。
- 图片建议压缩或转 WebP 以控制体积；现有图片为原图，总体约 5.5 MB。

### 10.8 修改洞庭南路与时代金句内容

- **金句横幅**：直接编辑 `index.html:492-506` 的 `blockquote.quote-banner`，包括主金句 `.quote-text`、副引文 `.quote-sub`、出处 `.quote-src`、阐释 `.quote-note` 与印章文字 `.quote-seal`；版式样式在 `css/style.css:2343-2473`。引文语境为华龙码头与洞庭湖生态治理，勿写成岳阳楼内发生。
- **街区故事与改造对比**：`index.html:672-724`（`.street-compare` 与 4 条 `.street-story` 列表）；新增故事按 `<li><span class="story-num">05</span>...</li>` 结构追加即可，样式自动生效。
- **诗文板块「忧乐精神 · 习近平文化思想」双卡**：`index.html:328-354`（`.thought-extension.thought-extension--culture`），两张卡为「精神命脉」「守正创新」，复用思想卡片样式（`css/style.css:2743-2873`）。
- **洞庭南路「思想延伸」四卡**：`index.html:728-772`（`.thought-extension`），每张 `.thought-card` 含 `.thought-num`、`.thought-cat`、`.thought-quote`、`.thought-src`、`.thought-local`；样式在 `css/style.css:2743-2873`。桌面端使用 `.thought-grid--two` 2×2 网格；若改回三张卡可去掉 `thought-grid--two` 类使用默认三列；980px 以下自动单列。
- **统计数字**：改 `index.html:686-691` 的 `data-count` / `data-dec` 与说明文案，数字滚动由 `setupObservers()` 自动接管。
- **出处与资料说明**：若调整引文或数据来源，同步更新页脚 `details.footer-credits`（`index.html:854-862`）。
- 涉及领导人论述与公开数据时，请保持权威公开报道的原文表述与出处标注，避免改写原意或补充未经证实的数据；注意区分「守护好一江碧水」的生态治理语境与《岳阳楼记》忧乐精神的文化语境。

---

## 11. 已知约束与观察

以下为阅读源码时可直接确认的事实，供维护者留意：

1. **作品名称与登记表需保持一致**
   - 页面 `<title>`、Hero 眉题、页脚标语、`CODE_WIKI.md` 与《人工智能作品大赛作品信息登记表》中的作品名称、作品说明需同步维护；修改主题名称时请一并检查上述位置。

2. **历史沿革数据存在两处副本**
   - `index.html:184-213` 的 6 个 `.history-item` 按钮自带年份、标签、标题、摘要文案；`js/app.js:9-46` 的 `historyData` 则提供左侧大图上的详细描述。两处语义对应但并非同一份数据源，修改历史内容时需同时改两处，避免文案不一致。

3. **无 JS 时的动态区块空白**
   - `index.html` 中 `#archTabs`、`#archDetail`、`#poemTabs`、`#poemText`、`#poemFoot`、`#poemNote`、`#routeMarkers`、`#modeTabs`、`#routeStops`、`#routeDetail` 均为空容器，由 JS 在启动时渲染；禁用 JS 时，尽管 `noscript` 样式让页面可读，这些区块会缺少内容（诗文右侧静态标题会保留默认杜甫，但 tabs/正文/路线/问答无完整交互）。

4. **重复的初始静态内容**
   - 互动问答的 `#quizMain` 在 HTML 中已有静态开始页（`index.html:814-824`），而 `setupQuiz()` 末尾 `renderStart()` 会重绘同一内容；两处文案需保持一致。
   - 诗文右侧aside 在 HTML 中预置了杜甫《登岳阳楼》的默认文本，启动后由 `render(0)` 覆盖。

5. **问答题量耦合**
   - 文案中的「五问」「五道选择题」、成绩标题与 `finishQuiz()` 中的 `score === total / 4 / 3` 分档均按 5 题设计；增减题目时需同步修改 HTML 静态文案与分档逻辑。

6. **无持久化与无外部数据源**
   - 不保存答题进度、不记录路线选择，刷新页面全部重置；所有内容为本地静态数据，不依赖网络。

7. **安全边界**
   - 多处使用 `innerHTML` 拼接数据（建筑、诗文、路线、问答），当前所有数据均为源码内静态可信文本；若未来接入用户输入、URL 参数或远端接口，需要先做 HTML 转义/净化，防止 XSS。

8. **可访问性细节**
   - 仅诗文 tabs 实现了 `ArrowLeft/ArrowRight` 键盘导航；历史、建筑、路线模式的 `role="tablist"` 尚未实现方向键漫游与 `aria-controls` 指向。
   - 问答选项以按钮实现，语义可用；若追求更严格的无障碍体验，可考虑 `radiogroup` + 键盘 roving tabindex。

9. **资源体积**
   - 8 张 JPG 原图合计约 5.5 MB，其中 `zhanyue-gate.jpg`（约 985 KB）、`tower-side.jpg`（约 942 KB）、`ancient-1804.jpg`（约 918 KB）较大；页面已通过懒加载缓解首屏压力，但移动端流量仍可优化（压缩、WebP、`srcset`）。

10. **无工程化设施**
    - 无 `package.json`、无测试、无 Lint/格式化配置、无构建产物；已有 Git 仓库与 `.gitignore`（忽略 `.idea/` 与预览临时产物）；修改即生效，但也缺少自动化回归校验。

11. **加载层残留节点**
    - `runLoader()` 完成后 `.loader` 通过 `is-hidden` 隐藏并设置 `aria-hidden="true"`，节点仍保留在 DOM 中（`visibility:hidden; pointer-events:none`），不影响交互。

12. **`formatNumber` 与 `animateCount` 的小细节**
    - `animateCount` 在无有效 `data-count` 时直接 `return`，不会修改元素文本；所有现有 `.num` 元素均合法。
    - `setupObservers()` 在无 `IntersectionObserver` 的支持环境下不会创建 `data-scroll-dir`，CSS 方向位移动画自然不生效。

---

## 12. 修改速查表

| 想改什么 | 去哪里改 |
| --- | --- |
| 页面标题 / SEO 描述 / 主题色 | `index.html:6-9` |
| 加载层文案与阶段 | `js/app.js:274-279`、`index.html:30` |
| 加载时长 | `js/app.js:273` |
| 导航项与页脚导航 | `index.html:45-53`、`62-69`、`845-852` |
| Hero 标题、副标题、简介、统计数 | `index.html:84-121`、`101-114` |
| 历史节点详细内容 | `js/app.js:9-46` + `index.html:184-213`（两处同步） |
| 建筑细部内容 | `js/app.js:48-94` |
| 建筑热点位置/标签 | `index.html:240-254` |
| 建筑指标（19.42m 等） | `index.html:269-273` |
| 诗文与赏析 | `js/app.js:96-137` |
| 路线点位与坐标 | `js/app.js:139-194` |
| 路线方案与顺序 | `js/app.js:196-200` |
| 路线地图底图与地名 | `index.html:380-453` |
| 「守护好一江碧水」华龙码头金句横幅 | `index.html:492-506`，样式 `css/style.css:2343-2473` |
| 诗文板块「忧乐精神 · 习近平文化思想」双卡 | `index.html:328-354`，样式 `css/style.css:2743-2873` |
| 洞庭南路「思想延伸」四卡（忧乐精神 / 文脉守护 / 长江文化 / 文旅融合） | `index.html:728-772`，样式 `css/style.css:2743-2873` |
| 洞庭南路改造对比与故事 | `index.html:672-724` |
| 洞庭南路统计数字 | `index.html:686-691` |
| 洞庭南路插画 | `index.html:511-657` |
| 问答题目/答案/解析 | `js/app.js:202-238` |
| 问答成绩文案与分档 | `js/app.js:836-847` |
| 配色/字体/圆角/缓动 | `css/style.css:1-23`（`:root`），并注意内联 SVG 与 rgba 硬编码 |
| 响应式断点 | `css/style.css:3388-3920` |
| 减弱动效策略 | `css/style.css:3922-3961` + `js/app.js:6/248/567/709` |
| 交互引导标语（点选年代/金点/诗签/路线/开始答题） | `index.html:161`、`228`、`289`、`367`、`785`；样式 `css/style.css:3974-4001` |
| 图片版权与资料说明（含金句及文化思想引文出处） | `index.html:854-862` |
| 页脚年份 | 自动取当前年份（`js/app.js:954-955`） |

---

*文档基于当前仓库源码（`index.html`、`js/app.js`、`css/style.css`、`assets/images/`）静态分析生成。*
