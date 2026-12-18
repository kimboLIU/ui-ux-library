---
id: micro-interactions/linear-spotlight-border-card
title: 柔光追踪边框卡片 (Hover Spotlight Card)
source_product: Linear
source_url: https://linear.app/features
category: micro-interactions
tags: [柔光动效, 鼠标追踪, 暗色高级感, 卡片交互]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
用极克制的径向柔光随指针在 1px 边框与表面微弱流转，赋予暗色界面细腻的材质光感而不刺眼。

## 适用场景与边界
- **最适合**：产品特性网格、深色工作台快捷入口卡片、定价对比卡。
- **不适合 / 禁用场景**：高频密集读写的纯数据表格行（光效会干扰文字阅读）。

## 布局与视觉骨架
- **结构拆解**：深色低对比表面 + 伪元素径向渐变光斑（半径 220px，透明度 12%–18%），通过 CSS 变量 `--x`/`--y` 实时更新。
- **层级节奏**：卡片内文字保持高对比度白/浅灰，光斑始终在内容层下方，不遮挡文字清晰度。
- **留白与边界**：卡片内边距 20px，网格间距 14px，圆角 12px。

## 交互与边界状态（UX 护栏）
- **核心交互**：指针移入 200ms 渐显光斑并跟随坐标；移出平滑淡出；无指针时预览可做缓慢自动巡航。
- **边界状态**：
  - Empty（空状态）：不适用。
  - Loading（加载态）：静态骨架态不渲染光效，加载完成后再激活。
  - Error / Disabled：无。

## 反模式警示（抄作业时绝不能犯的错）
1. 把光斑做成高饱和彩虹霓虹灯，廉价感扑面而来
2. 每帧触发重排（改 top/left）导致低端机掉帧，应只更新 CSS 变量或 transform
3. 白底浅色模式下硬套白色光斑，完全看不出层次
