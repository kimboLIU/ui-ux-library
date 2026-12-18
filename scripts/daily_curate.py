#!/usr/bin/env python3
"""
Cloud Daily UI/UX & Frontend Motion Curator
Runs inside GitHub Actions (or locally) using the official google-genai SDK
(Interactions API + Google Search grounding + Structured JSON Output).
"""

import datetime as dt
import json
import os
import re
import sys
from pathlib import Path
from zoneinfo import ZoneInfo

from google import genai

ROOT = Path(__file__).resolve().parent.parent
TZ = ZoneInfo("Asia/Shanghai")
TODAY = dt.datetime.now(TZ).strftime("%Y-%m-%d")
BATCH_COUNT = int(os.getenv("CURATE_COUNT", "12"))
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")
FALLBACK_MODELS = [
    MODEL,
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
    "gemini-4-hydrogen",
]

VALID_CATEGORIES = [
    "motion-components",
    "micro-interactions",
    "navigation",
    "layout",
    "data-display",
    "forms-inputs",
    "feedback-states",
    "design-systems",
]

RESPONSE_SCHEMA = {
    "type": "object",
    "required": ["summary", "rejectedExamples", "entries"],
    "properties": {
        "summary": {"type": "string", "description": "One-sentence Chinese summary of today's batch."},
        "rejectedExamples": {
            "type": "array",
            "items": {"type": "string"},
            "description": "3-5 rejected low-quality/concept candidates with brief reasons in Chinese.",
        },
        "entries": {
            "type": "array",
            "minItems": 2,
            "maxItems": 20,
            "items": {
                "type": "object",
                "required": [
                    "category",
                    "slug",
                    "title",
                    "sourceProduct",
                    "sourceUrl",
                    "tags",
                    "highlight",
                    "bestFor",
                    "avoidWhen",
                    "structure",
                    "hierarchy",
                    "whitespace",
                    "interaction",
                    "empty",
                    "loading",
                    "error",
                    "antiPatterns",
                    "tokens",
                    "snippetHtml",
                ],
                "properties": {
                    "category": {"type": "string", "enum": VALID_CATEGORIES},
                    "slug": {"type": "string", "description": "kebab-case unique slug, e.g. linear-filter-bar"},
                    "title": {"type": "string", "description": "Chinese title with English name in parentheses"},
                    "sourceProduct": {"type": "string"},
                    "sourceUrl": {"type": "string"},
                    "tags": {"type": "array", "items": {"type": "string"}},
                    "highlight": {"type": "string"},
                    "bestFor": {"type": "string"},
                    "avoidWhen": {"type": "string"},
                    "structure": {"type": "string"},
                    "hierarchy": {"type": "string"},
                    "whitespace": {"type": "string"},
                    "interaction": {"type": "string"},
                    "empty": {"type": "string"},
                    "loading": {"type": "string"},
                    "error": {"type": "string"},
                    "antiPatterns": {"type": "array", "items": {"type": "string"}},
                    "tokens": {
                        "type": "object",
                        "required": ["meta", "colors", "typography", "spacing", "radius", "shadow"],
                        "properties": {
                            "meta": {
                                "type": "object",
                                "required": ["source", "theme"],
                                "properties": {
                                    "source": {"type": "string"},
                                    "theme": {"type": "string", "enum": ["light", "dark", "both"]},
                                },
                            },
                            "colors": {
                                "type": "object",
                                "required": [
                                    "bgCanvas", "bgSurface", "bgElevated",
                                    "textPrimary", "textSecondary", "textMuted",
                                    "borderSubtle", "borderStrong",
                                    "accent", "accentHover", "danger",
                                ],
                                "properties": {
                                    "bgCanvas": {"type": "string"},
                                    "bgSurface": {"type": "string"},
                                    "bgElevated": {"type": "string"},
                                    "textPrimary": {"type": "string"},
                                    "textSecondary": {"type": "string"},
                                    "textMuted": {"type": "string"},
                                    "borderSubtle": {"type": "string"},
                                    "borderStrong": {"type": "string"},
                                    "accent": {"type": "string"},
                                    "accentHover": {"type": "string"},
                                    "danger": {"type": "string"},
                                },
                            },
                            "typography": {
                                "type": "object",
                                "required": ["fontSans", "fontMono"],
                                "properties": {
                                    "fontSans": {"type": "string"},
                                    "fontMono": {"type": "string"},
                                },
                            },
                            "spacing": {
                                "type": "object",
                                "required": ["unit", "sectionGap", "cardPadding", "elementGap"],
                                "properties": {
                                    "unit": {"type": "string"},
                                    "sectionGap": {"type": "string"},
                                    "cardPadding": {"type": "string"},
                                    "elementGap": {"type": "string"},
                                },
                            },
                            "radius": {
                                "type": "object",
                                "required": ["sm", "md", "lg"],
                                "properties": {
                                    "sm": {"type": "string"},
                                    "md": {"type": "string"},
                                    "lg": {"type": "string"},
                                },
                            },
                            "shadow": {
                                "type": "object",
                                "required": ["subtle", "popover"],
                                "properties": {
                                    "subtle": {"type": "string"},
                                    "popover": {"type": "string"},
                                },
                            },
                        },
                    },
                    "snippetHtml": {
                        "type": "string",
                        "description": "Self-contained complete HTML document with inline CSS/JS showing a clean, interactive live preview (and smooth auto-looping motion for motion-components/micro-interactions).",
                    },
                },
            },
        },
    },
}


