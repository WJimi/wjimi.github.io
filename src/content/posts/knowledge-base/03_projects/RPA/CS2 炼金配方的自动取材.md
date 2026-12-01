---
title: CS2 炼金配方的自动取材
published: 2026-10-04
updated: 2026-10-23
description: 把真实目标拆成问题、做出的一条链路：它解决什么、弄明白了哪些机制、走过哪些弯路、还没解决什么
tags:
  - "CS2"
  - "RPA"
  - "项目记录"
category: "游戏与兴趣"
slug: knowledge-base/03_projects/automation/tradeup-material-sourcing
draft: false
---

# CS2 炼金配方的自动取材

::github{repo="WJimi/cs2-tradeup-forge"}

## 实践

**放弃掉的路线：冈易buff官方开发者 API**
它解决的是"程序替我花钱"，而目标变成了"程序帮我找、我自己花钱"，所以退出主线。
留着的原因：以后想拿每件的确切 float 时，
`/api/market/enterprise/goods/sell_order` 
是唯一的正规途径（5 秒更新，仅企业 API）。
离线副本在项目目录的 `docs/buff_openapi.json`。

下一步问题：把采购清单的结果填回去。否则前面所有"智能"都只是信念，不是知识。
