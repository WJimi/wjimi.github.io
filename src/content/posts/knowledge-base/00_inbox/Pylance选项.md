---
title: 你的Pylance选项是什么
published: 2026-12-03
updated: 2026-12-03
description: 四个选项对应四种水平
tags:
  - "工具"
  - "学习规划"
category: 计算机基础
slug: knowledge-base/00_inbox/pylance-options
draft: false
---
Pylance（Python 语言服务器，底层是Pyright静态类型检查器）

以下是四种检查模式

1.off：
- 只会提示最严重的错误
- 把Python当纯动态语言，工具“闭嘴”

2.basic：
- 开始做基础类型检查了
- 适合开始**主动些类型注释**了的开发者，很多项目的起步选择

3.standard：
- 按“正规军”的标准检查
- 稍大点的项目，多人协作时用

4.strict：
- 极其严格，是给类型规范很成熟的大型项目或库开发的选项。
- 初学者开这个会被报错劝退。

python.analysis.typeCheckingMode

![VScode的Pylance设置界面](../../../images/knowledge-base/00_index/pylance-options/typeCheckingMode.png)