---
title: GitHub Star Lists
published: 2026-12-08
updated: 2026-12-08
description: 按安全工具研发、跨端自动化与移动端 AppSec 整理 GitHub Stars，兼顾网络连接、开发效率与科研案例
tags:
  - "开源"
  - "工具"
category: 软件工程
slug: knowledge-base/00_inbox/github-star-lists
draft: false
---

# GitHub Star Lists

> 分类规则：每个仓库先选择一个 Home List，再按真实用途追加最多两个副 List。
>
> 阅读规则：仓库第一次出现的 List 是 Home List；后续出现表示跨领域复用。
>
> 只收录可在 GitHub 中建立的引用。闭源、停更或不可信来源只作为案例记录。

每个仓库卡片后附一句中文用途说明；跨 List 条目按当前分类说明具体用途。

## Security Engineering & SOAR

- 造安全工具、搭批量验证流水线，并编排响应任务。
- Build security tools, validation pipelines, and response workflows.

### Orchestration and reporting

::github{repo="zgsfsec/Full-Chain-Sentinel-System"}

以 Agent 编排资产测绘、Web 与移动端测试，并归档漏洞证据和报告。

::github{repo="Netw0rkNoob/VulnClaw"}

结合 AI Agent、MCP 与渗透 Skill，编排信息收集、漏洞验证和报告生成。

::github{repo="yogeshojha/rengine"}

集成子域发现、端口探测和漏洞扫描，用于编排持续侦察任务。

::github{repo="j3ssie/osmedeus"}

通过可配置工作流组合侦察、扫描和结果处理工具，执行批量安全任务。

::github{repo="Syslifters/sysreptor"}

支持模板化编写、协作编辑和导出渗透测试报告。

::github{repo="pwndoc/pwndoc"}

集中管理渗透测试发现与漏洞模板，并生成统一格式的交付报告。

::github{repo="dradis/dradis-ce"}

汇总安全工具结果与测试证据，支持团队协作整理和输出报告。

::github{repo="projectdiscovery/notify"}

将扫描结果或流水线事件发送到配置的消息与告警渠道。

### Secrets and cloud assets

::github{repo="trufflesecurity/trufflehog"}

扫描 Git 仓库、文件及其他数据源，识别泄露的密钥与凭据。

::github{repo="gitleaks/gitleaks"}

扫描 Git 历史与文件中的密钥泄露，可接入提交检查和 CI 流水线。

::github{repo="initstring/cloud_enum"}

根据关键词枚举公开云资产与存储资源，辅助发现暴露面。

::github{repo="sa7mon/S3Scanner"}

枚举 S3 存储桶并检查访问权限，识别可能公开的存储资源。

::github{repo="nccgroup/ScoutSuite"}

读取云账号配置并生成审计报告，帮助排查云资源配置风险。

::github{repo="prowler-cloud/prowler"}

执行云安全配置与合规检查，汇总风险发现和修复建议。

### Threat intelligence

::github{repo="fastfire/deepdarkCTI"}

深网与暗网威胁情报来源合集，用于查找 CTI 与 OSINT 信息源。

::github{repo="tanjiti/sec_profile"}

爬取安全资讯并分析趋势、提取安全工作者账号，可参考情报采集流程。

## Recon & Attack Surface

- 发现、存活判断、指纹识别与资产测绘。
- Discover, fingerprint, and map authorized attack surfaces.

### DNS, certificates, and ports

::github{repo="projectdiscovery/subfinder"}

从被动数据源收集子域名，为后续解析与存活探测提供候选资产。

::github{repo="shmilylty/OneForAll"}

聚合多种子域收集与校验方式，补充域名资产发现结果。

::github{repo="owasp-amass/amass"}

关联 DNS、证书与外部数据源，枚举域名并梳理攻击面关系。

::github{repo="projectdiscovery/dnsx"}

批量查询 DNS 记录并校验域名解析，用于资产发现流水线。

