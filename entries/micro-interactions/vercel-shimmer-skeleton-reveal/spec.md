---
id: micro-interactions/vercel-shimmer-skeleton-reveal
title: 零跳动骨架屏平滑显现 (Zero-CLS Skeleton Reveal)
source_product: Vercel Geist
source_url: https://vercel.com/geist/skeleton
category: micro-interactions
tags: [骨架屏, 加载动效, 零跳动, 平滑过渡]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
骨架占位尺寸与真实内容 1:1 严格对齐，柔和斜向微光扫过并在数据就绪时 220ms 交叉淡入，彻底消除页面跳动。

## 适用场景与边界
- **最适合**：列表页、仪表盘卡片、详情页首屏异步数据加载。
- **不适合 / 禁用场景**：耗时小于 150ms 的极快本地渲染（闪烁一下骨架屏反而显得卡顿）。

## 布局与视觉骨架
- **结构拆解**：骨架容器与真实内容共享完全一致的网格和行高，微光采用低对比度线性渐变平缓平移（1.6s ease-in-out）。
- **层级节奏**：标题条宽 55%、副标题宽 80%、短标签宽 30%，一眼传达即将出现的内容结构。
- **留白与边界**：骨架块圆角 6px，行间距与真实文本行高保持一致。

## 交互与边界状态（UX 护栏）
- **核心交互**：支持 `prefers-reduced-motion` 自动降级为静态灰块；加载完成后真实内容以 220ms 淡入无位移跳动。
- **边界状态**：
  - Empty（空状态）：加载完成后若为空，再平滑切换为空状态。
  - Loading（加载态）：本身即标准加载态；超过 8 秒仍无响应时补充「加载较慢，请稍候」提示。
  - Error / Disabled：加载失败时替换骨架为错误态与重试按钮，防止无限闪光。

## 反模式警示（抄作业时绝不能犯的错）
1. 骨架高度 40px、真实内容高度 120px，加载完整个页面剧烈下跳（高 CLS）
2. 在每个小模块都放一个旋转大菊花 Spinner，满屏转圈令人焦虑
3. 微光对比度过强、速度过快，像警灯一样晃眼
