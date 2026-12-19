---
id: data-display/supabase-metric-status-badge
title: Supabase 运行状态与指标监控胶囊 (Supabase Project Health Badge)
source_product: Supabase
source_url: https://supabase.com/dashboard
category: data-display
tags: [数据展示, 状态徽章, 监控看板, Supabase]
collected_at: 2026-12-19
screenshot_status: pending
---

## 一句话亮点
采用微型呼吸灯脉冲圆点配合渐变边框，实时直观展示服务健康状态，兼具高信息密度与精致感。

## 适用场景与边界
- **最适合**：云服务控制台、API 健康监控面板、DevOps 状态页
- **不适合 / 禁用场景**：纯静态文档或无状态标记的常规文本列表

## 布局与视觉骨架
- **结构拆解**：扁平胶囊结构，内部包含左侧 6px 呼吸圆点、中间状态文案及右侧辅助数值
- **层级节奏**：圆点通过高亮色（绿色/黄色/红色）进行视觉定锚，文案使用中性次要色
- **留白与边界**：内边距上下 4px，左右 10px，圆点与文案间距 6px

## 交互与边界状态（UX 护栏）
- **核心交互**：悬停时胶囊背景色由极浅暗色微微发亮，支持点击跳转至详情日志页
- **边界状态**：
  - Empty（空状态）：无数据时显示灰色离线状态胶囊
  - Loading（加载态）：检测中时圆点呈现快速闪烁的脉冲动画
  - Error / Disabled：异常时圆点变为红色并伴随轻微警示外发光

## 反模式警示（抄作业时绝不能犯的错）
1. 仅使用纯文字说明而无任何视觉颜色区分
2. 呼吸灯动画频率过快导致用户产生焦虑感