def sanitize_slug(raw: str) -> str:
    slug = re.sub(r"[^a-z0-9-]+", "-", raw.lower()).strip("-")
    return slug or "ui-pattern"


def build_spec(e: dict, entry_id: str) -> str:
    tags_str = ", ".join(e.get("tags", []))
    anti = "\n".join(f"{i + 1}. {a}" for i, a in enumerate(e.get("antiPatterns", [])))
    return f"""---
id: {entry_id}
title: {e['title']}
source_product: {e['sourceProduct']}
source_url: {e['sourceUrl']}
category: {e['category']}
tags: [{tags_str}]
collected_at: {TODAY}
screenshot_status: pending
---

## 一句话亮点
{e['highlight']}

## 适用场景与边界
- **最适合**：{e['bestFor']}
- **不适合 / 禁用场景**：{e['avoidWhen']}

## 布局与视觉骨架
- **结构拆解**：{e['structure']}
- **层级节奏**：{e['hierarchy']}
- **留白与边界**：{e['whitespace']}

## 交互与边界状态（UX 护栏）
- **核心交互**：{e['interaction']}
- **边界状态**：
  - Empty（空状态）：{e['empty']}
  - Loading（加载态）：{e['loading']}
  - Error / Disabled：{e['error']}

## 反模式警示（抄作业时绝不能犯的错）
{anti}
"""


def rebuild_index(catalog: dict) -> None:
    sections = []
    for idx, cat in enumerate(catalog["categories"], 1):
        rows = [x for x in catalog["entries"] if x["category"] == cat["id"]]
        lines = [
            f"### {idx}. {cat['label']} (`{cat['id']}`)",
            "| ID | 名称 | 来源产品 | 适用场景 | 一句话亮点 | 预览 | 原站 |",
            "|----|------|----------|----------|------------|------|------|",
        ]
        for r in rows:
            best = (r.get("bestFor") or "")[:20]
            lines.append(
                f"| `{r['id']}` | {r['title']} | {r['sourceProduct']} | {best}… | {r['highlight']} | [代码]({r['snippetPath']}) | [链接]({r['sourceUrl']}) |"
            )
        sections.append("\n".join(lines))

    url_list = "\n".join(f"- {r['sourceUrl']} (`{r['id']}`)" for r in catalog["entries"])
    index_md = f"""# UI/UX 个人设计库 · 总索引 (`index.md`)

> 本文件同时服务于：
> 1. **人类快速浏览**：按 8 大前端分类查看已收录的高水准设计、实时动效预览与一句话亮点。
> 2. **AI 第一步检索与去重**：收录官每日去重、设计执行官开发前锁定基准。

## 统计概览
- **总条目数**：{len(catalog['entries'])}
- **最近更新**：{catalog['updatedAt']}
- **每日目标**：10–20 条

---

## 分类目录

{chr(10) + chr(10).join(sections)}

---

## 已收录 URL 去重清单
{url_list}
"""
    (ROOT / "index.md").write_text(index_md, encoding="utf-8")


