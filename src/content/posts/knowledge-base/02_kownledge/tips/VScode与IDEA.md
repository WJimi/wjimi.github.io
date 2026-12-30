---
title: Windows 与 Linux 命令行快捷键
updated: 2026-11-02
published: 2026-11-02
description: 编辑效率高，代码格式好
tags:
  - "VSCode"
  - "IDEA"
  - "快捷键"
category: "软件工程"
slug: knowledge-base/02_kownledge/tips/vs-jet
draft: false
---
## IDEA
Ctrl + Alt + v 自动生成左边的接受变量
Ctrl + Alt + l 代码格式化自动规整
Ctrl + n 广泛搜索
Ctrl + F12 罗列出所有方法
CTRL + b 跳转至选中方法源码

长按Ctrl + 鼠标悬浮在某些数据类型上可跳转

Alt + Enter 自动修复代码中基础bug
Alt + ins 快速生成常用代码结构
Alt + p 让AI生成代码，记得在附近写好注释

 
javap \*.class 反编译命令

## VScode
### 1. **通用操作快捷键**
| 功能        | Windows/Linux                        | macOS              |
| --------- | ------------------------------------ | ------------------ |
| 打开命令面板    | `Ctrl + Shift + P`                   | `Cmd + Shift + P`  |
| 打开设置      | `Ctrl + ,`                           | `Cmd + ,`          |
| 打开终端      | `` Ctrl + ` ``                       | `` Ctrl + ` ``     |
| 新建窗口      | `Ctrl + Shift + N`                   | `Cmd + Shift + N`  |
| 关闭窗口      | `Ctrl + Shift + W`                   | `Cmd + Shift + W`  |
| 保存文件      | `Ctrl + S`                           | `Cmd + S`          |
| 全部保存      | `Ctrl + K S`                         | `Cmd + Option + S` |
| 自动保存切换    | `Ctrl + Shift + P` 后搜索 **Auto Save** | 同左                 |
| 快速打开，转到文件 | `Ctrl + P`                           | `Cmd + P`          |
| 键盘快捷键设置   | `Ctrl + K, Ctrl + S`                 | `Cmd + K, Cmd + S` |

---

### 2. **文件与编辑器操作**
|功能|Windows/Linux|macOS|
|---|---|---|
|新建文件|`Ctrl + N`|`Cmd + N`|
|打开文件|`Ctrl + O`|`Cmd + O`|
|保存文件|`Ctrl + S`|`Cmd + S`|
|另存为|`Ctrl + Shift + S`|`Cmd + Shift + S`|
|关闭文件|`Ctrl + W`|`Cmd + W`|
|关闭所有文件|`Ctrl + K, Ctrl + W`|`Cmd + K, Cmd + W`|
|重新打开关闭的文件|`Ctrl + Shift + T`|`Cmd + Shift + T`|
|打开文件夹|`Ctrl+K O`|`Cmd+K O`|
|上一个文件|`Ctrl+Tab`|`Cmd+Tab`|
|下一个文件|`Ctrl+Shift+Tab`|`Cmd+Shift+Tab`|
|切换编辑器布局|`Alt+Shift+数字`|`Cmd+Option+数字`|
|全屏切换|`F11`|`Ctrl+Cmd+F`|

---