::github{repo="projectdiscovery/tlsx"}

批量探测 TLS 配置并提取证书信息，辅助发现主机与域名。

::github{repo="projectdiscovery/cdncheck"}

识别 IP 或域名关联的 CDN、WAF 与云服务，辅助标注资产归属。

::github{repo="projectdiscovery/naabu"}

批量发现主机开放的端口，为后续服务识别提供输入。

### Probing and fingerprinting

::github{repo="projectdiscovery/httpx"}

批量探测 HTTP 服务，提取状态码、标题、响应特征与技术栈线索。

::github{repo="veo/observer_ward"}

依据指纹规则识别 Web 应用、CMS 与中间件。

::github{repo="EdgeSecurityTeam/EHole"}

识别 Web 资产的 CMS 与组件指纹，辅助筛选后续测试目标。

::github{repo="Tuhinshubhra/CMSeeK"}

识别站点 CMS，并按支持的 CMS 类型执行信息收集与基础检查。

### URLs and content discovery

::github{repo="projectdiscovery/urlfinder"}

从被动数据源汇总目标相关 URL，补充历史页面与接口线索。

::github{repo="lc/gau"}

从 Wayback、Common Crawl 等来源收集历史 URL，扩展接口与参数线索。

::github{repo="ffuf/ffuf"}

以字典替换 HTTP 请求中的指定位置，用于目录、参数和虚拟主机发现。

::github{repo="epi052/feroxbuster"}

递归发现 Web 目录与文件，帮助梳理隐藏内容和访问路径。

::github{repo="maurosoria/dirsearch"}

基于字典枚举 Web 目录与文件，发现常见入口及暴露资源。

::github{repo="OJ/gobuster"}

通过不同模式枚举目录、DNS 子域与虚拟主机。

## Web Testing & Exploitation

- 扫描、验证并复现授权范围内的 Web 漏洞，结合靶场和 CTF 教程练习。
- Scan, validate, and reproduce authorized web vulnerabilities; practice with labs and CTF tutorials.

### Crawling and scanning

::github{repo="projectdiscovery/katana"}

抓取页面、链接和 JavaScript 中的接口线索，支持无头浏览器模式。

::github{repo="projectdiscovery/nuclei"}

依据模板执行漏洞与配置检查，适合接入批量验证流水线。

::github{repo="zaproxy/zaproxy"}

提供拦截代理、爬虫及被动与主动扫描，可用于 Web 应用安全测试。

::github{repo="wpscanteam/wpscan"}

枚举 WordPress 核心、主题和插件信息，并关联已知漏洞线索。

::github{repo="projectdiscovery/interactsh"}

接收 DNS、HTTP 等带外回连，辅助验证无法直接观察响应的问题。

### JavaScript and API discovery

::github{repo="denandz/sourcemapper"}

利用公开的 JavaScript source map 还原源码结构，辅助接口和逻辑分析。

::github{repo="GerbenJavado/LinkFinder"}

从 JavaScript 中提取端点与 URL，辅助发现隐藏接口。

::github{repo="BishopFox/jsluice"}

解析 JavaScript 中的 URL、路径与敏感信息线索，辅助梳理接口。

### Parameter discovery

::github{repo="s0md3v/Arjun"}

探测 HTTP 接口接受的隐藏参数，补全后续测试输入。

::github{repo="devanshbatham/ParamSpider"}

从历史 URL 数据中提取带参数的地址，整理可测试的接口线索。

::github{repo="Sh1Yo/x8"}

通过响应差异探测隐藏的 HTTP 参数与请求头。

### Authorized validation

::github{repo="sqlmapproject/sqlmap"}

自动检测和验证 SQL 注入，辅助确认数据库类型与注入条件。

::github{repo="hahwul/dalfox"}

分析参数与页面响应，检测并辅助验证反射型、DOM 和盲 XSS。

::github{repo="commixproject/commix"}

