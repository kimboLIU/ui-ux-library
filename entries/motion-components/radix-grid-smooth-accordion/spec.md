---
id: motion-components/radix-grid-smooth-accordion
title: 纯 CSS 平滑高度手风琴 (Grid 0fr→1fr Accordion)
source_product: Radix UI / Modern CSS
source_url: https://www.radix-ui.com/primitives/docs/components/accordion
category: motion-components
tags: [手风琴, 高度过渡, 折叠面板, 无障碍]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
用 `grid-template-rows: 0fr → 1fr` 实现任意动态高度的丝滑展开收起，彻底告别写死 `max-height: 999px` 的节奏失真。

## 适用场景与边界
- **最适合**：FAQ 列表、高级筛选折叠组、侧边属性检查器、变更日志折叠明细。
- **不适合 / 禁用场景**：包含极长富文本或需要同时横向对比的多组内容（用 Tabs 更合适）。

## 布局与视觉骨架
- **结构拆解**：标题按钮 + 180° 旋转箭头 + 外层 CSS Grid 容器（`0fr` / `1fr`）+ 内层 `overflow: hidden` 内容盒。
- **层级节奏**：标题 14px 中等字重，展开正文用次要灰降低权重，项间用 1px 细线分隔而非独立大卡片。
- **留白与边界**：标题行上下内边距 14px，正文底部留白 14px。

## 交互与边界状态（UX 护栏）
- **核心交互**：240ms `cubic-bezier(0.22, 1, 0.36, 1)` 同步驱动高度展开、正文淡入与箭头旋转；完整支持 `aria-expanded` 与键盘空格/回车。
- **边界状态**：
  - Empty（空状态）：无内容项不渲染展开箭头。
  - Loading（加载态）：不适用。
  - Error / Disabled：无。

## 反模式警示（抄作业时绝不能犯的错）
1. 用 max-height: 1000px 过渡，导致短内容收起时前 200ms 毫无动静
2. 展开时不做任何过渡直接瞬间撑开，页面突兀跳动
3. 忘记给触发按钮设 aria-expanded 和键盘聚焦态
