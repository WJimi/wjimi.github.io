# 博客图片整理方案（已执行）

状态：已按推荐方案执行。41 个原始图片映射为 45 个文章目录文件，8 个孤立图片移入 `_unused/`，文章引用和 LQIP 派生索引已全部更新。

可视化预览：[image-organization-plan.html](./image-organization-plan.html)

## 迁移前盘点

当前共有 49 个相关内容图片资产：

- `src/content/images/`：2 张。
- `src/content/posts/images/`：44 张。
- 文章目录旁的图片：3 张 CS2 图片和 `guide/cover.avif`。
- 根目录 `HelloWorld.png`：1 张，被 Docker 文章引用。

其中 8 张没有被任何文章引用。另有少量图片格式相同但路径或用途重复。

## 目标结构

使用文章 frontmatter 的 `slug` 作为图片目录。这样目录名与文章路由一致，不受源文件移动影响。

```text
src/content/images/
├─ guide/
│  ├─ code-examples/
│  ├─ encrypted-demo/
│  ├─ firefly/
│  ├─ firefly-layout-system/
│  ├─ index/
│  └─ markdown-extended/
├─ knowledge-base/
│  ├─ 02_kownledge/
│  │  ├─ ascii-blind-injection/
│  │  └─ docker/
│  └─ review/
│     └─ sxctf-wp/
├─ romp/
│  └─ cs2/
│     └─ cs2-trade-contact-up/
└─ _unused/
```

规则：

1. 每篇有图片的文章对应一个独立图片目录。
2. 文章引用只指向自己的图片目录。
3. 没有图片引用的文章不创建空目录。
4. 最终图片根目录统一为 `src/content/images/`。
5. `src/content/posts/images/` 不再保留。
6. 文章目录旁的旧图片一并迁入 `src/content/images/`。

## 文件命名

推荐格式：

```text
<两位序号>-<短语义描述>.<原扩展名>
```

示例：

```text
01-password-required.png
02-archive-file-list.png
03-broken-qr-code.png
04-qr-threshold-editing.png
```

规则：

- 序号按图片在文章中的出现顺序排列。
- 同一张图在正文重复出现时保留一个文件。
- 名称使用小写 ASCII 和连字符，便于 URL、命令行和跨平台迁移。
- 不改变图片格式，不重新压缩，避免无意降低画质。
- 中文说明保留在 Markdown 的 `alt` 文本中。
- 把 `480`、`403`、`image-2026...`、`554` 等无语义 alt 改成真实中文描述。

## 文章目录映射

| 文章 | 图片目录 |
| --- | --- |
| Firefly 代码块示例 | `content/images/guide/code-examples/` |
| Firefly 文章加密 | `content/images/guide/encrypted-demo/` |
| Firefly 主题介绍 | `content/images/guide/firefly/` |
| Firefly 布局系统详解 | `content/images/guide/firefly-layout-system/` |
| Firefly 简单使用指南 | `content/images/guide/index/` |
| Markdown 扩展功能 | `content/images/guide/markdown-extended/` |
| 盲注与 ASCII 码 | `content/images/knowledge-base/02_kownledge/ascii-blind-injection/` |
| Docker | `content/images/knowledge-base/02_kownledge/docker/` |
| SXCTF WP | `content/images/knowledge-base/review/sxctf-wp/` |
| CS2 汰换 | `content/images/romp/cs2/cs2-trade-contact-up/` |

## Firefly 与 Markdown 文章重命名

### `guide/code-examples`

| 原文件 | 新文件 |
| --- | --- |
| `firefly3.avif` | `01-cover-firefly-character.avif` |

### `guide/encrypted-demo`

| 原文件 | 新文件 |
| --- | --- |
| `1.avif` | `01-firefly-homepage.avif` |

### `guide/firefly`

| 原文件 | 新文件 |
| --- | --- |
| `firefly2.avif` | `01-cover-firefly-character.avif` |
| `1.avif` | `02-firefly-homepage.avif` |

### `guide/firefly-layout-system`

| 原文件 | 新文件 |
| --- | --- |
| `firefly1.avif` | `01-cover-firefly-character.avif` |
| `left-list.avif` | `02-layout-left-list.avif` |
| `right-grid2.avif` | `03-layout-right-grid.avif` |
| `left-grid3.avif` | `04-layout-left-grid-three.avif` |
| `both-list.avif` | `05-layout-both-list.avif` |
| `both-grid.avif` | `06-layout-both-grid.avif` |
| `masonry.avif` | `07-layout-masonry.avif` |

### `guide/index`

| 原文件 | 新文件 |
| --- | --- |
| `guide/cover.avif` | `01-cover-firefly-illustration.avif` |

### `guide/markdown-extended`

| 原文件 | 新文件 |
| --- | --- |
| `github.avif` | `01-github-callout.avif` |
| `obsidian.avif` | `02-obsidian-callout.avif` |
| `vitepress.avif` | `03-vitepress-callout.avif` |
| `docusaurus.avif` | `04-docusaurus-callout.avif` |
| `firefly1.avif` | `05-gallery-firefly-01.avif` |
| `firefly2.avif` | `06-gallery-firefly-02.avif` |
| `firefly3.avif` | `07-gallery-firefly-03.avif` |

### 说明

当前 `code-examples` 和 `firefly` 的封面路径写成 `./images/...`，实际会解析到 `posts/guide/images/`，文件并不存在。迁移时一并改成文章目录对应的新路径。

## 技术文章重命名

### Docker

