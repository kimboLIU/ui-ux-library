---
id: motion-components/motion-magnetic-pill-nav
title: 弹性滑块导航胶囊 (Spring Sliding Pill Nav)
source_product: Motion / Vercel
source_url: https://motion.dev/docs/react-layout-animations
category: motion-components
tags: [导航动效, 布局过渡, 滑块胶囊, 前端组件]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
单个共享背景胶囊在激活或悬停项之间平滑滑行并自适应宽度，把生硬的 Tab 闪烁变成连续的物理移动。

## 适用场景与边界
- **最适合**：顶部主导航栏、筛选 Tab 栏、设置页分区切换。
- **不适合 / 禁用场景**：换行排布的多行标签云（跨行飞跃轨迹会显得杂乱）。

## 布局与视觉骨架
- **结构拆解**：相对定位横向导航条 + 绝对定位共享滑块层（`transform: translateX + width`），通过 `offsetLeft/offsetWidth` 动态对齐。
- **层级节奏**：文字层 `z-index: 1` 保证清晰锐利，滑块层用柔和低对比表面色托底。
- **留白与边界**：导航项间距 4px，单按钮高度 32px、横向内边距 12px。

## 交互与边界状态（UX 护栏）
- **核心交互**：点击锁定目标位置，260ms `cubic-bezier(0.22, 1, 0.36, 1)` 滑行；窗口 resize 时无动画重算位置。
- **边界状态**：
  - Empty（空状态）：默认高亮第一项。
  - Loading（加载态）：滑块先行响应（乐观 UI），内容区异步切换。
  - Error / Disabled：无。

## 反模式警示（抄作业时绝不能犯的错）
1. 每个按钮各写一个独立背景淡入淡出，缺少空间连续感
2. 字体加载完成前计算宽度且不监听 resize，导致滑块错位
3. 在多行换行菜单上强行做跨行飞行滑块
