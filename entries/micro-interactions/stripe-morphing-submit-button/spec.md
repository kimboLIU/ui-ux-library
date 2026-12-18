---
id: micro-interactions/stripe-morphing-submit-button
title: 状态变形提交按钮 (Morphing Submit Button)
source_product: Stripe
source_url: https://stripe.com/payments/checkout
category: micro-interactions
tags: [按钮动效, 状态变形, 加载反馈, 微交互]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
提交 → 加载转圈 → 成功对勾在同一按钮内平滑变形，定宽防抖动，把等待焦虑转化成确定感。

## 适用场景与边界
- **最适合**：支付确认、表单保存、关键配置发布等需要明确异步结果的按钮。
- **不适合 / 禁用场景**：纯页面跳转链接或瞬时本地切换（无需人为伪造加载过程）。

## 布局与视觉骨架
- **结构拆解**：定宽圆角主按钮内部用绝对定位层叠三态内容，通过 `transform + opacity` 220ms cubic-bezier 交叉切换。
- **层级节奏**：文字态、Spinner 态、完成态字号与居中基准严格对齐，按钮宽度锁定不发生跳变。
- **留白与边界**：高度 40px、最小宽度 160px，内部图标与文案间距 8px。

## 交互与边界状态（UX 护栏）
- **核心交互**：点击立即锁定防重复提交；失败时 180ms 水平轻抖（±4px）后恢复可点态；遵守 `prefers-reduced-motion`。
- **边界状态**：
  - Empty（空状态）：表单未填完整时保持禁用态（opacity 0.5），不触发变形。
  - Loading（加载态）：内联 16px 环形 Spinner + 「处理中…」，不弹出整页遮罩。
  - Error / Disabled：报错时瞬切回原态并触发按钮下方错误提示。

## 反模式警示（抄作业时绝不能犯的错）
1. 加载态把按钮宽度突然缩窄，导致旁边按钮跟着左右跳动
2. 成功态一闪而过 200ms 就消失，用户没看清到底保存没
3. 未防重复点击，连点三次发出三个重复请求