| 原文件 | 新文件 |
| --- | --- |
| 根目录 `HelloWorld.png` | `01-pointer-touch-meme.png` |

### 盲注与 ASCII 码

| 原文件 | 新文件 |
| --- | --- |
| `sqli-ascii-printable.png` | `01-ascii-printable-characters.png` |
| `sqli-ascii-control.png` | `02-ascii-control-characters.png` |

### CS2 汰换

| 原文件 | 新文件 |
| --- | --- |
| `CS2_trade_contact_up.png` | `01-trade-up-contract-flow.png` |
| `Knife-Glove-Trade-Ups.jpg` | `02-knife-glove-trade-ups.jpg` |
| `How-Output-Float-Is-Calculated.jpg` | `03-output-float-calculation.jpg` |

## SXCTF 重命名

下表按图片在文章中的出现顺序排列。

| 原文件 | 新文件 | 内容 |
| --- | --- | --- |
| `办公室爱情.png` | `01-password-required.png` | wbStego 密码输入 |
| `办公室爱情1.png` | `02-archive-file-list.png` | 压缩包文件列表 |
| `image-20260718112519.png` | `03-broken-qr-code.png` | 待修复二维码 |
| `image-20260722150431627.png` | `04-qr-threshold-editing.png` | Photopea 阈值处理 |
| `image-20260726120849958.png` | `05-qr-scan-result.png` | 二维码扫描结果 |
| `eeb4696a6a15a45ab7519b15d1ab59ee.png` | `06-donglin-buddha.png` | 东林大佛原图 |
| `image-20260726124633015.png` | `07-donglin-buddha-location.png` | 东林大佛定位 |
| `image-20260726125433928.png` | `08-challenge-description.png` | 作者 ID 与题目描述 |
| `misc-2.png` | `09-taizhou-street-photo.png` | 泰州街景照片 |
| `image-20260726125939705.png` | `10-taizhou-street-photo-alt.png` | 泰州街景照片二 |
| `image-20260726124759031.png` | `11-taizhou-bank-location.png` | 银行与糕点地图 |
| `image-20260722191348622.png` | `12-taizhou-intersection-map.png` | 路口地图 |
| `image-20260726135404864.png` | `13-zip-header-flags.png` | ZIP 本地文件头 |
| `image-20260726135621260.png` | `14-zip-central-directory.png` | ZIP 中央目录 |
| `image-20260726135629886.png` | `15-flag-file-password.png` | flag 文件与密码 |
| `image-20260726163033459.png` | `16-forge-admin-cookie.png` | 修改 admin Cookie |
| `image-20260726163718079.png` | `17-admin-page-access.png` | admin 权限页面 |
| `image-20260726140617005.png` | `18-jwt-login-page.png` | JWT 登录页 |
| `image-20260726140457838.png` | `19-jwt-source-leak.png` | 源码泄露与管理员密码 |
| `image-20260726141539596.png` | `20-jwt-dashboard-flag.png` | 登录成功与 flag |

## 共享图片处理

有 4 张文件需要被两篇文章引用：

| 图片 | 文章 A | 文章 B |
| --- | --- | --- |
| `1.avif` | `encrypted-demo` | `firefly` |
| `firefly1.avif` | `firefly-layout-system` | `markdown-extended` |
| `firefly2.avif` | `firefly` 封面 | `markdown-extended` 正文 |
| `firefly3.avif` | `code-examples` 封面 | `markdown-extended` 正文 |

推荐复制到两个文章目录。代价是增加 4 个副本，总量约 0.35 MB；收益是严格遵守“一篇文章一个图片目录”。

## 未引用图片

以下 8 张图片没有被任何 Markdown 引用：

| 当前文件 | 内容判断 | 建议名称 |
| --- | --- | --- |
| `AI辅助渗透测试宣讲.png` | AI 辅助渗透测试资料截图 | `ai-assisted-pentesting-overview.png` |
| `cs2_260814.jpg` | CS2 人物梗图或场景图 | `cs2-character-meme.jpg` |
| `image-20230616171958437.png` | SQL 标准与数据库方言图 | `sql-standard-vs-dialects.png` |
| `image-20260722191309858.png` | 泰州校园附近地图 | `taizhou-campus-map.png` |
| `image-20260724084641388.png` | SQL 注入字符表截图 | `sql-injection-ascii-table.png` |
| `image-20260724195120342.png` | sqlmap 基础扫描输出 | `sqlmap-basic-scan.png` |
| `image-20260724195121784.png` | CTFHub 首页 | `ctfhub-homepage.png` |
| `image-20260726131906192.png` | SXCTF 隐藏密码文件 | `sxctf-hidden-password-file.png` |

推荐先放入 `content/images/_unused/`。确认用途后再分配或删除，避免在迁移中永久丢失素材。

## 执行顺序

1. 创建文章目录和 `_unused/`。
2. 唯一图片用 `git mv` 迁移。
3. 共享图片复制到各自文章目录。
4. 同步修改 frontmatter、Markdown 图片路径和无语义 alt。
5. 确认 `src/content/posts/images/` 不再存在。
6. 检查所有本地图片引用都能解析。
7. 检查每个引用都位于该文章自己的图片目录。
8. 检查无大小写冲突、无未知孤图、无正文路径变化。
9. 运行 `git diff --check`、TypeScript 检查和站点构建。

## 已采用的规则

1. 图片目录使用文章 slug。
2. 文件名使用 ASCII 小写连字符。
3. 共享图片复制到各文章目录。
4. 未引用图片保留在 `_unused/`。
