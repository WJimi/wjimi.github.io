---
title: ffmpeg
published: 2026-12-30T10:46:00
description: 视频文件压缩转码好帮手
tags:
  - CLI
category: 软件工程
slug: knowledge-base/02_kownledge/tools/ffmpeg
draft: false
---
```bash
ffmpeg -n -i "/mnt/c/yourvideo.mp4" \
  -c:v libx264 -preset medium -crf 24 -an \
  "/mnt/c/newyourvideo.mp4"
```
