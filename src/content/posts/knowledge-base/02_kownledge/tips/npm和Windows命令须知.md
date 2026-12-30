---
title: 命令须知
published: 2026-11-05
description: 命令即是掌控
tags:
  - npm
  - CLI
  - Windows
category: 软件工程
slug: knowledge-base/02_kownledge/tips/cli-know
draft: false
---
```bash
#打印当前拉取镜像的地址
npm config get registry
#https://registry.npmjs.org/
```

```bash
#设置拉取的地址
npm config set registry https://registry.npmjs.org/
#https://registry.npmmirror.com
```

```bash
#强制重启 win任务栏 explorer
Stop-Process -Name explorer -Force;Start-Process explorer
```
