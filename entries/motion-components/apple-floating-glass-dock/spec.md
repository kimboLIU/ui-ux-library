---
id: motion-components/apple-floating-glass-dock
title: 毛玻璃浮动胶囊导航栏 (Floating Glass Capsule Bar)
source_product: Figma Community · Apple Design Resources
source_url: https://www.figma.com/@apple
category: motion-components
tags: [Figma Community, 毛玻璃材质, 弹性按压, 浮动导航]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
高透 `backdrop-filter` 叠加 1px 顶部高光描边 + 弹性选中胶囊，让导航栏轻盈悬浮于画布之上而不遮断空间感。

## 适用场景与边界
- **最适合**：创意工具栏、画布底部操作条、移动端/iPadOS 悬浮主导航。
- **不适合 / 禁用场景**：底层背景本身杂乱高对比文字密布且未做足够模糊压暗时（会导致图标看不清）。

## 布局与视觉骨架
- **结构拆解**：全圆角悬浮胶囊容器（`border-radius: 999px`）+ 4–5 个等距图标/文字项 + 共享滑动高亮底。
- **层级节奏**：激活项饱满不透明 + 主强调色，未激活项降低对比度，保持整体通透。
- **留白与边界**：容器内边距 5px，项间留白 4px，距离视口底边 16px。

## 交互与边界状态（UX 护栏）
- **核心交互**：点击带轻微回弹缩放（`scale(0.94) → 1`），共享指示胶囊 280ms 阻尼滑行至目标项。
- **边界状态**：
  - Empty（空状态）：始终保留至少 3 个核心入口。
  - Loading（加载态）：导航常驻，不随内容区重载闪烁。
  - Error / Disabled：无。

## 反模式警示（抄作业时绝不能犯的错）
1. 毛玻璃底下背景完全透明且模糊半径小于 8px，导致文字重影糊成一团
2. 在胶囊里硬塞 8 个以上按钮，失去精巧悬浮感
3. 缺少 1px 半透明高光描边，导致毛玻璃与暗色背景融成一坨
