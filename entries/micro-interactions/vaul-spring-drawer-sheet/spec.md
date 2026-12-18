---
id: micro-interactions/vaul-spring-drawer-sheet
title: 弹性底部抽屉与阻尼过渡 (Spring Drawer Sheet)
source_product: Vaul / Emil Kowalski
source_url: https://vaul.emilkowal.ski
category: micro-interactions
tags: [抽屉动效, 弹性曲线, 背景微缩, 移动端与Web]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
抽屉从底部以弹性减速曲线滑出时，背景画布同步轻微缩小并圆角化，营造清晰的空间层级与物理手感。

## 适用场景与边界
- **最适合**：移动端操作面板、快速编辑表单、详情抽屉、筛选面板。
- **不适合 / 禁用场景**：需要同时对照底层页面左右两栏编辑的桌面端复杂表单（用侧边分栏更合适）。

## 布局与视觉骨架
- **结构拆解**：底层可缩放画布 + 半透明遮罩 + 底部圆角抽屉（顶部 36×4px 拖拽把手）。
- **层级节奏**：背景缩至 `scale(0.96)` 并压暗，视线自然聚焦到抽屉内的主操作。
- **留白与边界**：抽屉顶部留白 12px 放把手，内容区左右边距 20px。

## 交互与边界状态（UX 护栏）
- **核心交互**：使用 `cubic-bezier(0.32, 0.72, 0, 1)` 320ms 过渡（iOS 原生 Sheet 曲线），点击遮罩或按 Esc 顺滑收起。
- **边界状态**：
  - Empty（空状态）：抽屉内无数据时给出简洁占位提示。
  - Loading（加载态）：抽屉立即滑出展示标题框架，内部内容异步填充。
  - Error / Disabled：表单提交失败在抽屉顶部给出报错条，不关闭抽屉以免丢失用户输入。

## 反模式警示（抄作业时绝不能犯的错）
1. 使用生硬的 linear 匀速滑动，毫无物理惯性感
2. 抽屉滑出时间超过 500ms，显得迟钝拖沓
3. 背景页面没有锁定滚动，滑动抽屉时底层页面跟着乱跑
