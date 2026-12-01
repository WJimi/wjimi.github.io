---
title: 命令须知
published: 2026-11-05
description: 命令即是掌控
tags:
  - "npm"
  - "CLI"
  - "Windows"
category: "软件工程"
slug: knowledge-base/02_kownledge/cli-know
draft: true
---
26-11-04
打印当前拉取镜像的地址
- npm config get registry
- https://registry.npmjs.org/

设置拉取的地址
- npm config set registry https://registry.npmjs.org/
- https://registry.npmmirror.com

Windows 强制重启 explorer 即任务栏
- Stop-Process -Name explorer -Force;Start-Process explorer