### 3. **代码编辑快捷键**
|功能|Windows/Linux|macOS|
|---|---|---|
|撤销|`Ctrl + Z`|`Cmd + Z`|
|重做|`Ctrl + Y`|`Cmd + Y`|
|复制|`Ctrl + C`|`Cmd + C`|
|剪切|`Ctrl + X`|`Cmd + X`|
|粘贴|`Ctrl + V`|`Cmd + V`|
|查找|`Ctrl + F`|`Cmd + F`|
|替换|`Ctrl + H`|`Cmd + H`|
|全选|`Ctrl + A`|`Cmd + A`|
|格式化代码|`Shift + Alt + F`|`Shift + Option + F`|
|注释行|`Ctrl + /`|`Cmd + /`|
|多行注释|`Shift + Alt + A`|`Shift + Option + A`|
|复制当前行|`Alt + Shift + Down`|`Option + Shift + Down`|
|删除当前行|`Ctrl + Shift + K`|`Cmd + Shift + K`|
|移动当前行|`Alt + Up/Down`|`Option + Up/Down`|
|选中当前行|`Ctrl + L`|`Cmd + L`|
|查找替换|`Ctrl + H`|`Cmd + Option + F`|
|转到行号|`Ctrl + G`|`Cmd + G`|
|在下方插入行|`Ctrl + Enter`|`Cmd + Enter`|
|在上方插入行|`Ctrl + Shift + Enter`|`Cmd + Shift + Enter`|
|跳转到匹配的括号|`Ctrl + Shift + \`|`Cmd + Shift + \`|
|缩进/取消缩进|`Ctrl + ] / [`|`Cmd + ] / [`|
|转到行首/行尾|`Home / End`|`Cmd + ← / →`|
|转到文件开头/结尾|`Ctrl + Home / End`|`Cmd + ↑ / ↓`|
|折叠/展开区域|`Ctrl + Shift + [ / ]`|`Option + Cmd + [ / ]`|
|切换块注释|`Shift + Alt + A`|`Option + Shift + A`|
|切换自动换行|`Alt + Z`|`Option + Z`|

---

### 4. **多光标操作**
|功能|Windows/Linux|macOS|
|---|---|---|
|插入光标|`Alt + 点击`|`Option + 点击`|
|在上方/下方插入光标|`Ctrl + Alt + ↑ / ↓`|`Option + Cmd + ↑ / ↓`|
|撤销上一个光标操作|`Ctrl + U`|`Cmd + U`|
|选择当前行|`Ctrl + L`|`Cmd + L`|
|选择所有匹配项|`Ctrl + F2`|`Cmd + F2`|
|列选择|`Shift + Alt + 拖动`|`Shift + Option + 拖动`|
|选中所有匹配内容|`Ctrl + Shift + L`|`Cmd + Shift + L`|
|选中下一个匹配|`Ctrl + D`|`Cmd + D`|

---

### 5. **调试快捷键**
|功能|Windows/Linux|macOS|
|---|---|---|
|开始调试|`F5`|`F5`|
|停止调试|`Shift+F5`|`Shift+F5`|
|步过|`F10`|`F10`|
|步入|`F11`|`F11`|
|步出|`Shift+F11`|`Shift+F11`|
|切换断点|`F9`|`F9`|

---

### 6. **搜索和导航**
|功能|Windows/Linux|macOS|
|---|---|---|
|全局搜索|`Ctrl+Shift+F`|`Cmd+Shift+F`|
|转到定义|`F12`|`F12`|
|转到声明|`Ctrl+F12`|`Cmd+F12`|
|查找引用|`Shift+F12`|`Shift+F12`|
|显示大纲|`Ctrl+Shift+O`|`Cmd+Shift+O`|
|跳转到上一个位置|`Ctrl+Alt+Left`|`Cmd+Option+Left`|
|跳转到下一个位置|`Ctrl+Alt+Right`|`Cmd+Option+Right`|

---

### 7. **版本控制**
|功能|Windows/Linux|macOS|
|---|---|---|
|打开版本控制视图|`Ctrl+Shift+G`|`Cmd+Shift+G`|
|提交代码|`Ctrl+Enter`|`Cmd+Enter`|
|查看变更|`Ctrl+Shift+D`|`Cmd+Shift+D`|

---

### 8. **终端操作**
| 功能     | Windows/Linux          | macOS                 |
| ------ | ---------------------- | --------------------- |
| 显示集成终端 | Ctrl + `               | Ctrl + `              |
| 新建终端   | ` Ctrl+Shift+`` `      | ` Cmd+Shift+`` `      |
| 切换终端   | `Ctrl+PageUp/PageDown` | `Cmd+PageUp/PageDown` |
| 关闭终端   | `Ctrl+Shift+W`         | `Cmd+Shift+W`         |

### 9. 命令面板

|操作|Windows/Linux|macOS|
|---|---|---|
|打开命令面板|`Ctrl + Shift + P`|`Cmd + Shift + P`|
|打开键盘快捷键参考|`Ctrl + K, Ctrl + S`|`Cmd + K, Cmd + S`|

### 10. 显示
|**功能**|**Windows/Linux**|**macOS**|
|---|---|---|
|切换全屏|`F11`|`Cmd + Ctrl + F`|
|放大/缩小|`Ctrl + = / -`|`Cmd + = / -`|
|切换侧边栏可见性|`Ctrl + B`|`Cmd + B`|
|显示资源管理器|`Ctrl + Shift + E`|`Cmd + Shift + E`|
|显示搜索|`Ctrl + Shift + F`|`Cmd + Shift + F`|
|显示源代码控制|`Ctrl + Shift + G`|`Cmd + Shift + G`|
|显示调试|`Ctrl + Shift + D`|`Cmd + Shift + D`|
|显示扩展|`Ctrl + Shift + X`|`Cmd + Shift + X`|

### 11. 扩展操作
|操作|Windows/Linux|macOS|
|---|---|---|
|安装扩展|`Ctrl + Shift + X`|`Cmd + Shift + X`|
|扩展管理|`Ctrl + Shift + P` → 输入 "Extensions"|同左|

### 12. 其他
| **功能**         | **Windows/Linux** | **macOS**    |
| -------------- | ----------------- | ------------ |
| 打开 Markdown 预览 | `Ctrl + K, V`     | `Cmd + K, V` |
| 禅模式            | `Ctrl + K, Z`     | `Cmd + K, Z` |




另一VS技巧文件
## 分类方案

 noob/  
 ├── src/           # 源代码文件夹  
 │   ├── hello.c  
 │   ├── test_new.c  
 │   └── ...  
 ├── build/         # 编译输出文件夹  
 │   ├── hello.exe  
 │   ├── test_new.exe  
 │   └── ...  
 ├── docs/          # 文档文件夹  
 │   └── 学习周报.md  
 └── scripts/       # 脚本文件夹  
     └── build.bat

## 立即清理步骤：

**可以安全删除的文件：**

- 所有 `.exe` 文件（可以重新编译生成）
    
- 所有 `.obj`, `.pdb`, `.ilk` 文件（编译中间文件）
    
- 重复的测试文件
    

**需要保留的文件：**

- 所有 `.c` 源文件
    
- `build.bat` 编译脚本
    
- `学习周报.md` 文档
    

## VS Code 快捷键速查表（Windows 版）

按**使用频率从高到低**排序，标注核心使用场景，方便快速查阅和记忆：

## 高频必备（日常编辑首选）

- Ctrl + S：保存当前文件（避免代码丢失，随时按）
    
- Ctrl + C / V / X：复制 / 粘贴 / 剪切（基础操作）
    
- Ctrl + Z / Shift + Z：撤销 / 重做（编辑失误快速回退）
    
- Ctrl + F：当前文档搜索（找关键词、变量名）
    
- Ctrl + P：快速打开文件（输入文件名，项目内秒切文件）
    
- Ctrl + /：单行注释 / 取消注释（代码注释高效操作）
    
- F12：跳转到定义（查看函数、变量的实现）
    
- Alt + 鼠标左键：多光标编辑（同时修改多处相同内容）
    

## 高效编辑（提升编码速度）

- Ctrl + D：选中当前单词（多次按多选相同单词，批量修改）
    
- Alt + ↑/↓：移动当前行 / 选中多行（调整代码顺序）
    
- Shift + Alt + ↑/↓：复制当前行 / 选中多行（快速复制代码块）
    
- Ctrl + Enter：当前行下方插入空行（无需移到行尾）
    
- Ctrl + Shift + Enter：当前行上方插入空行
    
- Tab / Shift + Tab：缩进 / 取消缩进（整理代码格式）
    
- Ctrl + A：全选当前文档内容
    
- Ctrl + H：查找替换（批量修改关键词）
    

## 文件与窗口管理

- Ctrl + N：新建文件
    
- Ctrl + O：打开本地文件
    
- Ctrl + W：关闭当前标签页（关闭无用文件，清爽界面）
    
- Ctrl + Tab：切换已打开标签页（循环切换最近文件）
    
- Ctrl + Shift + N：新建 VS Code 窗口（多项目并行操作）
    
- Ctrl + K + O：打开文件夹（快速加载项目目录）
    

## 导航与搜索

- Ctrl + G：跳转到指定行号（输入行号，定位报错位置）
    
- Ctrl + Shift + F：全局搜索（搜索整个项目的关键词）
    
- Home / End：光标跳转到行首 / 行尾
    
- Ctrl + Home / End：光标跳转到文档开头 / 结尾
    
- Ctrl + Shift + O：打开当前文件符号列表（快速跳转到函数、类）
    
- Alt + F12：预览定义（不跳转，悬浮查看内容）
    

## 代码格式与注释

- Shift + Alt + A：块注释（选中内容添加 /* \*/ 注释）
    
- Ctrl + ] / \[：向右 / 向左缩进（微调代码格式）
    
- Shift + Alt + F：格式化文档（自动整理代码缩进、换行，需安装对应语言插件）