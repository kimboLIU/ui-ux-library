---
id: layout/vercel-page-header-tabs
title: 控制台页头与二级标签栏 (Console Header & Tabs)
source_product: Vercel
source_url: https://vercel.com/geist/introduction
category: layout
tags: [页头布局, 标签导航, 深链状态, 工作台]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
面包屑 + 主操作按钮居顶、二级标签紧贴底部分隔线，且每个标签状态同步到 URL，刷新与分享不丢上下文。

## 适用场景与边界
- **最适合**：项目详情页、多维度管理控制台（概览/部署/日志/环境变量/设置）。
- **不适合 / 禁用场景**：步骤严格线性的向导流程（应使用 Stepper 而非自由切换的 Tabs）。

## 布局与视觉骨架
- **结构拆解**：全宽顶部边界容器：上行放项目标识与 1 个主 CTA；下行放水平单行 Tabs，激活态用 2px 底部黑/白实线对齐边框。
- **层级节奏**：标题 22px 粗体左对齐；辅助状态徽章紧随标题；次要操作收入更多菜单，右侧最多保留 1 主 1 次按钮。
- **留白与边界**：页头与下方主内容区留白 24px；主内容采用定宽居中（1200px），防止超宽屏视线过度拉伸。

## 交互与边界状态（UX 护栏）
- **核心交互**：切换 Tab 同步更新 URL 查询参数；支持左右方向键切换（ARIA tablist 规范）。
- **边界状态**：
  - Empty（空状态）：某 Tab 下无数据时在内容区给出与该 Tab 强相关的创建入口。
  - Loading（加载态）：Tab 栏保持常驻不动，仅下方内容区域切换骨架。
  - Error / Disabled：单 Tab 报错不影响切换至其他正常 Tab。

## 反模式警示（抄作业时绝不能犯的错）
1. 在页头堆砌 4–5 个同等权重的彩色按钮，主次不分
2. Tab 数量超过 8 个导致换行成两排
3. 把 Tab 状态只存内存不写 URL，刷新页面直接跳回第一个 Tab
