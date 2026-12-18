---
id: motion-components/numberflow-rolling-counter
title: 数字滚轮过渡组件 (Rolling Number Counter)
source_product: NumberFlow / Stripe
source_url: https://number-flow.barvian.me
category: motion-components
tags: [数字动效, KPI, 滚轮过渡, 等宽数字]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
数值变动时按位独立纵滑过渡，配合 tabular-nums 与上下渐隐遮罩，让仪表盘实时数字变化顺滑如机械表盘。

## 适用场景与边界
- **最适合**：实时营收看板、价格月付/年付切换、在线人数/订单统计、倒计时。
- **不适合 / 禁用场景**：每秒刷新超过 10 次的高频传感器波形读数（高频动画反而让人看不清）。

## 布局与视觉骨架
- **结构拆解**：每位数字独立 `overflow: hidden` 滚筒槽 + 10 行数字栈（0–9），通过 `translateY` 与 `mask-image` 柔化边缘。
- **层级节奏**：主数值 34px 粗体 + `font-variant-numeric: tabular-nums`；货币符号与单位保持静止不动。
- **留白与边界**：数字紧密字距 `-0.03em`，与下方周期切换胶囊间距 14px。

## 交互与边界状态（UX 护栏）
- **核心交互**：切换月付/年付或增减数值时 360ms `cubic-bezier(0.22, 1, 0.36, 1)` 按位滚动；`prefers-reduced-motion` 下直接瞬切。
- **边界状态**：
  - Empty（空状态）：无数值时展示静态 `—`，不滚动。
  - Loading（加载态）：首屏未返回前展示等宽骨架条。
  - Error / Disabled：拉取失败保持上次有效值并弱化透明度，附带刷新提示。

## 反模式警示（抄作业时绝不能犯的错）
1. 未开 tabular-nums，导致数字 1 和 8 切换时整行左右抖动
2. 把千分位逗号和货币符号也跟着一起滚动，视觉杂乱
3. 动效时长超过 800ms，快速连续点击时严重滞后
