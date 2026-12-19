---
id: micro-interactions/vercel-command-copy-button
title: Vercel 一键复制带勾选形变按钮 (Vercel Animated Copy Button)
source_product: Vercel
source_url: https://vercel.com/docs
category: micro-interactions
tags: [微交互, 复制按钮, 状态变形, Vercel]
collected_at: 2026-12-19
screenshot_status: pending
---

## 一句话亮点
点击后文本从 'Copy' 平滑淡出并形变为带绿色勾选图标的 'Copied!'，全过程无抖动且在 2 秒后自动回弹复位。

## 适用场景与边界
- **最适合**：代码块一键复制、API Key 获取、分享链接复制
- **不适合 / 禁用场景**：需要连续多次高频触发且无需反馈的批量操作按钮

## 布局与视觉骨架
- **结构拆解**：采用内联 flex 布局包裹图标与短文本，固定最小宽度防止文本切换时容器跳动
- **层级节奏**：常规状态为低调的次要深色按钮，触发后背景转为低饱和度成功色（如翠绿底粉）
- **留白与边界**：内边距上下 6px，左右 12px，内部图标与文字间距 6px

## 交互与边界状态（UX 护栏）
- **核心交互**：点击触发 scale 微弹与颜色过渡，采用 cubic-bezier(0.16, 1, 0.3, 1) 贝塞尔曲线
- **边界状态**：
  - Empty（空状态）：不适用
  - Loading（加载态）：复制异步请求中时展示 16px 旋转圆环 Spinner
  - Error / Disabled：复制失败时按钮轻微左右晃动并闪烁红边

## 反模式警示（抄作业时绝不能犯的错）
1. 点击后没有任何状态变化仅靠页面顶部 Toast 提示
2. 切换文字时未固定容器宽度导致整个卡片布局发生横向位移
