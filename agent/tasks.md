# Strava 运动记录 · 2026-12-03

- [x] 将跑步记录从首页移至中英文作者页，并验证本地显示。
- [x] 重新设计跑步模块的层次与明暗主题，保留 Strava 的自动更新和原始内容。
- [x] 将 Strava 主页接入博客现有社交入口。
- [x] 在作者页展示 Strava 官方近期运动与每周汇总；用户已同意包含关注者可见记录。
- [x] 完成本地生产构建、配置测试及中英文和桌面／手机浏览器验证；正式发布随主分支推送触发。

注：官方卡片跟随 Strava 默认运动项目，已按用户要求切换为跑步，不覆盖所有运动类型。

- [x] 修复生产环境 CSP 对 Strava iframe 的拦截，重排运动记录模块，并补充真实 CSP 下的浏览器回归。

---

# Telegram 频道地址更正 · 2026-11-29

- [x] 统一博客链接、显示用户名和订阅数查询。
- [x] 增加配置与页面回归检查并通过针对性验证。

---

# Follow-up · 2026-11-06 Auto aggregate analytics

- [x] Existing main and anonymous collection audited; legal boundaries reviewed.
- [x] Implement default-on, no first-visit prompt, visible privacy controls, preserved prior opt-out, DNT/GPC, fail-closed storage.
- [x] Unit, build, SEO/bilingual and targeted browser checks run locally.
- [ ] Full GitHub CI, review and production validation.

---

# Current task — 2026-11-06 blog analytics

User approved end-to-end analytics. Exact initial upstream: 0940315. Isolated snapshot; do not push unrelated local baseline history.

- [x] Inspect existing collection, deployment and privacy boundaries.
- [x] Verify VPS resources: 453 MiB RAM, existing mirror/proxies preserved.
- [x] Test-first client consent, sanitization, scoped collection, engagement and counters.
- [x] Provision pinned GoatCounter 2.7.0 + SQLite under memory cap; private dashboard/login boundary, tested backup/restore and retention. Authenticated dashboard browser login remains user-verifiable.
- [x] Integrate first-party endpoints, bilingual privacy/settings and public article visit counts.
- [ ] Real-browser/mobile/dark-mode QA, full CI and staged release.

Decision: use lightweight mature GoatCounter rather than Node/PostgreSQL Umami on this constrained host. Opt-in analytics; DNT/GPC override; no contents/identifiers or search queries. Public article counter represents visits, not human unique people. No fake historical backfill.

---

# 任务清单

