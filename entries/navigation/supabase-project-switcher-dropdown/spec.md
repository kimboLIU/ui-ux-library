---
id: navigation/supabase-project-switcher-dropdown
title: Supabase 项目切换与组织导航 (Supabase Project Switcher Dropdown)
source_product: Supabase
source_url: https://supabase.com/dashboard
category: navigation
tags: [导航, 项目切换, B端控制台, 键盘快捷键]
collected_at: 2026-12-19
screenshot_status: pending
---

## 一句话亮点
通过清晰的组织-项目层级结构、搜索即时过滤与轻量键盘快捷键（⌘K），解决了多组织多项目切换的高效痛点。

## 适用场景与边界
- **最适合**：多租户、多项目或多工作区切换的 B 端控制台顶部导航。
- **不适合 / 禁用场景**：单租户、无层级扁平结构的小型管理后台。

## 布局与视觉骨架
- **结构拆解**：左侧组织头像+名称，右侧为带滚动条的项目列表容器，底部常驻快速创建入口。
- **层级节奏**：组织名采用加粗中性黑（textPrimary），项目名采用次级灰色，选中态带有高亮圆点与细微背景衬托。
- **留白与边界**：列表项间距 4px，每项内部上下内边距 8px、左右 12px，保证单手或鼠标点击大命中区。

## 交互与边界状态（UX 护栏）
- **核心交互**：输入框获得即时焦距（autofocus），支持上下键浏览与回车选中，过渡动效采用 150ms ease-out。
- **边界状态**：
  - Empty（空状态）：当搜索无匹配时展示简洁的‘未找到相关项目’并提供一键清空搜索词按钮。
  - Loading（加载态）：列表区域使用 3 行极简骨架屏闪烁，避免整体浮层抖动。
  - Error / Disabled：加载项目列表失败时展示行内错误提示与‘点击重试’按钮。

## 反模式警示（抄作业时绝不能犯的错）
1. 把所有项目平铺在无搜索的巨型下拉菜单中
2. 切换项目时无任何视觉过渡和加载反馈