def call_gemini_with_fallback(client: genai.Client, prompt: str) -> dict:
    seen = set()
    models = [m for m in FALLBACK_MODELS if m and not (m in seen or seen.add(m))]
    last_err = None
    for model_name in models:
        for use_search in (True, False):
            try:
                kwargs = {
                    "model": model_name,
                    "input": prompt,
                    "response_format": {
                        "type": "text",
                        "mime_type": "application/json",
                        "schema": RESPONSE_SCHEMA,
                    },
                }
                if use_search:
                    kwargs["tools"] = [{"type": "google_search"}]
                print(f"Trying {model_name} (google_search={use_search})...")
                interaction = client.interactions.create(**kwargs)
                raw_text = (interaction.output_text or "").strip()
                if raw_text:
                    return json.loads(raw_text)
            except Exception as err:
                last_err = err
                msg = str(err)
                print(f"Attempt failed ({model_name}, search={use_search}): {msg[:200]}", file=sys.stderr)
                continue
    raise RuntimeError(f"All Gemini fallback attempts failed. Last error: {last_err}")


def main() -> int:
    import time

    if not os.getenv("GEMINI_API_KEY"):
        print("ERROR: GEMINI_API_KEY environment variable is not set.", file=sys.stderr)
        return 1

    catalog_path = ROOT / "catalog.json"
    catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    existing_ids = {x["id"] for x in catalog.get("entries", [])}

    counts = {c: 0 for c in VALID_CATEGORIES}
    for item in catalog.get("entries", []):
        if item.get("category") in counts:
            counts[item["category"]] += 1

    curator_rules = (ROOT / "prompts" / "01-curator-prompt.md").read_text(encoding="utf-8")
    target_count = max(10, min(20, BATCH_COUNT))
    focus_topic = os.getenv("CURATE_TOPIC", "").strip()

    client = genai.Client()
    added = []
    all_rejected = []
    summaries = []

    # Chunk into small batches of 4 to stay well within free-tier TPM & output limits
    chunk_size = 4
    remaining = target_count
    batch_idx = 0
    while remaining > 0:
        batch_idx += 1
        n = min(chunk_size, remaining)
        prompt = f"""你是 UI/UX 与前端动效每日收录官。请严格遵循以下规范，从真实线上优秀产品、设计系统、Figma Community 官方/高赞套件与高质量前端动效库中，为今天（{TODAY}，第 {batch_idx} 小批）产出 **{n} 条**全新、不重复的高水准收录条目。

## 当前库内已有条目（严禁重复相同 id 或高度雷同的同产品同组件）
已有 ID 列表（共 {len(existing_ids)} 条）：
{json.dumps(sorted(existing_ids), ensure_ascii=False)}

当前各分类数量（请优先补齐数量最少的分类）：
{json.dumps(counts, ensure_ascii=False)}

今日指定聚焦主题（留空则全分类均衡）：{focus_topic or '无，按最薄弱分类均衡分配，确保包含至少 1 条 motion-components 或 micro-interactions'}

## 收录规范全文
{curator_rules}

## 特别提醒
1. 每条 `snippetHtml` 必须是完整的、独立的 HTML 文档（含内联 `<style>` 和 `<script>`），视觉精致克制，无外部 CDN 依赖，能在 196px 高的缩略图 iframe 里一眼看清结构；对于 `motion-components` 和 `micro-interactions`，必须自带柔和循环动画与点击交互。
2. 所有 `sourceUrl` 必须是真实可访问的官方/社区页面地址，绝不编造虚假链接。
3. 严格输出符合 JSON Schema 的 JSON，不要包裹多余解释文字。
"""
        payload = call_gemini_with_fallback(client, prompt)
        if payload.get("summary"):
            summaries.append(payload["summary"])
        all_rejected.extend(payload.get("rejectedExamples", []))

        for e in payload.get("entries", []):
            cat = e.get("category")
            if cat not in VALID_CATEGORIES:
                continue
            slug = sanitize_slug(e.get("slug", ""))
            entry_id = f"{cat}/{slug}"
            if entry_id in existing_ids:
                continue

            entry_dir = ROOT / "entries" / cat / slug
            (entry_dir / "screenshots").mkdir(parents=True, exist_ok=True)
            (entry_dir / "spec.md").write_text(build_spec(e, entry_id), encoding="utf-8")
            (entry_dir / "tokens.json").write_text(
                json.dumps(e["tokens"], ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
            )
            (entry_dir / "snippet.html").write_text(e["snippetHtml"], encoding="utf-8")

            obj = {
                "id": entry_id,
                "title": e["title"],
                "sourceProduct": e["sourceProduct"],
                "sourceUrl": e["sourceUrl"],
                "category": cat,
                "tags": e.get("tags", [])[:5],
                "collectedAt": TODAY,
                "highlight": e["highlight"],
                "bestFor": e["bestFor"],
                "avoidWhen": e["avoidWhen"],
                "antiPatterns": e.get("antiPatterns", []),
                "screenshot": None,
                "specPath": f"entries/{cat}/{slug}/spec.md",
                "tokensPath": f"entries/{cat}/{slug}/tokens.json",
                "snippetPath": f"entries/{cat}/{slug}/snippet.html",
                "tokens": e["tokens"],
            }
            catalog["entries"].insert(0, obj)
            existing_ids.add(entry_id)
            counts[cat] = counts.get(cat, 0) + 1
            added.append(obj)

        remaining -= n
        if remaining > 0:
            time.sleep(5)

    if not added:
        print("No new unique entries were added.")
        return 0

    catalog["updatedAt"] = TODAY
    daily_logs = catalog.setdefault("dailyLogs", [])
    rejected = all_rejected[:6]
    summary_text = " ".join(summaries[:2]) or f"云端自动收录 {len(added)} 条高水准 UI/UX 与前端动效条目。"
    log_entry = {
        "date": TODAY,
        "count": len(added),
        "rejectedCount": len(rejected),
        "summary": summary_text,
        "logPath": f"daily/{TODAY}.md",
    }
    daily_logs = [d for d in daily_logs if d.get("date") != TODAY]
    daily_logs.insert(0, log_entry)
    catalog["dailyLogs"] = daily_logs

    catalog_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    rebuild_index(catalog)

    (ROOT / "daily").mkdir(exist_ok=True)
    daily_rows = "\n".join(
        f"- **`{r['id']}`**（{r['sourceProduct']}）— {r['highlight']}" for r in added
    )
    rejected_rows = "\n".join(f"{i + 1}. {item}" for i, item in enumerate(rejected)) or "1. 无"
    daily_md = f"""# 每日 UI/UX 收录日报 · {TODAY}

- **本批合格收录**：{len(added)} 条（云端自动运行）
- **淘汰候选**：{len(rejected)} 条
- **摘要**：{log_entry['summary']}

## 今日收录清单
{daily_rows}

## 典型淘汰反例
{rejected_rows}
"""
    (ROOT / "daily" / f"{TODAY}.md").write_text(daily_md, encoding="utf-8")

    print(f"Successfully curated {len(added)} new entries. Total in catalog: {len(catalog['entries'])}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
