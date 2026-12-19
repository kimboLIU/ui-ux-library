---
id: motion-components/framer-spring-floating-dock
title: 弹性物理缩放悬浮 Dock 栏 (Framer Motion Spring Dock)
source_product: Motion (Framer Motion)
source_url: https://motion.dev/examples/macos-dock
category: motion-components
tags: [动效组件, 弹性动画, 物理引擎, Dock]
collected_at: 2026-12-19
screenshot_status: pending
---

## 一句话亮点
基于纯净 CSS 变量与动态缓动实现的放大镜式弹性 Dock 悬停动效，光标靠近时图标按高斯分布平滑放大。

## 适用场景与边界
- **最适合**：macOS 风格应用启动栏、AI 快捷工具集、创意工作台导航
- **不适合 / 禁用场景**：高密度信息管理后台、移动端触摸屏窄屏布局

## 布局与视觉骨架
- **结构拆解**：采用底边固定水平居中的浮动毛玻璃长条容器，内部均匀排列固定尺寸的正方形图标按钮
- **层级节奏**：通过尺寸突变（从 40px 放大至 64px）和阴影扩散来标示当前聚焦点，主次分明
- **留白与边界**：容器内边距上下 8px 左右 12px，图标间距固定 8px

## 交互与边界状态（UX 护栏）
- **核心交互**：使用 spring 物理弹簧曲线（stiffness: 300, damping: 25），悬停时无卡顿的液体般形变反馈
- **边界状态**：
  - Empty（空状态）：Dock 为空时收缩隐藏，仅保留最小触发胶囊
  - Loading（加载态）：图标加载时带有细微脉冲 shimmer 动效
  - Error / Disabled：加载失败时静默降级为标准静态大小展示

## 反模式警示（抄作业时绝不能犯的错）
1. 放大倍数过大导致相邻图标剧烈跳动失去控制
2. 未使用硬件加速导致滚动或悬停时出现高频掉帧卡顿
