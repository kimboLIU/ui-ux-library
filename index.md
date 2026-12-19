# UI/UX 个人设计库 · 总索引 (`index.md`)

> 本文件同时服务于：
> 1. **人类快速浏览**：按 8 大前端分类查看已收录的高水准设计、实时动效预览与一句话亮点。
> 2. **AI 第一步检索与去重**：收录官每日去重、设计执行官开发前锁定基准。

## 统计概览
- **总条目数**：34
- **最近更新**：2026-12-19
- **每日目标**：10–20 条

---

## 分类目录


### 1. 动效组件 (`motion-components`)
| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |
|----|------|----------|----------|------------|------|------|
| `motion-components/framer-spring-floating-dock` | 弹性物理缩放悬浮 Dock 栏 (Framer Motion Spring Dock) | Motion (Framer Motion) | macOS 风格应用启动栏、AI 快捷工… | 基于纯净 CSS 变量与动态缓动实现的放大镜式弹性 Dock 悬停动效，光标靠近时图标按高斯分布平滑放大。 | [代码](entries/motion-components/framer-spring-floating-dock/snippet.html) | [链接](https://motion.dev/examples/macos-dock) |
| `motion-components/apple-floating-glass-dock` | 毛玻璃浮动胶囊导航栏 (Floating Glass Capsule Bar) | Figma Community · Apple Design Resources | 创意工具栏、画布底部操作条、移动端/iP… | 高透 `backdrop-filter` 叠加 1px 顶部高光描边 + 弹性选中胶囊，让导航栏轻盈悬浮于画布之上而不遮断空间感。 | [代码](entries/motion-components/apple-floating-glass-dock/snippet.html) | [链接](https://www.figma.com/@apple) |
| `motion-components/radix-grid-smooth-accordion` | 纯 CSS 平滑高度手风琴 (Grid 0fr→1fr Accordion) | Radix UI / Modern CSS | FAQ 列表、高级筛选折叠组、侧边属性检… | 用 `grid-template-rows: 0fr → 1fr` 实现任意动态高度的丝滑展开收起，彻底告别写死 `max-height: 999px` 的节奏失真。 | [代码](entries/motion-components/radix-grid-smooth-accordion/snippet.html) | [链接](https://www.radix-ui.com/primitives/docs/components/accordion) |
| `motion-components/motion-magnetic-pill-nav` | 弹性滑块导航胶囊 (Spring Sliding Pill Nav) | Motion / Vercel | 顶部主导航栏、筛选 Tab 栏、设置页分… | 单个共享背景胶囊在激活或悬停项之间平滑滑行并自适应宽度，把生硬的 Tab 闪烁变成连续的物理移动。 | [代码](entries/motion-components/motion-magnetic-pill-nav/snippet.html) | [链接](https://motion.dev/docs/react-layout-animations) |
| `motion-components/numberflow-rolling-counter` | 数字滚轮过渡组件 (Rolling Number Counter) | NumberFlow / Stripe | 实时营收看板、价格月付/年付切换、在线人… | 数值变动时按位独立纵滑过渡，配合 tabular-nums 与上下渐隐遮罩，让仪表盘实时数字变化顺滑如机械表盘。 | [代码](entries/motion-components/numberflow-rolling-counter/snippet.html) | [链接](https://number-flow.barvian.me) |
### 2. 微交互 (`micro-interactions`)
| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |
|----|------|----------|----------|------------|------|------|
| `micro-interactions/vercel-command-copy-button` | Vercel 一键复制带勾选形变按钮 (Vercel Animated Copy Button) | Vercel | 代码块一键复制、API Key 获取、分… | 点击后文本从 'Copy' 平滑淡出并形变为带绿色勾选图标的 'Copied!'，全过程无抖动且在 2 秒后自动回弹复位。 | [代码](entries/micro-interactions/vercel-command-copy-button/snippet.html) | [链接](https://vercel.com/docs) |
| `micro-interactions/vercel-shimmer-skeleton-reveal` | 零跳动骨架屏平滑显现 (Zero-CLS Skeleton Reveal) | Vercel Geist | 列表页、仪表盘卡片、详情页首屏异步数据加… | 骨架占位尺寸与真实内容 1:1 严格对齐，柔和斜向微光扫过并在数据就绪时 220ms 交叉淡入，彻底消除页面跳动。 | [代码](entries/micro-interactions/vercel-shimmer-skeleton-reveal/snippet.html) | [链接](https://vercel.com/geist/skeleton) |
| `micro-interactions/vaul-spring-drawer-sheet` | 弹性底部抽屉与阻尼过渡 (Spring Drawer Sheet) | Vaul / Emil Kowalski | 移动端操作面板、快速编辑表单、详情抽屉、… | 抽屉从底部以弹性减速曲线滑出时，背景画布同步轻微缩小并圆角化，营造清晰的空间层级与物理手感。 | [代码](entries/micro-interactions/vaul-spring-drawer-sheet/snippet.html) | [链接](https://vaul.emilkowal.ski) |
| `micro-interactions/linear-spotlight-border-card` | 柔光追踪边框卡片 (Hover Spotlight Card) | Linear | 产品特性网格、深色工作台快捷入口卡片、定… | 用极克制的径向柔光随指针在 1px 边框与表面微弱流转，赋予暗色界面细腻的材质光感而不刺眼。 | [代码](entries/micro-interactions/linear-spotlight-border-card/snippet.html) | [链接](https://linear.app/features) |
| `micro-interactions/stripe-morphing-submit-button` | 状态变形提交按钮 (Morphing Submit Button) | Stripe | 支付确认、表单保存、关键配置发布等需要明… | 提交 → 加载转圈 → 成功对勾在同一按钮内平滑变形，定宽防抖动，把等待焦虑转化成确定感。 | [代码](entries/micro-interactions/stripe-morphing-submit-button/snippet.html) | [链接](https://stripe.com/payments/checkout) |
| `micro-interactions/vercel-nonblocking-undo-toast` | 非阻塞可撤销轻提示 (Actionable Undo Toast) | Vercel Geist | 归档条目、复制链接、移入回收站、快速切换… | 把“操作成功”升级为可逆安全网：右下角轻量浮现 4 秒，附带单步「撤销」按钮，免去繁琐二次确认框。 | [代码](entries/micro-interactions/vercel-nonblocking-undo-toast/snippet.html) | [链接](https://vercel.com/geist/toast) |
| `micro-interactions/linear-segmented-control` | 滑动胶囊分段切换 (Sliding Segmented Control) | Linear | 列表/看板切换、日/周/月维度切换、浅色… | 2–4 个互斥视图/模式用紧凑分段胶囊即时切换，选中滑块 150ms 平滑过渡，比下拉框少一次点击且所有选项一目了然。 | [代码](entries/micro-interactions/linear-segmented-control/snippet.html) | [链接](https://linear.app/method) |
### 3. 导航 (`navigation`)
| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |
|----|------|----------|----------|------------|------|------|
| `navigation/stripe-breadcrumb-navigation` | Stripe 深度面包屑与文档路径切换 (Stripe Docs Breadcrumb Navigation) | Stripe | 多层级开发者文档、SaaS 设置向导与复… | 采用内联极简带状路径切换，支持点击最后一个节点展开上下文子分类浮窗，大幅提升深层文档的穿梭效率。 | [代码](entries/navigation/stripe-breadcrumb-navigation/snippet.html) | [链接](https://stripe.com/docs) |
| `navigation/supabase-project-switcher-dropdown` | Supabase 项目切换与组织导航 (Supabase Project Switcher Dropdown) | Supabase | 多租户、多项目或多工作区切换的 B 端控… | 通过清晰的组织-项目层级结构、搜索即时过滤与轻量键盘快捷键（⌘K），解决了多组织多项目切换的高效痛点。 | [代码](entries/navigation/supabase-project-switcher-dropdown/snippet.html) | [链接](https://supabase.com/dashboard) |
| `navigation/linear-command-menu` | 全局命令面板 (Command Menu) | Linear | 高频操作的 SaaS 工作台、研发/运营… | 用 ⌘K 单入口聚合搜索与高频动作，按当前上下文动态分组，全程免鼠标完成跳转与执行。 | [代码](entries/navigation/linear-command-menu/snippet.html) | [链接](https://linear.app/docs) |
| `navigation/supabase-collapsible-sidebar` | 双层可折叠侧边栏 (Collapsible Studio Sidebar) | Supabase Studio | 包含多业务模块（如数据库/鉴权/日志/设… | 外层 52px 图标轨 + 内层 210px 上下文子菜单，既保住主画布宽度又让复杂模块层级一目了然。 | [代码](entries/navigation/supabase-collapsible-sidebar/snippet.html) | [链接](https://supabase.com/design-system) |
### 4. 布局 (`layout`)
| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |
|----|------|----------|----------|------------|------|------|
| `layout/stripe-split-settings-layout` | Stripe 设置页双栏主从布局 (Stripe Split Settings Layout) | Stripe Dashboard | 复杂账号设置、系统偏好配置、多标签表单页… | 左侧长列表导航与右侧滚动表单区域联动，确保超长配置项下的绝对结构清晰度。 | [代码](entries/layout/stripe-split-settings-layout/snippet.html) | [链接](https://dashboard.stripe.com/settings) |
| `layout/vercel-dashboard-grid-sidebar` | Vercel 响应式仪表盘与工作台侧边栏布局 (Vercel Dashboard Grid Sidebar) | Vercel | SaaS 控制台、开发者工具、复杂多租户… | 采用双轨制折叠侧边栏与高密度主内容区流体网格，兼顾宏观导航与微观数据监控。 | [代码](entries/layout/vercel-dashboard-grid-sidebar/snippet.html) | [链接](https://vercel.com/dashboard) |
| `layout/polaris-admin-settings-layout` | 后台分区设置与浮动保存条 (Admin Settings & Save Bar) | Figma Community · Shopify Polaris | 商家后台、SaaS 系统设置、权限与账单… | 左侧 1/3 放业务说明、右侧 2/3 放表单卡片；一旦发生修改顶部立刻滑出全局「未保存变更」操作条，彻底避免忘记点保存。 | [代码](entries/layout/polaris-admin-settings-layout/snippet.html) | [链接](https://www.figma.com/@shopify) |
| `layout/apple-hig-split-view` | 自适应主从分栏布局 (Navigation Split View) | Apple HIG | 邮件/工单列表、系统设置页、文档管理、主… | 桌面端左侧列表 + 右侧详情即时联动，窄屏自动退化为单栏栈导航，信息密度与专注度兼得。 | [代码](entries/layout/apple-hig-split-view/snippet.html) | [链接](https://developer.apple.com/design/human-interface-guidelines/split-views) |
| `layout/vercel-page-header-tabs` | 控制台页头与二级标签栏 (Console Header & Tabs) | Vercel | 项目详情页、多维度管理控制台（概览/部署… | 面包屑 + 主操作按钮居顶、二级标签紧贴底部分隔线，且每个标签状态同步到 URL，刷新与分享不丢上下文。 | [代码](entries/layout/vercel-page-header-tabs/snippet.html) | [链接](https://vercel.com/geist/introduction) |
### 5. 数据展示 (`data-display`)
| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |
|----|------|----------|----------|------------|------|------|
| `data-display/supabase-metric-status-badge` | Supabase 运行状态与指标监控胶囊 (Supabase Project Health Badge) | Supabase | 云服务控制台、API 健康监控面板、De… | 采用微型呼吸灯脉冲圆点配合渐变边框，实时直观展示服务健康状态，兼具高信息密度与精致感。 | [代码](entries/data-display/supabase-metric-status-badge/snippet.html) | [链接](https://supabase.com/dashboard) |
| `data-display/linear-issue-timeline-activity` | Linear 动态工单时间线足迹 (Linear Issue Timeline Activity) | Linear | 项目管理、工单系统、审计日志或版本历史记… | 通过极简的纵向垂直时间轴串联状态变更、评论与关联提交，保持高密度的同时具备极佳的可读性。 | [代码](entries/data-display/linear-issue-timeline-activity/snippet.html) | [链接](https://linear.app) |
| `data-display/stripe-filter-chip-table` | 筛选胶囊数据表 (Filter Chip Data Table) | Stripe Dashboard | 交易流水、订单管理、设备台账、日志检索等… | 用轻量「+ 属性」筛选胶囊取代臃肿多行表单，数值列强制 tabular-nums 右对齐，高密度信息依然一眼可扫。 | [代码](entries/data-display/stripe-filter-chip-table/snippet.html) | [链接](https://docs.stripe.com/stripe-apps/patterns) |
| `data-display/shadcn-kpi-metric-strip` | 克制型核心指标卡 (Restrained KPI Metric Strip) | shadcn/ui | 运营总览、监控看板顶部的 3–4 项核心… | 单卡只放「指标名 + 核心大数字 + 环比变化」3 个元素，去图标噪音、去彩色渐变底，让数字本身成为视觉主角。 | [代码](entries/data-display/shadcn-kpi-metric-strip/snippet.html) | [链接](https://ui.shadcn.com/docs/components/data-table) |
### 6. 表单与输入 (`forms-inputs`)
| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |
|----|------|----------|----------|------------|------|------|
| `forms-inputs/untitled-ui-file-upload-dropzone` | 拖拽上传与进度队列 (File Upload Dropzone) | Figma Community · Untitled UI | 附件上传、批量导入表格/图片、资产库与工… | 把拖拽区、格式/大小限制说明与逐项进度条收进同一视觉节奏，单文件状态（上传中/完成/报错重试）清晰互不干扰。 | [代码](entries/forms-inputs/untitled-ui-file-upload-dropzone/snippet.html) | [链接](https://www.figma.com/@untitledui) |
| `forms-inputs/shadcn-searchable-combobox` | 可搜索组合选择器 (Searchable Combobox) | shadcn/ui | 国家/城市、负责人、项目切换、标签归类等… | 把长下拉菜单升级为「输入即过滤 + 勾选态清晰 + 键盘闭环」的组合框，彻底解决 20 项以上选项难找的痛点。 | [代码](entries/forms-inputs/shadcn-searchable-combobox/snippet.html) | [链接](https://ui.shadcn.com/docs/components/combobox) |
| `forms-inputs/raycast-hotkey-recorder` | 快捷键录制输入框 (Hotkey Recorder Input) | Raycast | 效率工具、编辑器、工作台设置页的自定义快… | 点击进入录制态直接监听组合键，以清晰键帽渲染修饰键，并即时提示冲突，消除手打字符串的配置出错。 | [代码](entries/forms-inputs/raycast-hotkey-recorder/snippet.html) | [链接](https://manual.raycast.com/command-aliases-and-hotkeys) |
### 7. 反馈与状态 (`feedback-states`)
| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |
|----|------|----------|----------|------------|------|------|
| `feedback-states/vercel-destructive-action-modal` | Vercel 危险操作确认弹窗 (Vercel Destructive Action Modal) | Vercel | 删除项目、注销账号、清空核心数据库等不可… | 通过要求用户完整手动键入目标资源名称来防止误操作，结合警示红视觉层级与键盘 Escape 键安全退出。 | [代码](entries/feedback-states/vercel-destructive-action-modal/snippet.html) | [链接](https://vercel.com) |
| `feedback-states/vercel-actionable-empty-state` | 可执行空状态面板 (Actionable Empty State) | Vercel Geist | 首次进入的工作区、空项目列表、尚无记录的… | 用「1 句现状说明 + 1 个核心行动按钮 + 1 个辅助文档链接」替代冰冷的“暂无数据”，把死胡同变成起点。 | [代码](entries/feedback-states/vercel-actionable-empty-state/snippet.html) | [链接](https://vercel.com/geist/empty-state) |
| `feedback-states/shadcn-destructive-confirm-dialog` | 破坏性操作确认弹窗 (Destructive Confirm Dialog) | shadcn/ui | 删除数据、撤销密钥、覆盖生产配置等不可逆… | 把“取消”设为默认焦点、危险按钮明确写动词（如“永久删除项目”而非模糊的“确定”），兼顾防误触与键盘无障碍。 | [代码](entries/feedback-states/shadcn-destructive-confirm-dialog/snippet.html) | [链接](https://ui.shadcn.com/docs/components/dialog) |
### 8. 配色与排版 (`design-systems`)
| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |
|----|------|----------|----------|------------|------|------|
| `design-systems/linear-dark-surface-elevation` | Linear 暗色多层表面阶梯高光体系 (Linear Dark Surface Elevation System) | Linear | 追求极致现代感、科技感与沉浸式体验的 S… | 彻底抛弃粗重阴影在暗黑模式下的失效问题，转而依靠极其克制的背景色阶递进（Surface -> Elevated -> Overlay）与 1px 微妙边框营造通透悬浮感。 | [代码](entries/design-systems/linear-dark-surface-elevation/snippet.html) | [链接](https://linear.app) |
| `design-systems/material3-tonal-color-roles` | 动态色阶角色系统 (M3 Tonal Color Roles) | Figma Community · Material 3 | 支持多品牌换肤、主题自定义或跨端统一的设… | 不直接写死 hex，而是用 `Primary / Container / On-Container / Surface-1..3` 语义角色配对，换一个种子色全站自动保持 WCAG 对比度。 | [代码](entries/design-systems/material3-tonal-color-roles/snippet.html) | [链接](https://www.figma.com/@materialdesign) |
| `design-systems/linear-dark-elevation-system` | 暗色分层表面与字阶系统 (Dark Surface & Type System) | Linear | 开发者工具、AI 工作台、工控/监控大屏… | 用 4 级低饱和灰阶表面 + 8%–16% 细边框构建深邃空间感，彻底告别纯黑配纯白的刺眼对比和廉价发光阴影。 | [代码](entries/design-systems/linear-dark-elevation-system/snippet.html) | [链接](https://linear.app/brand) |

---

## 已收录 URL 去重清单
- https://dashboard.stripe.com/settings (`layout/stripe-split-settings-layout`)
- https://vercel.com/dashboard (`layout/vercel-dashboard-grid-sidebar`)
- https://supabase.com/dashboard (`data-display/supabase-metric-status-badge`)
- https://vercel.com/docs (`micro-interactions/vercel-command-copy-button`)
- https://motion.dev/examples/macos-dock (`motion-components/framer-spring-floating-dock`)
- https://stripe.com/docs (`navigation/stripe-breadcrumb-navigation`)
- https://linear.app (`design-systems/linear-dark-surface-elevation`)
- https://vercel.com (`feedback-states/vercel-destructive-action-modal`)
- https://linear.app (`data-display/linear-issue-timeline-activity`)
- https://supabase.com/dashboard (`navigation/supabase-project-switcher-dropdown`)
- https://www.figma.com/@apple (`motion-components/apple-floating-glass-dock`)
- https://www.figma.com/@materialdesign (`design-systems/material3-tonal-color-roles`)
- https://www.figma.com/@shopify (`layout/polaris-admin-settings-layout`)
- https://www.figma.com/@untitledui (`forms-inputs/untitled-ui-file-upload-dropzone`)
- https://linear.app/brand (`design-systems/linear-dark-elevation-system`)
- https://www.radix-ui.com/primitives/docs/components/accordion (`motion-components/radix-grid-smooth-accordion`)
- https://motion.dev/docs/react-layout-animations (`motion-components/motion-magnetic-pill-nav`)
- https://number-flow.barvian.me (`motion-components/numberflow-rolling-counter`)
- https://vercel.com/geist/skeleton (`micro-interactions/vercel-shimmer-skeleton-reveal`)
- https://vaul.emilkowal.ski (`micro-interactions/vaul-spring-drawer-sheet`)
- https://linear.app/features (`micro-interactions/linear-spotlight-border-card`)
- https://stripe.com/payments/checkout (`micro-interactions/stripe-morphing-submit-button`)
- https://linear.app/docs (`navigation/linear-command-menu`)
- https://supabase.com/design-system (`navigation/supabase-collapsible-sidebar`)
- https://developer.apple.com/design/human-interface-guidelines/split-views (`layout/apple-hig-split-view`)
- https://vercel.com/geist/introduction (`layout/vercel-page-header-tabs`)
- https://docs.stripe.com/stripe-apps/patterns (`data-display/stripe-filter-chip-table`)
- https://ui.shadcn.com/docs/components/data-table (`data-display/shadcn-kpi-metric-strip`)
- https://ui.shadcn.com/docs/components/combobox (`forms-inputs/shadcn-searchable-combobox`)
- https://manual.raycast.com/command-aliases-and-hotkeys (`forms-inputs/raycast-hotkey-recorder`)
- https://vercel.com/geist/empty-state (`feedback-states/vercel-actionable-empty-state`)
- https://ui.shadcn.com/docs/components/dialog (`feedback-states/shadcn-destructive-confirm-dialog`)
- https://vercel.com/geist/toast (`micro-interactions/vercel-nonblocking-undo-toast`)
- https://linear.app/method (`micro-interactions/linear-segmented-control`)
