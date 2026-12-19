---
id: layout/stripe-split-settings-layout
title: Stripe 设置页双栏主从布局 (Stripe Split Settings Layout)
source_product: Stripe Dashboard
source_url: https://dashboard.stripe.com/settings
category: layout
tags: [Layout, Settings, Split-View, Form-Page]
collected_at: 2026-12-19
screenshot_status: pending
---

## 一句话亮点
左侧长列表导航与右侧滚动表单区域联动，确保超长配置项下的绝对结构清晰度。

## 适用场景与边界
- **最适合**：复杂账号设置、系统偏好配置、多标签表单页
- **不适合 / 禁用场景**：单屏即达的极简登录或注册向导

## 布局与视觉骨架
- **结构拆解**：左侧锚点导航（220px），右侧为主表单流（最大宽 720px），间距 48px。
- **层级节奏**：区块小标题使用 16px 半粗体，表单标签 13px 常规字重配合 12px 细说明文本。
- **留白与边界**：超大外边距与区块分隔线克制运用，通过强留白划分不同配置板块。

## 交互与边界状态（UX 护栏）
- **核心交互**：滚动时左侧导航高亮实时跟随 IntersectionObserver 视口变化。
- **边界状态**：
  - Empty（空状态）：无配置项时显示友好引导文案与添加按钮。
  - Loading（加载态）：整体骨架加载，输入框采用内嵌闪烁占位。
  - Error / Disabled：字段级错误直接标红并附带具体纠错提示，禁止堆砌弹窗。

## 反模式警示（抄作业时绝不能犯的错）
1. 所有设置项堆在同一个无滚动边界的超长单页里
2. 使用多层无意义的折叠卡片导致层级崩溃
