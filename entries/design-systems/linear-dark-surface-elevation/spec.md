---
id: design-systems/linear-dark-surface-elevation
title: Linear 暗色多层表面阶梯高光体系 (Linear Dark Surface Elevation System)
source_product: Linear
source_url: https://linear.app
category: design-systems
tags: [设计系统, 暗色模式, 色彩体系, 表面层级]
collected_at: 2026-12-19
screenshot_status: pending
---

## 一句话亮点
彻底抛弃粗重阴影在暗黑模式下的失效问题，转而依靠极其克制的背景色阶递进（Surface -> Elevated -> Overlay）与 1px 微妙边框营造通透悬浮感。

## 适用场景与边界
- **最适合**：追求极致现代感、科技感与沉浸式体验的 SaaS 产品的暗色模式底座构建。
- **不适合 / 禁用场景**：需要强烈拟物化物理阴影或传统白底高对比设计的强光环境应用。

## 布局与视觉骨架
- **结构拆解**：定义了标准的 4 级暗色背景变量：Canvas (#0f1117) -> Surface (#161922) -> Elevated (#1e2230) -> Overlay (#252a3a)。
- **层级节奏**：层级越往上，背景色明度呈几何级递增，同时边缘自带微弱内/外发光边框增强辨识度。
- **留白与边界**：不直接涉及间距，但为所有浮层卡片提供了解耦的容器标准。

## 交互与边界状态（UX 护栏）
- **核心交互**：支持在不同层级表面悬停时进行无缝的微明度叠加反馈（叠加 4% 白光）。
- **边界状态**：
  - Empty（空状态）：不适用。
  - Loading（加载态）：不适用。
  - Error / Disabled：不适用。

## 反模式警示（抄作业时绝不能犯的错）
1. 在暗黑模式下使用纯黑背景叠加纯黑阴影导致完全融为一体
2. 无节制使用亮色投影导致暗夜模式显得廉价和杂乱