检测与验证命令注入，辅助定位请求输入到系统命令的执行路径。

::github{repo="ticarpi/jwt_tool"}

解析、修改和测试 JWT，检查签名验证及常见令牌配置问题。

::github{repo="frohoff/ysoserial"}

生成 Java 反序列化测试载荷，用于研究和验证已有利用链。

::github{repo="pwntester/ysoserial.net"}

生成 .NET 反序列化测试载荷，辅助验证相关组件与利用条件。

::github{repo="SummerSec/ShiroAttack2"}

检测和验证 Apache Shiro rememberMe 相关反序列化风险。

### Labs and learning

::github{repo="vulhub/vulhub"}

基于 Docker Compose 的预构建漏洞环境，用于本地复现和验证。

::github{repo="ProbiusOfficial/Hello-CTF"}

面向初学者的中文 CTF 教程；除 Web 外，也覆盖其他 CTF 方向。

## Automation & SDET

- 自动化 Web、桌面与移动端操作，并保留可靠证据。
- Automate browser, desktop, and mobile workflows with reliable evidence.

### Browser automation

::github{repo="microsoft/playwright"}

自动控制 Chromium、Firefox 与 WebKit，完成网页交互、断言和失败取证。

### Mobile and desktop automation

::github{repo="appium/appium"}

通过驱动执行移动端 App 的 UI 操作与自动化测试。

::github{repo="openatx/uiautomator2"}

通过 Android 控件层级定位元素，执行点击、输入、手势与状态检查。

::github{repo="AirtestProject/Airtest"}

通过图像识别和设备控制编写跨平台 UI 自动化脚本，适合游戏等界面场景。

::github{repo="pywinauto/pywinauto"}

定位并操作 Windows 桌面控件，用于重复操作和桌面自动化测试。

::github{repo="robotframework/robotframework"}

以关键字组织测试和 RPA 流程，可扩展库并输出执行日志与报告。

## Mobile AppSec & Privacy

- 分析移动端与客户端 App、设备、接口、流量与隐私合规风险。
- Inspect mobile and client apps, devices, APIs, traffic, and privacy compliance risks.

### App inspection

::github{repo="skylot/jadx"}

将 Android DEX 或 APK 反编译为可读代码，辅助分析接口调用和业务逻辑。

::github{repo="iBotPeaches/Apktool"}

解包 APK 的资源、Manifest 与 smali，并支持修改后重新打包。

::github{repo="MobSF/Mobile-Security-Framework-MobSF"}

集成移动应用静态与动态分析，汇总权限、组件、网络及安全风险。

::github{repo="wux1an/wxapkg"}

解包微信小程序 wxapkg 文件，提取代码与资源供后续分析。

### Dynamic analysis

::github{repo="frida/frida"}

对运行中的进程执行动态插桩，观察函数调用、参数与应用行为。

::github{repo="sensepost/objection"}

基于 Frida 提供交互式移动应用分析，辅助检查存储、运行环境与调用行为。

### Client and binary analysis

::github{repo="morluto/rea"}

从 App 行为深入到原生二进制的逆向工程工具，也适用于客户端分析。

### Automated app traversal

::github{repo="zgsfsec/Full-Chain-Sentinel-System"}

接入安卓或 iOS 测试设备，结合设备操作、流量采集和 Agent 执行移动端安全测试。

::github{repo="appium/appium"}

用于编写 App 页面遍历与操作回放脚本，为接口测绘和隐私行为采集提供操作驱动。

::github{repo="openatx/uiautomator2"}

用于编写 Android 页面遍历脚本，复现触发网络请求的操作路径。

### Traffic collection

::github{repo="mitmproxy/mitmproxy"}

捕获和解析测试 App 的 HTTP/HTTPS 请求，用脚本关联页面操作与外发流量。

## Traffic & Evidence

- 抓取、重放、检索和保存 HTTP 流量，并解析、转换证据中的数据。
- Capture, replay, inspect, and preserve HTTP traffic; decode and transform evidence data.

