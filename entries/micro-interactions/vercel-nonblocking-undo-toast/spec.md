---
id: micro-interactions/vercel-nonblocking-undo-toast
title: 非阻塞可撤销轻提示 (Actionable Undo Toast)
source_product: Vercel Geist
source_url: https://vercel.com/geist/toast
category: micro-interactions
tags: [Toast, 撤销操作, 微交互, 非阻塞反馈]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
把“操作成功”升级为可逆安全网：右下角轻量浮现 4 秒，附带单步「撤销」按钮，免去繁琐二次确认框。

## 适用场景与边界
- **最适合**：归档条目、复制链接、移入回收站、快速切换状态等高频可逆动作。
- **不适合 / 禁用场景**：包含长段报错堆栈或必须用户阅读后才能继续的关键阻塞错误。

## 布局与视觉骨架
- **结构拆解**：固定右下角（距边 20px），单行横向排布：状态简述 + 可选「撤销」文字按钮，单次最多叠放 3 条。
- **层级节奏**：提示文案控制在 12 字以内，动词明确（如「已归档 1 条记录」）。
- **留白与边界**：内边距 10px 14px，元素间距 12px，圆角 8px，带克制入场位移动效（160ms ease-out）。

## 交互与边界状态（UX 护栏）
- **核心交互**：鼠标悬停时暂停自动消失计时；点击「撤销」立即回滚状态并收起提示；尊重 `prefers-reduced-motion`。
- **边界状态**：
  - Empty（空状态）：无提示时不占任何 DOM 视觉空间。
  - Loading（加载态）：异步操作可先显示「正在保存…」，完成后原地平滑更新为成功态，避免连弹两条。
  - Error / Disabled：失败态延长停留时间或需手动关闭，防止报错一闪而过用户看不清。

## 反模式警示（抄作业时绝不能犯的错）
1. 成功和失败提示一秒刷出七八条铺满半边屏幕
2. 把重要表单校验错误放进 3 秒自动消失的 Toast 里，用户来不及读
3. 悬停在 Toast 上想点撤销时它突然消失
