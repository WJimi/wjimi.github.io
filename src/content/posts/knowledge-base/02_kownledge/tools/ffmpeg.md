---
title: ffmpeg
published: 2026-12-30T10:46:00
description: 视频文件压缩转码好帮手
tags:
  - "CLI"
  - "工具"
category: 软件工程
slug: knowledge-base/02_kownledge/tools/ffmpeg
draft: false
---
```bash
#
ffmpeg -n -i "/mnt/c/yourvideo.mp4" \
  -c:v libx264 -preset medium -crf 24 -an \
  "/mnt/c/newyourvideo.mp4"
```

**在 WSL 终端里，FFmpeg 能直接读取 `/mnt/c/` 下的视频，也能把结果写回 Windows 的 C 盘**，只要你对目标目录有写入权限。例如 `C:\Videos\我的视频.mp4` 在 WSL 里就是 `/mnt/c/Videos/我的视频.mp4`。路径有空格时记得加引号。[[1]](https://learn.microsoft.com/en-us/windows/wsl/filesystems)

### 压缩视频，同时删除所有音轨

把下面的路径换成你的实际路径，在 **WSL 终端**运行：

```bash
ffmpeg -n -i "/mnt/c/Videos/我的视频.mp4" \
  -c:v libx264 -preset medium -crf 24 -an \
  "/mnt/c/Videos/我的视频_压缩无声.mp4"
```

- `-an`：不输出任何音轨，不只是把音量调成零。[[2]](https://ffmpeg.org/ffmpeg.html)
- `-crf 24`：可以先用这个值试一段。想更清晰可试 `22`，想进一步缩小可试 `27`。CRF 控制画质，**不保证输出一定比原文件小**。[[3]](https://ffmpeg.org/ffmpeg-codecs.html#libx264_002c-libx264rgb)
- `-n`：如果输出文件已存在，就不覆盖。原视频也不会被修改。[[2]](https://ffmpeg.org/ffmpeg.html)

### 如果只想去音轨，不想损失画质

```bash
ffmpeg -n -i "/mnt/c/Videos/我的视频.mp4" \
  -c:v copy -an "/mnt/c/Videos/我的视频_无声.mp4"
```

这条命令**不重新编码视频**，所以通常快很多，也不会损失画质；但体积主要只会少掉音轨占用的部分。[[2]](https://ffmpeg.org/ffmpeg.html)

### 批量处理一个文件夹里的 MP4

建议先用上面的单文件命令确认画质，再批量跑。下面只处理 `C:\Videos` 这一层的 `.mp4` 文件，结果放进 `压缩无声` 子目录：

```bash
cd "/mnt/c/Videos" || exit 1
mkdir -p "压缩无声" || exit 1

for f in ./*.mp4; do
  [ -f "$f" ] || continue
  ffmpeg -nostdin -n -i "$f" \
    -c:v libx264 -preset medium -crf 24 -an \
    "压缩无声/${f##*/}"
done
```

少量视频直接在 `/mnt/c/` 处理就行。如果是 **WSL 2**，而且批量处理大文件时发现读写很慢，可以先把视频复制到 WSL 的 `~/` 下处理，完成后再把结果移回 Windows。[[1]](https://learn.microsoft.com/en-us/windows/wsl/filesystems)