### Proxy and replay

::github{repo="mitmproxy/mitmproxy"}

可脚本化的 HTTP/HTTPS 拦截代理，用于抓包、改包、重放与流量分析。

::github{repo="projectdiscovery/proxify"}

通过命令行代理记录 HTTP/HTTPS 流量，便于接入自动化处理流程。

### Browser evidence

::github{repo="microsoft/playwright"}

保存截图、执行轨迹和网络记录，辅助复现浏览器操作与请求行为。

### Data decoding and transformation

::github{repo="KUMAKAIHA/CyberChef_Chinese"}

CyberChef 的中文翻译分支，用于编解码、密码学操作和数据转换。

::github{repo="Leon406/ToolsFx"}

跨平台密码学工具箱，涵盖编解码、加解密、哈希、签名与 CTF 辅助。

## AI Agents & MCP

- 用模型、工具、MCP 与 Agent 编排复杂任务。
- Orchestrate models, tools, MCP servers, and multi-step agents.

### Security agents

::github{repo="zgsfsec/Full-Chain-Sentinel-System"}

参考安全 Agent 的工具调用、MCP 接入与多任务编排设计。

::github{repo="aliasrobotics/cai"}

面向网络安全任务的 Agent 框架，用于组合模型、工具和测试流程。

::github{repo="GreyDGL/PentestGPT"}

以大语言模型辅助规划渗透测试步骤、分析工具结果并组织任务上下文。

::github{repo="Netw0rkNoob/VulnClaw"}

副 List：参考安全 Agent 的 MCP 工具接入与 Skill 编排；Home List 为 Security Engineering & SOAR。

### Agent and browser frameworks

::github{repo="langchain-ai/langgraph"}

通过状态图组织 Agent 与工作流，管理分支、持久化和人工介入。

::github{repo="crewAIInc/crewAI"}

按角色、任务和流程组织多个 Agent 协作，编排模型与工具调用。

::github{repo="browser-use/browser-use"}

将浏览器页面和交互能力接入 Agent，用自然语言驱动网页操作。

::github{repo="browserbase/stagehand"}

结合自然语言与浏览器脚本执行网页操作、观察和结构化信息提取。

::github{repo="NousResearch/hermes-agent"}

随使用而成长的 Agent 框架，可研究持续学习与经验积累机制。

### Skills and methodology

::github{repo="HughYau/qiushi-skill"}

将实践哲学与方法论整理成 Agent Skill，强调先调查再回答。

::github{repo="QingYunA/answer-me-with-html"}

让 Agent 用单页 HTML 呈现复杂回答的可视化输出工具。

### Agent configuration and management

::github{repo="yynxxxxx/Codex-X"}

可视化管理 Codex 配置、Provider、会话、Skills 与 MCP。

::github{repo="farion1231/cc-switch"}

跨平台管理多种编程 Agent 的 Provider 与接口配置。

### Ecosystem resources

::github{repo="deepseek-ai/awesome-deepseek-agent"}

DeepSeek Agent 生态的资源索引，用于按需发现框架与应用。

### MCP foundations

::github{repo="modelcontextprotocol/servers"}

收集 MCP 服务实现与示例，参考外部工具和数据源的接入方式。

::github{repo="modelcontextprotocol/python-sdk"}

使用 Python 编写 MCP 客户端与服务端，暴露工具、资源和提示词。

::github{repo="modelcontextprotocol/typescript-sdk"}

使用 TypeScript 编写 MCP 客户端与服务端，集成工具和外部数据。

## Network & Connectivity

- 代理客户端、订阅资源、节点评测与内网穿透。
- Proxy clients, subscription resources, node reviews, and network tunnels.

### Proxy clients

::github{repo="clash-verge-rev/clash-verge-rev"}

基于 Tauri 的跨平台 GUI 代理客户端，支持 Windows、macOS 与 Linux。