| 优先级 | 任务 | 状态 | 负责人 | 截止 |
|---|---|---|---|---|
| 高 | 全站 SEO 与 GEO（生成式引擎优化）体系升级：补齐双语 `/llms.txt` + `/llms-full.txt` 全量知识语料、文章与论文结构化 `.md` 镜像及 `<head>` 发现链；完善 `Person`（ORCID/知乎 `sameAs`）、`ProfilePage`、`DefinedTerm`、`CollectionPage` 等全路由 JSON-LD 与英文 Highwire 学术元信息；补齐 8 个顶层双语路由 1200×630 OG 图、AI 搜索摘要指令（`max-snippet:-1` / `max-image-preview:large`）、RSS `atom:link`、AI 爬虫策略及构建期 SEO+GEO 自动化校验（零视觉/样式改动；202 单测 + 42 页 SEO/GEO 校验 + 35 E2E 全绿） | ✅ | Antigravity | 2026-11-15 |
| 高 | 全站视觉艺术指导对比评审总集交付（完成 V4「苍穹构图」6 组真机 DOM 样图终版精修：修复全页 `[data-ux-reveal]` 折叠显影、暗色 `EN` 开关、`01` 章节徽标、`2026` 年份铭牌与 `/agents` 页头水印；并汇总 Baseline + V1–V4 全历史设计对比文档 `design_evolution_comparison.md`，`src/` 保持零改动待用户拍板） | ⏳ | Antigravity | 2026-11-13 |
| 高 | 仓库分支与多工作树全面整合（PR #56 `5777313` 锁文件预检、PR #25 `dbabe31` VPS 静态镜像流量防护与 CN CIDR 更新器、PR #36 `85ce505` Highwire 学术论文引用元信息合入 `main`；清理 11 个二级 worktree、44 个本地分支与 59 个远端分支，仅保留 `main`、本地 WIP 归档 `483b89c` 及未合并草稿 PR #47） | ✅ | Antigravity Swarm | 2026-11-12 |
| 高 | 会话/history回溯已上线（PR #57，e5c9c0c）：12份公开变更归并6项真实票据，中英翻阅/来源/无JS完整读取；工时与并发保持未知。Mac mini开发，179单测/390浏览器及生产回查通过 | ✅ | ChatGPT + 口径/文案/实现审阅 agents | 2026-10-25 |
| 高 | 中文源自动英文同步正式启用；PR54修复+PR55真实自动发布完成，40页/20对语言、389浏览器测试与线上双引擎验收通过 | ✅ | ChatGPT + 三个实现Agent/独立审查 | 2026-10-25 |
| 高 | 目录平滑跟随二次修复：每帧位移≤24px、远跳标记淡出；中英 Chromium/WebKit、反向跳转及原目录场景20/20 E2E通过，164单测与双语构建检查通过，待完整CI与线上验收 | ⏳ | ChatGPT | 2026-10-25 |
| 高 | 文章目录首轮平滑跟随 PR #50 已上线（4cac12d）：159单测与完整E2E通过；原生smooth在低帧率仍会出现136–286px跳变，已在2026-10-25二次修复中接续 | ✅ | ChatGPT | 2026-10-24 |
| 高 | 英文旁注修复已上线（PR #51，86183a0）：164单测/346浏览器测试通过；正式站66组逐注几何检查、6页中英注释对应通过，WebKit验证不等同用户本机Safari | ✅ | ChatGPT | 2026-10-24 |
| 中 | Agent 工作观察站已上线（PR #48，46ffc8f）：中文主页挂件、/agents、6条研究证据、记录口径与模板；个人数据留空。集成双语主线后159单测/326浏览器测试、39页sitemap/19对译文及正式站回查通过；v1/v2原图归档 | ✅ | ChatGPT + 指标/页面 agents | 2026-10-24 |
| 高 | 中英双语：19对页面正式上线；153单测/324浏览器测试通过，38网址IndexNow提交成功；PR #49 | ✅ | ChatGPT | 2026-10-24 |
| 高 | 阅读目录舒适跟随已上线（PR #46，8ba7ef1）：当前链接提前上移、末项保留96–112px间距；149单测/315 E2E及线上9状态、收起展开/返回跳转/正文位置通过，24张截图留档 | ✅ | Codex | 2026-10-22 |
| 高 | 交互挂件改版已上线（PR #52，3f66cb4）：每项数据独立外形与操作，/agents首屏4件、首页82px入口；迁至Mac mini直接开发，164单测/351 E2E及生产鼠标/键盘/触屏通过 | ✅ | ChatGPT + UI/测试 agents | 2026-10-25 |
| 高 | 有序非对称扩展已上线（PR #45，5dc474d）：9页共用首项/宽窄/末项规则，研究/写作长空栏及单篇半屏消除；149单测、312 E2E（1重试）与线上18视图/图片/双目录/19页SEO通过，57张截图留档 | ✅ | Codex + 独立页面 agents | 2026-10-22 |
| 高 | DUAP方法图已上线（PR #44，1c41bdb）：原图三页共用、作者图文重排、PDF裁图保持原比；149单测/295 E2E，线上原图哈希、放大/焦点/位置恢复、手机及19页SEO通过，各版截图与调研留档 | ✅ | Codex + 论文主页调研 agent | 2026-10-22 |
| 高 | 有序非对称已上线（PR #43）：原比无框海报、横向年份/实践头、12列宽窄节奏；145单测/287 E2E与线上比例/键盘/目录/手机/19页SEO通过，各版截图留档 | ✅ | Codex + 归档 agent | 2026-10-22 |
| 高 | 统一内容档案已上线（PR #42）：作者项目/关注、首页近期、归档与论文主体共用数据驱动组件；145单测/279 E2E、线上交互/目录/评论/19页SEO通过，v0–v4及正式截图留档 | ✅ | Codex + 独立页面 agents | 2026-10-21 |
| 高 | 全站图版与轻交互已上线（PR #40）：5幅可核验经典图、10个页面共用预览/来源；145单测/262 E2E及正式图像/键盘/滚动/手机与SEO回查通过，原则及各版截图已归档 | ✅ | Codex + 图源研究/页面审查 agents | 2026-10-21 |
| 高 | 中文搜索 SEO 第二轮：百度手动收录 URL 清单、论文 OG、重点目录中文摘要、每周生产 SEO 巡检；等待 PR CI/正式上线验收。百度站点所有权和实际收录需用户在站长平台确认 | ⏳ | ChatGPT | 2026-10-20 |
| 高 | 中文搜索 SEO 第一轮 PR #34 已合并并部署，246 项 E2E 与构建检查通过，正式域名 19/19 URL 可抓取；IndexNow 提交 HTTP 202 等待密钥验证，搜索平台实际收录未确认 | ✅ | ChatGPT | 2026-10-20 |
| 高 | 构图重做已上线（PR #37）：漫游首屏地图、作者跨栏署名/相纸肖像/早期代表作；145单测、247 E2E及正式桌面/手机交互与SEO回查通过，所有版本截图已归档 | ✅ | Codex + 两位视觉实现 agent | 2026-10-20 |
| 高 | 修复六项顶部导航被压成竖排：按内容分配导航列宽、禁止标签折行，补桌面/手机/滚动与无JS断行测试；保留胶囊与搜索 | ⏳ | ChatGPT | 2026-10-19 |
| 高 | 漫游：命名/导航/双入口、真实阅读路线、搜索筛选和图/列表预览已完成；139单测、33项原有/首轮E2E与15项最终漫游检查通过，待PR全量CI/发布 | ⏳ | ChatGPT | 2026-10-19 |
| 高 | Research Atlas 改版：作者档案、真实论文索引及项目/写作路径；主题/归档/论文、图谱、概念与404视觉一致；单测134/134、原31项定向E2E通过；全量CI发现5项首屏间距回归，已收紧留白并补中文断行验收，复验中 | ⏳ | ChatGPT | 2026-10-19 |
| 高 | 修复文章评论区过窄：宽度与阅读/翻页版心一致、手机版式不变，134 单测、5项 E2E、实际 Waline 浏览器截图验收通过 | ✅ | ChatGPT | 2026-10-19 |
| 高 | 文章页封面移除显式“放大”标签，保留点击预览；章节先行时消除多余留白并保留移动目录，127单测、25项旧E2E及3项新增E2E通过，桌面/手机截图和页面测量已验收 | ✅ | ChatGPT | 2026-10-19 |
| 高 | 修复大陆访客 Waline 评论 API：主域同源转发、保留原数据库/路径、回归验证和大陆网络实测 | ⏳ | ChatGPT | 2026-10-19 |
| 高 | 全站风格统一：沿用纸面/橙色/线稿与胶囊；检查所有页面、共享控件、深浅色/手机与发布验收 | ⏳ | ChatGPT | 2026-10-18 |
| 高 | 修复顶部胶囊收拢时露出空白：测量文档流头部高度并延迟两条 scroll timeline；10项原始E2E、最新124单测及移动搜索补修5项E2E通过，待PR CI/线上回查 | ⏳ | ChatGPT | 2026-10-18 |
| 高 | 检索入口已发布：GitHub个人主页与3个相关项目共4处引用、博客仓库入口/7标签；作者/论文索引11→14、Person URL。121单测/9定向/191整站通过，公开回读完成；Google收录未确认 | ✅ | Codex + 只读 agent | 2026-10-18 |
| 高 | 顶部胶囊已上线（PR #21）：桌面原收拢/圆角/留白恢复，手机两行与搜索适配；另修中文片段监听异常。118单测、最终190项CI及线上导航/阅读验收通过，35张版本截图保留 | ✅ | Codex + 只读 agent | 2026-10-18 |
| 高 | 阅读字体与编号比例已上线（PR #20）：主/子编号20.8/17.64px、旁注15.5px，清理回链与语义混排；118单测、186项PR/合并E2E与线上阅读验收通过，28张版本截图+3张参考图保留 | ✅ | Codex + 只读 agent | 2026-10-18 |
| 高 | 文章封面点击放大已上线（PR #19）：原图/尺寸切换/键盘与背景关闭/阅读位置恢复；116单测、7定向、181项PR/合并E2E通过，18张截图归档及线上验收完成 | ✅ | Codex + 并行 agent | 2026-10-18 |
| 高 | 文章页头留白/阴影与真实hover已上线（PR #17/#18）；116单测/20交互回归/174项PR/合并E2E通过，线上上浮6px无正文位移，旁注可操作；18张页面截图归档 | ✅ | Codex | 2026-10-18 |
| 高 | 入口页比例与字号已上线（PR #16）：首页可读代码/介绍、双列主题、完整摘要、作者自适应栏；116单测/18定向/171项PR/合并E2E和线上14视图通过，46张页面截图及2张参考图归档 | ✅ | Codex + 并行 agents | 2026-10-18 |
| 高 | 封面展示精修已上线（PR #15）：原图保留，宽屏约410px与窄屏自适应；116单测/68相关E2E/156项PR/合并E2E和线上阅读交互通过，12张前后/正式截图归档 | ✅ | Codex | 2026-10-18 |
| 高 | 整篇文章浮动纸面及280px封面已发布（PR #14）；116单测、155项PR/合并E2E通过，6张本地截图及线上页面/资源一致性已核验 | ✅ | Codex | 2026-10-18 |
| 中 | PR #14正式桌面/手机截图已用独立Chromium补齐，归档为封面精修v0；旧桌面临时标签页待解锁后清理 | ✅ | Codex | 2026-10-18 |
| 高 | 文章「边缘标注」与论文「元数据优先」已上线（PR #13）；修复代码对比度及手机目录落点，116单测/155项PR及合并E2E和线上验收通过，29张视觉版本截图已归档 | ✅ | Codex + 并行 agents | 2026-10-17 |
| 高 | 主题/文章归档/论文列表图纸风格已上线（PR #12）；116单测、148项PR及合并E2E与线上验收通过；阅读页原样保留，真实内容的3版阅读设计预览已完成并交付评审 | ✅ | Codex + 并行 agents | 2026-10-17 |
| 高 | 首页亮橙图纸标注已上线：姓名/代码题签/主题与文章索引/导航控件统一；116单测、143项PR E2E、合并CI及线上明暗/手机/搜索验收通过，PR #11 | ✅ | Codex + 并行 agents | 2026-10-17 |
| 高 | 用户确认的整屏建筑线稿首页已上线：大字姓名/纸面代码、drawing导航、手机/深色与平板展开；116单测、139项PR E2E、合并CI及线上图片/搜索/评论验收通过，PR #10 | ✅ | Codex + 并行 agents | 2026-10-17 |
| 高 | 个人研究工作台精修：个人身份主次、薄边代码窗口、局部光源、精选大图/细线列表已上线；116 单测、80 项定向/133 项云端 E2E 与线上视觉验收通过，PR #9 | ✅ | Codex + 并行 agents | 2026-10-16 |
| 高 | 修复用户反馈：目录吸顶/章节跟随、原 research.ts 与有色背景恢复；116 单测、65 项定向/131 项云端 E2E 通过，PR #8 已发布并实测线上滚动与首页 | ✅ | Codex + 并行 agents | 2026-10-16 |
| 高 | Apple 风格界面打磨：系统字体/中性表面/轻薄导航与真实研究概览；116 单测、PR 完整 E2E 124/124、合并 CI 与线上桌面/手机/搜索/评论验收通过，PR #7 已发布 | ✅ | Codex | 2026-10-16 |
| 高 | 品牌网址同步：a-znk-blog.vercel.app 已上线；19 页 canonical、RSS/sitemap、评论服务、GitHub 入口及新 Google 属性/地图已核验 | ✅ | Codex | 2026-10-16 |
| 高 | 站名与检索信号：统一 A-Znk的blog 品牌/标题/结构化数据和公开入口（PR #5 已发布，合并 CI 124/124） | ✅ | Codex | 2026-10-16 |
| 中 | Google 主动提交：Search Console 所有权验证、sitemap 提交、首页实时测试和索引请求已完成；原域名验证文件已发布（PR #6） | ✅ | Codex | 2026-10-16 |
| 中 | 新域名 Google 收录：实时测试通过、站点地图读取成功；首页手动索引请求触及每日配额，待额度恢复再申请，实际收录仍待 Google | ⏳ | Google / Codex | - |
| 高 | 错误路径恢复：补充品牌一致的 404 页，保持 HTTP 404/noindex，首页/主题/搜索与真实 404/noindex 验证通过，PR #4 已发布 | ✅ | Codex | 2026-10-15 |
| 高 | 无障碍跟进：修复脚注说明目标、阅读进度/评论/社交链接地标，以及已测出的旁注和页脚文字对比度，已随 PR #3 发布，117 项 E2E 通过 | ✅ | Codex | 2026-10-15 |
| 高 | 深度浏览与发布：核验现有运行状态，修复已复现的访问/交互/加载问题，完成自动检查和真实浏览器验收并交付可访问部署（PR #2，原域名已上线） | ✅ | Codex | 2026-10-15 |
| 高 | 视觉与交互第一轮：移动搜索独立界面、首页入口重排、弱文本对比度与阅读首屏压缩，保留现有阅读契约（已于 2026-10-15 发布） | ✅ | Codex | 2026-09-06 |
| 高 | 正式运行收口：验证并交付论文功能、定位 Vercel 失败、核验生产配置、完成发布与运行检查 | ✅ | Codex | 2026-09-06 |
| 高 | 建立论文 PDF 自动增强管线：解析摘要/概论、识别 pipeline 图、生成封面与来源清单，并接入页面与验证命令 | ✅ | AI Assistant | 2026-08-04 |
| 高 | 从作者 Google Scholar `NTwrnCIAAAAJ` 导入并交叉核验真实论文，替换论文页设计样稿 | ✅ | AI Assistant | 2026-08-04 |
| 高 | 新增独立论文成果体系：`papers` 内容集合、论文索引/详情页、导航与搜索接入、学术元数据及响应式视觉验证 | ✅ | AI Assistant | 2026-08-03 |
| 高 | 调查 PR #1 的 GitHub CI 与 Vercel 失败，安全合并 `origin/main` 到 `feat/optimize-pass`，按根因做最小修复并完成验证、提交与推送 | ✅ | AI Assistant | 2026-08-01 |
| 高 | 顶部栏第六轮：内容随框收敛（同一 scroll timeline + `@property` 进度值驱动字号/间距/控件尺寸），保持文字不被缩放 | ✅ | AI Assistant | 2026-07-29 |
| 高 | 顶部栏第五轮：折叠药丸补 26px 内边距、改用 Apple 连续曲率 squircle 圆角、折叠缓动加有界 overshoot，并把几何统一到 token | ✅ | AI Assistant | 2026-07-29 |
| 高 | 顶部栏第四轮：改为滚动位置驱动的连续折叠（表面与内容拆分、仅动 transform/scale、材质统一），并修掉横向溢出与滚动驱动动画导致的测试挂死 | ✅ | AI Assistant | 2026-07-28 |
| 高 | 三轮收敛顶部栏：改用隔离 View Transition 做 top↔compact 几何 morph（760ms），补 FLIP 回退与 reduced-motion 直切，并把 compact 最小停留提到 820ms 以免快速滚动截断动画 | ✅ | AI Assistant | 2026-07-28 |
| 高 | 修复 E2E 假绿链路：强制 Playwright/CI 使用 production build，自建共享稳定态 helper，移除无语义固定等待，并把阅读进度测试强化为两段真实滚动与双边区间断言 | ✅ | AI Assistant | 2026-07-28 |
| 高 | 二轮收敛顶部栏与目录动画：移除逐帧重栅格的 `filter`/`border-radius`/`blur(0.2px)`，把折叠改为匀速 520ms，并修复平滑滚动与主题存储键两处测试仪器缺陷 | ✅ | AI Assistant | 2026-07-27 |
| 高 | 修复顶部栏三态切换卡顿（改为只动合成属性），并为文章页目录加可收起交互：带真实高度插值动画、localStorage 记忆、`aria-expanded` 与 reduced-motion 支持 | ✅ | AI Assistant | 2026-07-27 |
| 高 | 引入 Tailwind CSS v4 并分批全量迁移四个样式簇（shell / discover / reading / home+author），保 DOM 与类名契约；同时修复迁移中暴露的既有缺陷与 8 项存量问题，并把 e2e 的固定等待改为等真实稳定态 | ✅ | AI Assistant | 2026-07-26 |
| 高 | Tailwind v4 迁移后死代码清理与 CSS 归属澄清：逐条核验四条主张，删除不可达的 `SiteFooter.astro`/`footer.css` 与悬空 `.site-footer`/`.author-links` 选择器，拆分 `.post-waline-comments-section` 单一归属，并对证伪/判断题项给出保留理由，全程零渲染变化 | ✅ | AI Assistant | 2026-07-26 |
| 中 | 通读当前项目：梳理双 runtime、内容模型、Markdown 管线、客户端控制器、主题 token、测试/CI 与部署现状，并输出文档漂移与风险清单 | ✅ | AI Assistant | 2026-07-26 |
| 高 | 准确修复视觉审查发现的问题：覆盖搜索裁切/焦点、移动归档/concept overflow、文章 rail、阅读断点、raw slug、轮播滚轮、主题 toggle、back-to-top、Waline 语气与截图复核 | ✅ | AI Assistant | 2026-06-03 |
| 高 | 对博客进行视觉检查：用真实浏览器检查首页、discover 页面、文章阅读页、归档/作者页、主题切换、搜索和响应式布局，输出视觉问题清单 | ✅ | AI Assistant | 2026-06-03 |
| 高 | 深度解决全面审查发现的混乱点：修 Node/CI engine、Waline RLS LOGIN 契约、CSP allowlist、audit 门禁、未用依赖、README 版本、格式噪声和 E2E 并发导航超时 | ✅ | AI Assistant | 2026-06-03 |
| 高 | 全面审查当前仓库还剩哪些混乱点：覆盖分支/upstream、dirty worktree、文档记录、配置/锁文件、未跟踪文件和误推风险 | ✅ | AI Assistant | 2026-06-03 |
| 高 | 整理 Git 分支树：对齐本地 main 到 origin/main，梳理 review-fixes / origin/review-fixes / 当前未提交改动关系，并沉淀分支地图 | ✅ | AI Assistant | 2026-06-03 |
| 中 | 创建一个基于用户偏好的 Codex pet：可爱的二次元高额头女孩，带知识博客/研究工程气质，并产出可安装宠物包或明确生成阻塞点 | ✅ | AI Assistant | 2026-06-03 |
| 高 | 并行阅读当前项目内容：先粗扫仓库结构、依赖、运行时与验证入口，再用多 agent 深读页面/runtime、内容/Markdown/评论、测试/部署边界并汇总架构地图 | ✅ | AI Assistant | 2026-06-03 |
| 高 | 修复不同宽高比下 header 搜索栏被压缩/溢出的问题：复现 824px 低高视口，搜索打开后占完整行并保持导航/主题按钮在视口内 | ✅ | AI Assistant | 2026-06-02 |
| 高 | 实施审查修复计划：修 CI/SITE_URL、Waline server 安全与 smoke、RLS 专用角色、reading/discover 视觉边界、搜索/轮播交互、endpoint/footnote 测试与 audit 门禁 | ✅ | AI Assistant | 2026-06-02 |
| 高 | 全面代码审查当前博客项目：并行覆盖前端视觉/后端/Waline/数据库/安全/性能/测试，输出分级问题、修复示例与优先级路线图 | ✅ | AI Assistant | 2026-06-02 |
| 高 | 更新当前项目到远端最新状态，并阅读仓库结构、核心链路与待办风险 | ✅ | AI Assistant | 2026-06-02 |
| 高 | 对当前项目进行深度 review：并行审查架构、前端运行时、内容管线、测试工程与安全/部署边界，输出真实问题与风险清单 | ✅ | AI Assistant | 2026-04-29 |
| 高 | 修复 review 发现的全部问题：SITE_URL fail-fast、.gitignore 补全、Waline RLS 安全网、WalineComments 错误信息隐藏、robots.txt 动态绝对 URL、search-index 安全头与缓存 | ✅ | AI Assistant | 2026-04-29 |
| 高 | 对最新一轮 code review 的 5 项问题做全面修复：还原依赖、把 `pnpm build` 与 GitHub CI 接入统一验证入口、修复非首页 discover 与 Waline 在 `system + OS dark` 下未跟随暗色的问题、补 waline-server 最小 smoke、并新增非首页 system-dark 回归 | ✅ | AI Assistant | 2026-04-12 |
| 高 | 继续收紧首页“关注领域”轮播的多次快速点击响应：避免累计点击后仍需串行播放整段动画，要求窗口更快追上用户意图 | ✅ | AI Assistant | 2026-04-12 |
| 高 | 收紧首页“关注领域”轮播的快速连续点击交互：取消必须等待单次动画结束的输入丢失与反馈迟滞 | ✅ | AI Assistant | 2026-04-12 |
| 高 | 继续收紧首页“关注领域”卡片纵向比例：在上一轮基础上再缩短一点，并保持四卡窗口、hover 与轮播节奏不变 | ✅ | AI Assistant | 2026-04-12 |
| 高 | 将 `pnpm build` 纳入统一验证入口并补 GitHub CI workflow，避免 `test:all` 与人工提交流程脱节 | ✅ | AI Assistant | 2026-04-12 |
| 中 | 为 `waline-server/` 补最小 smoke / 自动验证，减少前端 wrapper 之外的评论回归盲区 | ✅ | AI Assistant | 2026-04-12 |
| 高 | 收紧首页“关注领域”卡片纵向比例：降低过高卡片高度并重平衡标题/描述/底部统计的垂直分配 | ✅ | AI Assistant | 2026-04-11 |
| 高 | 收紧文章页目录跟进时机与进度条动作：让底部章节在上半屏就驱动 TOC 跟进，并把 progress 过渡收敛为更柔和的对称节奏 | ✅ | AI Assistant | 2026-04-11 |
| 高 | 修复文章页目录在底部场景的进度条 bug：恢复长目录的自适应滚动，并修正进度条/轨道在容器自滚后的底部错位与裁切 | ✅ | AI Assistant | 2026-04-11 |
| 高 | 为文章 Markdown 新增 spoiler 指令：支持块级/行内隐藏内容、posts-only 校验、阅读页样式与交互，并补齐转换约束与页面回归测试 | ✅ | AI Assistant | 2026-04-11 |
| 高 | 修复文章页全屏时目录与正文容器间距过大的问题：收紧 ultrawide 阅读页 TOC spacer，并补齐 1920px 回归验证 | ✅ | AI Assistant | 2026-04-11 |
| 中 | 核查文章页全屏下目录与正文容器间距过大的根因，并量化不同 viewport 下的实际轨道宽度与间距来源 | ✅ | AI Assistant | 2026-04-11 |
| 中 | 收紧代理工作流中的浏览器/截图复查规则：仅对真实渲染或浏览器行为有影响的改动要求人工复查，并把触发/跳过条件写入 `AGENTS.md` | ✅ | AI Assistant | 2026-04-11 |
| 高 | 写作并发布《MyBlog 的设计说明书》：新增单源文章、SVG 封面与 `/design.md` 双出口，并补齐对应验证 | ✅ | AI Assistant | 2026-04-11 |
| 高 | 快速并行掌握仓库：拆分 runtime/pages、内容契约、测试与交付三条线并汇总当前架构地图、风险与后续入口 | ✅ | AI Assistant | 2026-04-11 |
| 中 | 补齐文章 canonical / OG / Twitter 元数据，并让文章页输出 article 级语义与分享图 | ✅ | AI Assistant | 2026-04-01 |
| 中 | 收敛文章页 TOC 的重复客户端实现，避免 TocSidebar 与 PostToc 多套 observer / scroll 逻辑并存 | ✅ | AI Assistant | 2026-04-01 |
| 中 | 收紧 Waline 挂载边界：补充 init 失败回退并评估改为 `client:visible` 以降低文章首屏负担 | ✅ | AI Assistant | 2026-04-01 |
| 中 | 补 cross-collection integrity 测试并收紧文章 heading contract，防止坏 slug、orphan h3 与 h4-h6 静默进入线上 | ✅ | AI Assistant | 2026-04-01 |
| 中 | 收紧 TypeScript 检查边界，避免根目录临时脚本被 `astro check` 纳入诊断范围 | ✅ | AI Assistant | 2026-04-01 |
| 高 | 修复文章页 figure marginalia 与正文内联引用的双向 hover / flash 联动回归，并补齐对应 E2E | ✅ | AI Assistant | 2026-03-31 |
| 高 | 统一文章日期格式化与归档分组的时区处理，避免构建环境变化导致发布日期与归档月份漂移 | ✅ | AI Assistant | 2026-03-31 |
| 高 | 修正 concept 页面“引用它的主题”聚合逻辑，改为按真实引用文章的 topics 反查而非只看 entryPosts | ✅ | AI Assistant | 2026-03-31 |
| 高 | 收紧文章页列表缩进与选中文本可见性：让列表左缘贴回正文列，并为阅读页补更高对比度的 `::selection` 高亮 | ✅ | AI Assistant | 2026-03-30 |
| 高 | 校准文章页全屏下 markdown 分割线与正文 measure：修复 `hr` 在大屏分支短于段落/列表导致的视觉错位，并补齐回归测试 | ✅ | AI Assistant | 2026-03-30 |
| 高 | 对博客项目进行正式 code review：并行审查核心模块、页面、数据流、状态管理、构建配置和公共组件，输出真实问题与高风险设计清单 | ✅ | AI Assistant | 2026-03-30 |
| 高 | 收紧文章页正文 measure 与分割线：缩短桌面端正文列宽，并同步收回标题 divider 与 `SECTION` 横线长度 | ✅ | AI Assistant | 2026-03-30 |
| 高 | 审计并收紧首页“关注领域”的 light / dark / system 主题行为：补足链接外层约束并新增主题切换回归 | ✅ | AI Assistant | 2026-03-29 |
| 高 | 继续精修首页“关注领域”循环列表：消除底部轻微裁切，并修正左右切换动画不对称/单侧触发异常 | ✅ | AI Assistant | 2026-03-29 |
| 高 | 精修首页“关注领域”循环列表：让切换动画更优雅，并修复轮播切换压制卡片 hover 上浮的问题 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 重做首页“关注领域”为优雅循环 4 卡列表：移除滚动/进度条感，改成循环切换并保证卡片桌面端同高 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 继续放宽文章阅读页正文 measure：让段落更晚换行，并让 `SECTION` 分割线随之变长，目录位置保持不变 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 调整文章阅读页桌面端版心：增大正文内容宽度，缩小正文与右侧注释的空白，同时略增注释与右边框距离且保持目录位置不变 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 让文章页接入首页同款 ambient 背景，但保持阅读布局、TOC、Waline 与其余页面不变 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 按 Homepage-First runtime-first 方案完成 discover / reading 双运行时落地：统一全站非文章页面背景、hero、CTA、section-head、footer 与文章页家族化收口，并补齐 runtime matrix / 页面级 E2E | ✅ | AI Assistant | 2026-03-28 |
| 高 | 以 UX consistency reviewer 视角审查首页与非首页代表页面，输出设计漂移点、验收启发式与硬性批评 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 作为 Frontend implementation architect 审核全站路由与样式架构，输出“首页 runtime 扩展到全站”的系统设计决策与陷阱批判 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 作为 Design Systems Lead 解构当前首页实现，输出可扩展到全站的 homepage-first 设计模型与迁移失败模式批判 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 复盘“只有首页变了、其他页面几乎没变”的根因，明确当前仅完成首页 runtime 迁移而非全站视觉迁移 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 将首页“关注领域”改成可滑动/滚动的 4 卡窗口：一次展示 4 个 topic，但允许继续切换剩余主题 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 补齐作者页与归档页对共享封面/hover/button 视觉原语的接入，消除“首页已更新但次级页面无变化”的断层 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 深度复刻参考 featured card 与主按钮：统一全站封面图显示/hover 语言，并按 review workflow 完成实现与独立复核 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 对首页 reference-mode 做严格复刻 follow-up：修正背景覆盖、浮动节奏、按钮与卡片参数，使其更贴近参考项目 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 按参考项目像素级复刻首页正文：保留现有顶栏与文章页，重做 split hero / 关注领域 / 精选文章+近期列表 / 首页专属 footer，并补齐选择器与 E2E 回归 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 详细梳理 `参考项目/remix_-misty-shadows-ui-gallery.zip` 的结构、视觉语言、交互模式与可迁移要点 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 并行梳理整个项目并输出前端大规模重写前的结构基线、风险清单与迁移建议 | ✅ | AI Assistant | 2026-03-28 |
| 高 | 继续增强文章页 ambient shadow 的浓度与存在感，让白底彩色虚影更明显 | ✅ | AI Assistant | 2026-03-25 |
| 高 | 按“双层同源图片 + 底层高斯模糊虚影 + 顶层白边与轻阴影 + hover 联动”逻辑重做文章页封面 | ✅ | AI Assistant | 2026-03-25 |
| 高 | 继续加强文章页封面图重影：提高存在感并扩大右下失焦范围，但不破坏阅读页克制气质 | ✅ | AI Assistant | 2026-03-25 |
| 高 | 给文章页封面图添加贴体重影，以体现轻微浮动感并保持阅读页克制气质 | ✅ | AI Assistant | 2026-03-24 |
| 高 | 取消文章页封面图的所有阴影/残像效果：移除 `ghost/haze/drop-shadow` 路径，恢复为单张干净封面图并同步收口 E2E | ✅ | AI Assistant | 2026-03-24 |
| 高 | 撤回文章页封面 `haze` 层：去掉新增边界层，改回单层更柔和的 `ghost` 残像并继续软化边缘 | ✅ | AI Assistant | 2026-03-24 |
| 高 | 继续软化文章页封面图边界：将单层 ghost 重构为 `haze + ghost + main` 三层同源残像，消除可辨识轮廓并保留柔和右下失焦感 | ✅ | AI Assistant | 2026-03-24 |
| 高 | 彻底重构文章页封面图效果：取消 `drop-shadow()` 阴影模型，改为更贴近本体的右下同源模糊重影，并同步更新封面 E2E 语义 | ✅ | AI Assistant | 2026-03-24 |
| 高 | 基于成熟 CSS `drop-shadow()` 方案彻底重写文章页封面图阴影：移除 `haze/ghost` 副本层，改为单图右下柔和模糊阴影并同步更新 E2E 断言 | ✅ | AI Assistant | 2026-03-24 |
| 高 | 按参考图彻底重写文章页封面残像：由单层副本改为 `haze + ghost + main` 双层残像拖尾，消除清晰边界并补足贴体阴影感 | ✅ | AI Assistant | 2026-03-24 |
| 高 | 彻底重构文章页封面图残像设计：让主图在右下方拖出更贴近本体的同源失焦重影，保留结构信息并实现无边界雾化散开 | ✅ | AI Assistant | 2026-03-24 |
| 高 | 并行梳理博客项目 UI 设计：快速掌握布局骨架、视觉语言、样式 token 与页面体验模式，并沉淀成可复用认知图谱 | ✅ | AI Assistant | 2026-03-24 |
| 高 | 重做文章页封面图重影效果：从远距离模糊阴影改为近距离失焦残像，保留结构信息并实现非对称雾化散开 | ✅ | AI Assistant | 2026-03-24 |
| 中 | 将文章页顶部封面重影边缘改成更雾化的衰减，而不是可感知的清晰边界 | ✅ | AI Assistant | 2026-03-23 |
| 中 | 增强文章页顶部封面本体清晰度，并让重影边缘更虚化、更有形状模糊感 | ✅ | AI Assistant | 2026-03-23 |
| 中 | 继续提升文章页顶部封面重影的信息量：让重影层更清晰、隐约保留原图结构 | ✅ | AI Assistant | 2026-03-23 |
| 中 | 微调文章页顶部封面重影：让模糊层更接近本体、减小偏移并保留右下残影 | ✅ | AI Assistant | 2026-03-23 |
| 高 | 撤回误改的文章预览卡片重影实现，并仅调整文章详情页标题上方封面图的右下模糊重影 | ✅ | AI Assistant | 2026-03-23 |
| 高 | 将文章预览卡片封面重做为右下模糊重影：在 `PostCover` / `PostCard` 链路中用图片副本替代卡片阴影，并覆盖归档方形封面 | ❌ | AI Assistant | 2026-03-23 |
| 中 | 将文章封面虚影改为按图片尺寸 20% 错位：用百分比平移替代固定 rem 偏移，并通过截图复核 | ✅ | AI Assistant | 2026-03-23 |
| 中 | 实验文章封面“大尺度大错位”虚影：显著拉大副本尺寸与右下偏移，并通过截图确认效果 | ✅ | AI Assistant | 2026-03-23 |
| 中 | 收敛文章封面虚化副本为右下轻微错位虚影：裁掉四周均匀糊边，只保留右下残影 | ✅ | AI Assistant | 2026-03-23 |
| 中 | 微调文章封面虚化副本：进一步向右下偏移，并恢复为与原图同尺寸 | ✅ | AI Assistant | 2026-03-23 |
| 高 | 将文章封面阴影重做为“图片虚化副本偏移”效果：用同源图片的模糊偏移层替代传统 box-shadow | ✅ | AI Assistant | 2026-03-23 |
| 高 | 调整文章页封面图为“图片本体承载阴影”：去掉外层容器材质，仅增强图片自身的柔和悬浮阴影 | ✅ | AI Assistant | 2026-03-23 |
| 高 | 清理搜索框原生焦点橙框并提升输入文字清晰度：去掉浏览器 search field 默认外观残留 | ✅ | AI Assistant | 2026-03-23 |
| 高 | 提升顶部功能清晰度与搜索框现代感：鼠标回到顶部区域时让 header 进入更清晰的展示态，并重做搜索框视觉 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 参考苹果 Liquid Glass 官方思路重做顶部栏材质分层：让 header 更像“外层一块主玻璃”，同时不影响原有缩放与三态逻辑 | ✅ | AI Assistant | 2026-03-22 |
| 中 | 继续增强顶部栏液态玻璃的折射与光线扭曲感：提升 caustics / refraction 层次，其余结构与动画保持不变 | ✅ | AI Assistant | 2026-03-22 |
| 中 | 放慢并柔化顶部栏三态动画：让 header 的 top / compact / hidden 切换更丝滑、稳定且不过快 | ✅ | AI Assistant | 2026-03-22 |
| 中 | 去掉顶部栏显式白色边缘线，并将 header 材质进一步收敛到更接近苹果液态玻璃的边缘与高光语言 | ✅ | AI Assistant | 2026-03-22 |
| 中 | 修复顶部透明玻璃导致的文字发虚问题：在保持液态玻璃风格前提下提升 header 文案可读性 | ✅ | AI Assistant | 2026-03-22 |
| 中 | 继续增强顶部栏液态玻璃效果：仅提升 header 的高光、折射、层次与悬浮感，其余结构与交互保持不变 | ✅ | AI Assistant | 2026-03-22 |
| 中 | 优化顶部栏材质表现：保留现有结构与三态逻辑，仅把 header 提升为液态玻璃质感并确保文字清晰可读 | ✅ | AI Assistant | 2026-03-22 |
| 中 | 阅读当前项目并并行建立可复用的 harness 上下文：梳理应用架构、内容/评论链路、验证命令与关键约束，并回写 agent 文档 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 统一文章页右侧文字型边注为类型化脚注链路：正文引用与信息注释统一使用标准 GFM 脚注，图表说明保留 figures 但按同一 sidenote 视觉渲染，并移除 posts schema 中的 annotations / references | ✅ | AI Assistant | 2026-03-22 |
| 中 | 修正 legacy reference 的 rail 显示标签语义：统一显示为 `文N`，不再沿用脚注式 `[n]` 标签 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 修复 scholar rail 混合脚注/注释/图表时的编号空间冲突：避免重复数字、跳号错觉与由此产生的排序误读 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 将 posts 的 references 从 frontmatter 主入口迁移为标准 GFM 脚注入口，并把 scholar rail / figure sourceRefIds 统一接到 markdown footnotes，保留 legacy references 作为兼容 fallback | ✅ | AI Assistant | 2026-03-22 |
| 低 | 进一步提升正文脚注数字的可见性：在上一轮基础上继续放大并加粗正文中的脚注号与行内 marginalia 入口 | ✅ | AI Assistant | 2026-03-22 |
| 中 | 增强正文与侧边注释数字标号的可见性：略微加粗加大，并强化 hover / linked-hover / focus 的高亮反馈 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 修复《段落锚点短评的最小实现》中 optimistic-tradeoff 注释的错误锚点，使其回到“状态与回滚”段落附近 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 修复无锚点参考文献在 scholar rail 中被错误排到顶部的问题，并补充段落锚点文章的布局回归测试 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 修复列表项脚注缺少锚点导致右侧注释沉到底部的问题，并让脚注浮动到对应列表项附近 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 修复文章页脚注因 rail 重排导致的编号错乱问题，并保持脚注显示数字与正文原始引用顺序一致 | ✅ | AI Assistant | 2026-03-22 |
| 高 | 修复文章页 description 未使用文章摘要的问题，并确认《蚂蚁 AI Coding 笔试复盘》描述信息渲染位置正确 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 清理仓库根目录临时图片资源，并将新上传的《蚂蚁 AI Coding 笔试复盘》封面图接入文章资源目录后同步远端 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 发布新文章《蚂蚁 AI Coding 笔试复盘》，补齐所需 topic 与封面资源并推送远端 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 补充作者页社交媒体区：接入小红书、Telegram、GitHub、知乎展示，使用 Substats 动态更新可支持的平台统计，并加入作者头像与 Google Scholar 外链 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 重组 `/author` 作者页信息结构：围绕“研究者 + 工程实践者”叙事补充简介、研究方向、项目实践、当前关注、博客定位与联系方式，并保持现有设计语言一致 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 调整文章页桌面端左移排布、修复左侧重构引起的移动端目录缺失及相关 E2E 测试 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 调整章节分节与阅读布局：放大并彩色化 `SECTION` 标签、缩短标签与分割线距离；目录移至右侧且保持注释仍在正文右侧 | ✅ | AI Assistant | 2026-03-21 |
| 中 | 精修文章页章节标题：让一级章节 `SECTION` 标签与横线同排并增强可见性，同时校正二级标题编号与文字的字号和基线对齐 | ✅ | AI Assistant | 2026-03-21 |
| 中 | 微调文章页封面图垂直位置：让封面图在标题带中适度下移，视觉中心更接近上边界与下方文章信息之间的中上区间 | ✅ | AI Assistant | 2026-03-21 |
| 中 | 继续精修文章页封面图：在完整显示前提下再缩小约 15%，并增强阴影层次以形成更真实的悬浮感 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 修复文章页封面图只显示半截的问题：撤销标题卡封面图的高度裁切，让封面按原始比例完整显示 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 精修文章页标题区与边注列：移除封面图外壳、让辅助统计贴近正文右侧，并将 scholar rail 注释正文宽度提升约 20%，消除标题区与边注区的无效留白 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 精修文章页标题区视觉：缩小封面图并增强悬浮感，同时重排标题下方元信息/摘要/统计/主题标签的节奏与对齐 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 校准文章页正文容器横向位置：仅右移内容区，不移动左侧目录；修复阅读三栏在宽屏下贴左排布导致的正文过靠左问题 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 修复 27 寸全屏下文章页标题区右侧巨大空白：重做标题区在超宽屏的跨列自适应策略，让封面与标题组按需借用注释列预留空间而不是只停留在正文主列 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 调整文章页右侧注释列：增加 scholar rail 与注释文本实际可用宽度，并把注释内容整体右移以减少正文与注释之间的闲置留白 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 精修文章页头部标题组：去掉标题卡的二次包裹边框与背景，避免“双层圈起”，并把辅助统计移入右侧空白区域，提升标题区利用率与匀称感 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 修复文章页“正文内容与注释过多留白 + 标题卡右侧残留注释预留空间”问题：压窄右侧 scholar rail、适度放宽正文段宽，并让标题卡只服务正文主列而不是继续跨到注释列 | ✅ | AI Assistant | 2026-03-21 |
| 高 | 深查 27 寸全屏下文章页两侧仍显过宽留白的问题：定位超宽屏自适应失效根因，并同步放宽标题卡与正文内部 max-width，确保阅读页在 2560 宽度下真正扩展而不失去阅读舒适度 | ✅ | AI Assistant | 2026-03-20 |
| 高 | 调整文章页阅读布局与左侧目录条：压缩两侧过大留白，并将 TOC 指示条改为更粗的“当前阅读区段定位条”而非累计进度条 | ✅ | AI Assistant | 2026-03-20 |
| 中 | 将文章页一级章节标题改成 `SECTION 02` 式横向分节：保留 H2/H3 逻辑与锚点不变，只重写 H2 的分节视觉并通过浏览器复核 | ✅ | AI Assistant | 2026-03-20 |
| 高 | 为文章页实现带阅读进度感知的学术风格左侧目录：复用 h2/h3 heading 数据，新增可复用 TocSidebar 组件与客户端脚本，并在不引入 Tailwind 基础设施的前提下完成文章页接入与浏览器复核 | ✅ | AI Assistant | 2026-03-20 |
| 中 | 为文章页标题卡和文章预览卡的元信息引入更直观的图标语言：用日历/时钟/作者/主题等图标替代部分冗余文字前缀，同时保持现有内容、布局与逻辑不变 | ✅ | AI Assistant | 2026-03-20 |
| 高 | 基于参考截图的排版骨架重构文章页标题卡片：保留现有封面、标题、摘要、日期、主题、阅读时长与设计 token，仅重组文章页标题区的卡片结构、层级与留白，并通过 worker-review-loop 完成实现和独立复核 | ✅ | AI Assistant | 2026-03-19 |
| 中 | 通过浏览器实证复核文章预览卡片改造是否真正生效，并确认首页与 topic 页面已渲染出新的大卡片排版骨架 | ✅ | AI Assistant | 2026-03-19 |
| 高 | 基于参考截图的排版骨架重构文章预览卡片：保留现有图片/文案/色彩 token，只重排结构层级、补上阅读时长与安静统计并增强大卡片编辑感，并完成 review follow-up（共享阅读时长工具 + taxonomy 页大卡片栈回归） | ✅ | AI Assistant | 2026-03-19 |
| 高 | 补齐 Waline 服务端独立部署单元、Supabase(PostgreSQL) 初始化说明与前端配置文档，保持博客仓库仅承载 client 接入 | ✅ | AI Assistant | 2026-03-18 |
| 高 | 深查“其他页面仍然刺眼发白”的来源，并把全站大面积 surface token 一并压到接近 `rgb(252, 252, 253)`，避免只改 `body` 但卡片/面板仍近纯白 | ✅ | AI Assistant | 2026-03-18 |
| 中 | 将全站页面背景统一为 `rgb(252, 252, 253)`，同时移除文章页单独背景渐变覆盖，避免出现页面底色不一致 | ✅ | AI Assistant | 2026-03-18 |
| 高 | 再次精修文章页章节编号样式：改用更优雅的 serif 数字风格，继续放大字号并优化基线与间距 | ✅ | AI Assistant | 2026-03-18 |
| 高 | 精修文章页章节编号样式：提升编号字体质感和字号，拉开编号/竖线/标题的间距，消除视觉重叠 | ✅ | AI Assistant | 2026-03-18 |
| 高 | 为文章页章节标题设计橙色数字编号：在不改正文 DOM 和锚点逻辑的前提下，为 H2/H3 增加阅读型章节编号并保持现有排版节奏 | ✅ | AI Assistant | 2026-03-18 |
| 高 | 优化顶部栏 top/compact/hidden 切换时的缩放动画：保持三态逻辑不变，仅提升几何与玻璃质感过渡的流畅度与连续性 | ✅ | AI Assistant | 2026-03-18 |
| 高 | 修正文章页“正文与旁注被纸卡视觉切开”的问题：保持正文与右侧注释为一体阅读带，同时保留 TOC 工具列、header 三态与进度条逻辑不变 | ✅ | AI Assistant | 2026-03-18 |
| 高 | 将文章页重构为类纸阅读模式：仅在阅读主容器引入温和纸感、提升正文排版与标题组到正文的沉浸式过渡，同时保持 header 三态、TOC、边注与阅读进度逻辑不变 | ✅ | AI Assistant | 2026-03-18 |
| 高 | 通过浏览器逐项复核文章页重构是否满足阅读界面目标，并修正仍违背“正文优先”的移动端布局顺序 | ✅ | AI Assistant | 2026-03-16 |
| 高 | 重构文章页阅读界面：收紧背景与头图、重做标题组节奏、提升正文排版舒适度，并在不改逻辑的前提下完成 header/TOC 降噪 | ✅ | AI Assistant | 2026-03-16 |
| 高 | 继续定点修复文章页阅读进度条下滑不可见问题：重新定位真实实现错误，确保 progress bar 与 header hidden 解耦且在下滑阅读全过程持续可见 | ✅ | AI Assistant | 2026-03-16 |
| 高 | 定点修复文章页顶部栏与阅读进度条滚动行为：恢复文章页 top/compact/hidden 三态收回、避免轻微滚动闪烁，并确保 progress bar 与 header hidden 解耦且持续可见 | ✅ | AI Assistant | 2026-03-16 |
| 高 | 调整顶部栏滚动行为为三状态导航：top 全宽贴顶、compact 悬浮胶囊、hidden 下滚收起，并在上滑时从 hidden 恢复为 compact，同时保留现有 header 内容与功能逻辑 | ✅ | AI Assistant | 2026-03-16 |
| 高 | 基于 Astro Theme Pure 设计语言对现有 myblog 做中等幅度视觉升级：收紧 token、统一 header/card/article/toc/archive/Waline 视觉，同时保持时间轴、边注、双链与 Waline 逻辑不变 | ✅ | AI Assistant | 2026-03-15 |
| 高 | 按设计系统方法重建全站语义化主题：统一 five-color foundation、semantic tokens、阅读区/结构区/评论区层级与交互状态 | ✅ | AI Assistant | 2026-03-14 |
| 中 | 提升文章页阅读进度条可见性：增强顶部轨道与填充对比度，避免“存在但不可感知” | ✅ | AI Assistant | 2026-03-14 |
| 高 | 收紧配色语义与阅读界面：恢复 Midnight/Navy 主导的 header/footer，修正顶部栏展开/缩放状态、进度条独立固定和文章页左移去边框 | ✅ | AI Assistant | 2026-03-14 |
| 高 | 基于 Midnight Blue / Navy / Lace / Ivory / Moonlight 配色重构全站主题系统、首页/列表/阅读页，并修复文章页移动端响应式断裂 | ✅ | AI Assistant | 2026-03-14 |
| 高 | 修正阅读页进度条定位逻辑，并把顶部栏品牌/导航往中间收拢以改善协调性 | ✅ | AI Assistant | 2026-03-14 |
| 高 | 移除段落/站内评论逻辑并以 Waline 替换文章评论系统 | ✅ | AI Assistant | 2026-03-14 |
| 高 | 整体精修博客 UI/UX：轻量 header、搜索胶囊、统一主题容器、拓宽文章阅读区并恢复阅读进度条 | ✅ | AI Assistant | 2026-03-13 |
| 高 | 调整阅读页结构细节：header 常态贴顶、正文/注释去边框、放大目录、进度条回到最顶细线 | ✅ | AI Assistant | 2026-03-13 |
| 高 | 修正阅读页剩余观感问题：进度条跟随、左右留白、header 再缩小、TOC 缩进层级 | ✅ | AI Assistant | 2026-03-13 |
| 高 | 继续精修阅读页：让进度条与 header 解耦、放大 TOC、继续拓宽正文并压缩滚动态 header 宽度 | ✅ | AI Assistant | 2026-03-13 |
| 高 | 重做阅读页目录层级比例，并修复进度条被旧规则覆盖导致的消失/配色问题 | ✅ | AI Assistant | 2026-03-13 |
| 高 | 继续修正阅读页目录与进度条：放大 TOC、强化 H2/H3 层级差异，并确保 header 收缩时进度条持续可见 | ✅ | AI Assistant | 2026-03-13 |
| 中 | 继续压缩滚动态 header 垂直高度，并放宽文章标题下导语文本框 | ✅ | AI Assistant | 2026-03-13 |
| 中 | 按参考图像素级细化滚动态顶部条，并补强导航/搜索 UX 后用截图与 E2E 复核 | ✅ | AI Assistant | 2026-03-13 |
| 中 | 调整滚动态顶部条宽度与导航布局，并用截图验证缩放效果 | ✅ | AI Assistant | 2026-03-13 |
| 高 | 使用 `/Users/a-znk/Downloads/myblog-main` 同步本地仓库源码并更新 GitHub | ✅ | AI Assistant | 2026-03-12 |
| 高 | 修复同步后文章页丢失段落评论挂载导致的 E2E 回归 | ✅ | AI Assistant | 2026-03-12 |
| 中 | 制定 Figma 先行的 UI/UX 设计到代码落地工作流 | ✅ | AI Assistant | 2026-03-09 |
| 中 | 将现有博客全站 UI（desktop/mobile + light/dark）复现到 Figma 文件 | ✅ | AI Assistant | 2026-03-09 |
| 中 | 向现有 Figma 文件追加 `00 Foundations` / `01 Components` / `02~05` 结构页 | ✅ | AI Assistant | 2026-03-09 |
| 中 | 修复 agent/ 文档结构问题（timeline 格式、codex 重写、README 死链等） | ✅ | AI Assistant | 2026-03-03 |
| 高 | 新增作者档案配置和文章作者解析，文章页展示作者元数据 | ✅ | AI Assistant | 2026-02-22 |
| 高 | 新增 Header 即时搜索（posts/topics/concepts）与 `/search-index.json` | ✅ | AI Assistant | 2026-02-22 |
| 高 | 新增文章目录（H2/H3）：桌面端固定 + 移动端折叠，含当前章节高亮 | ✅ | AI Assistant | 2026-02-22 |
| 高 | 新增 `/author` 页面及顶部导航入口 | ✅ | AI Assistant | 2026-02-22 |
| 高 | 新增文章底部评论系统（独立 Supabase 表、Markdown 渲染、GitHub 登录入口） | ✅ | AI Assistant | 2026-02-22 |
| 中 | 分析现有代码与文档是否一致 | ✅ | AI Assistant | 2026-02-22 |
| 中 | 根据 README.md 和需求总结界面设计并更新 README 文档 | ✅ | AI Assistant | 2026-02-22 |
| 中 | 为归档页（/archives）添加海报横幅 | ✅ | AI Assistant | 2026-02-22 |
| 高 | 初始化 `agent/` 目录结构和标准文档 | ✅ | AI Assistant | 2026-02-21 |
| 高 | 将原 `AGENT_CONTEXT.md` 内容迁移至标准规范 (`Agents.md`) | ✅ | AI Assistant | 2026-02-21 |
| 中 | 在 Figma 内手工重命名现有页面、归组并抽取真实可复用组件实例 | ⏳ | AI Assistant | - |
| 中 | 为搜索 / TOC / author 页面补充 E2E 测试 | ✅ | AI Assistant | - |
| 低 | 添加管理员内容审核工作流（评论默认 pending + DB 策略） | ⏳ | AI Assistant | - |
| 低 | 添加服务端限流 / 反垃圾基础防护 | ⏳ | AI Assistant | - |
| 低 | Telegram 真实登录桥接（文章评论 GitHub/Telegram 入口） | 📋 Backlog | - | - |
| 低 | 添加 CI workflow（PR 时自动运行 `pnpm test` + `pnpm build`） | 📋 Backlog | - | - |
