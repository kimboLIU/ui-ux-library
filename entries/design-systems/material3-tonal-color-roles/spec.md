---
id: design-systems/material3-tonal-color-roles
title: 动态色阶角色系统 (M3 Tonal Color Roles)
source_product: Figma Community · Material 3
source_url: https://www.figma.com/@materialdesign
category: design-systems
tags: [Figma Community, 动态配色, 语义色阶, 无障碍对比度]
collected_at: 2026-12-18
screenshot_status: pending
---

## 一句话亮点
不直接写死 hex，而是用 `Primary / Container / On-Container / Surface-1..3` 语义角色配对，换一个种子色全站自动保持 WCAG 对比度。

## 适用场景与边界
- **最适合**：支持多品牌换肤、主题自定义或跨端统一的设计系统。
- **不适合 / 禁用场景**：仅含极简黑白两色的超轻量单页工具（过度设计角色层会增加维护成本）。

## 布局与视觉骨架
- **结构拆解**：成对定义背景角色与对应前景文字角色（`primary` ↔ `onPrimary`，`primaryContainer` ↔ `onPrimaryContainer`）。
- **层级节奏**：高强调主按钮用 `primary`，次强调标签/选中态用柔和 `primaryContainer`，避免满屏刺眼高饱和。
- **留白与边界**：色卡矩阵按 4px 间距整齐排列，标注角色名与对比度用途。

## 交互与边界状态（UX 护栏）
- **核心交互**：点击切换种子色（蓝/紫/绿/琥珀），所有表面与容器角色即时联动重算。
- **边界状态**：
  - Empty（空状态）：不适用。
  - Loading（加载态）：不适用。
  - Error / Disabled：独立保留 `error / onError / errorContainer` 语义色，不受品牌换肤影响。

## 反模式警示（抄作业时绝不能犯的错）
1. 全站所有按钮、徽章、边框都用同一个高饱和主色，缺乏轻重层次
2. 换肤时只换背景色不配对调整文字色，导致浅底白字根本看不清
3. 把品牌色和报错红混用，破坏语义一致性