### Proxy resources and reviews

::github{repo="029danio/fly"}

机场推荐与 VPN 节点评测资料。

::github{repo="crossxx-labs/free-proxy"}

免费 Clash 订阅与多种协议的代理节点资源。

### Network tunnels

::github{repo="Lolia-FRP/lolia-frp"}

提供一键启动流程的 LoliaFRP 内网穿透工具。

## Development & Productivity

- 桌面效率工具、博客主题与可复用的音视频开发组件。
- Desktop utilities, blog themes, and reusable audio/video development components.

### Desktop utilities

::github{repo="microsoft/PowerToys"}

微软 Windows 效率与定制化工具集。

::github{repo="AugSakura/Dasktop"}

通过可移动、可调整大小的 Box 整理桌面文件，并保留原始路径和打开方式。

### Site themes

::github{repo="CaiJimmy/hugo-theme-stack"}

卡片风格的 Hugo 博客主题。

### Media components

::github{repo="ZLMediaKit/ZLMediaKit"}

支持 WebRTC、RTSP、RTMP、HLS 等协议的 C++ 流媒体服务端与客户端框架。

::github{repo="index-tts/index-tts"}

可控、高效的零样本文本转语音系统，可作为语音功能组件。

## Research & Cases

- 研究闭源产品、论文、停更项目与架构案例，并收集科研辅助工具。
- Study closed-source products, papers, retired projects, and architectures; collect research tools.

### Research results and verification

::github{repo="xuyao-zhang/A25-12-10-exact-28"}

二进制恒权码界的计算机辅助证明项目，包含完整验证包。

### Research tools

::github{repo="Asa12138/micro-tools"}

科研工具箱，提供影响因子查询、投稿辅助与科研英语训练。

### Closed-source case

ARTEX 已停止公开更新并转为闭源。现只保留其 Planner、Worker、双图状态与审批流程作为架构案例。

不要把非 GitHub 链接塞进 List，也不要信任来路不明的镜像或下载站。

### Discontinued or reference-only

以下项目适合阅读实现、复现历史行为或比较设计，不作为新任务的默认依赖。

::github{repo="TideSec/Tide"}

综合安全测试平台，参考信息收集、漏洞检测与任务管理的集成设计。

::github{repo="0x727/ShuiZe_0x727"}

自动化信息收集工具，串联域名资产枚举、指纹识别与常见风险检查。

::github{repo="SummerSec/SpringBootExploit"}

围绕 Spring Boot Actuator 等暴露入口组织检测与验证，供专项研究参考。

::github{repo="fullhunt/log4j-scan"}

针对 Log4Shell 的扫描工具，可参考请求构造与带外回连验证流程。

::github{repo="0xn0ne/WeblogicScanner"}

针对 WebLogic 已知漏洞的扫描工具，供理解检测逻辑与历史复现参考。

::github{repo="tomnomnom/assetfinder"}

从多个外部来源收集目标相关域名和子域名，参考被动资产枚举实现。

::github{repo="tomnomnom/waybackurls"}

从 Wayback Machine 提取历史 URL，补充页面与接口线索。

::github{repo="jaeles-project/gospider"}

抓取页面链接、JavaScript 与相关资源，参考轻量爬虫的实现。

::github{repo="Threezh1/JSFinder"}

从 JavaScript 文件中提取 URL 和子域名，辅助梳理前端接口。

::github{repo="s0md3v/XSStrike"}

结合参数分析与载荷测试检测 XSS，供学习检测和上下文处理思路。

## Inbox

- 新 Star 的临时入口，每周分拣一次。
- Temporary entry for new stars before weekly triage.

新仓库先进入 Inbox，不直接加入主 List。

每周完成三个判断：

1. 明确第一用途，再选择 Home List。
2. 只在第二个用途会在近期真实使用时，追加副 List。
3. 没有验证计划或使用场景时，取消 Star。
