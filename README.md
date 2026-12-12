# TrustMail-TG

[简体中文](README.md) | [English](README_EN.md)

<p align="left">
  <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" />
  <img src="https://img.shields.io/badge/Cost-%240%20%2F%20Month-16A34A.svg" alt="Cost: $0/Month" />
  <img src="https://img.shields.io/badge/Frontend-Telegram%20Bot%20UI-26A5E4.svg?logo=telegram&logoColor=white" alt="Frontend: Telegram Bot UI" />
  <img src="https://img.shields.io/badge/Backend-No%20Server%20%2F%20Serverless-success.svg" alt="No Backend Server" />
  <img src="https://img.shields.io/badge/Runtime-Google%20Apps%20Script%20V8-4285F4.svg?logo=google&logoColor=white" alt="Google Apps Script V8" />
  <img src="https://img.shields.io/badge/Relay-Cloudflare%20Workers%20%26%20Email-F38020.svg?logo=cloudflare&logoColor=white" alt="Cloudflare Workers and Email Routing" />
  <img src="https://img.shields.io/badge/SMTP-SMTP2GO%20Free%20Tier-0EA5E9.svg" alt="SMTP2GO" />
  <img src="https://img.shields.io/badge/Privacy-100%25%20Self--Hosted-16A34A.svg" alt="Privacy: 100% Self-Hosted" />
</p>

## 项目简介

> **使用 Cloudflare Email Routing 将域名邮箱转发到 Gmail 后，能正常收信，却无法直接使用原域名邮箱回复客户？**
>
> 想象一下：客户通过官网的 `support@yourdomain.com` 联系你，收到回复时，发件人却显示为一个陌生的 `zhangsan123@gmail.com`。
>
> 这不仅容易让客户产生困惑，也会影响企业或个人网站的专业形象，降低客户对邮件真实性的信任。
>
> **本项目希望解决的，正是域名邮箱的统一收发与移动端客服管理问题。**
>
> 通过整合 **Cloudflare Email Routing、SMTP2GO、Gmail、Google Apps Script、Cloudflare Workers 和 Telegram**，搭建一套免费的多域名邮箱管理与 Telegram 移动客服系统。

### 核心功能

#### 1. 多域名邮箱统一收发

利用 Cloudflare Email Routing + SMTP2GO + Gmail，实现多个不同域名邮箱的统一管理。

- **集中收信：** 多个网站的域名邮箱统一转发至一个 Gmail 邮箱，无需分别登录多个邮箱。
- **官方身份回信：** 支持在 Gmail 中选择对应的域名邮箱作为发件地址，例如 `support@yourdomain.com`，让客户收到的邮件仍然显示为网站官方邮箱。
- **多域名管理：** 一套系统管理多个网站的客服邮箱，减少重复配置和日常维护工作。

#### 2. Telegram 移动客服工作台

通过 Google Apps Script + Cloudflare Workers 接入 Telegram，将邮箱管理功能延伸到手机端。

- **邮件自动巡检：** 定时检查各域名邮箱的新邮件，并推送至 Telegram，无需时刻打开 Gmail。
- **快捷模板回复：** 支持通过 Telegram 按钮一键发送预设内容，例如报价信息、业务介绍和常用引导话术。
- **双向自动翻译：** 内置中文识别机制，默认将外语邮件翻译成中文；回复时根据客户来信语种自动切换对应语言。
- **语言自定义：** 支持通过顶部变量配置工作语言和回复语言，适应不同语言的客服场景。
- **邮件管理：** 支持在 Telegram 中一键标记垃圾邮件（移入垃圾箱）或归档已处理邮件。

#### 3. 邮件状态管理与发送回执

不仅要能收到邮件，更要确保每一封客户询单都得到妥善处理。

- **防重复推送：** 已推送的邮件不会反复通知，避免 Telegram 消息刷屏。
- **未处理状态保留：** 在 Telegram 中尚未处理的邮件，在 Gmail 中依然保留未读状态，方便后续跟进。
- **回复状态查询：** 随时通过 Telegram 按钮查询邮件是否已经回复。
- **发送结果反馈：** 每次发送邮件后，Telegram 都会明确提示发送成功或失败，避免因发送异常而遗漏客户。

### 项目目标

**一个 Gmail 管理多个域名邮箱，一个 Telegram 管理日常客服。**

无需购买独立企业邮箱，也不必频繁切换邮箱账号，就能建立一套集邮件收发、快捷回复、自动翻译和邮件状态管理于一体的轻量级客服工作台。



![TrustMail-TG Preview](docs/preview.svg)

---

## 为什么做这个项目？（核心痛点对比）

很多独立开发者用过 `Cloudflare Email Routing + Gmail` 免费收邮件，但很快会遇到一个致命尴尬：**收件能显示 `support@yourdomain.com`，可一旦在 Gmail 里点回复，发出去的发件人却变成了你个人的 `xxx@gmail.com`！** 客户看到个人 Gmail 瞬间缺乏信任感，而为每个独立域名购买企业邮箱或工单 SaaS 又成本高昂。

**TrustMail-TG** 用全套免费生态彻底打通闭环：

| 方案对比 | 仅用 CF + Gmail（常见半成品） | 阶段一：CF + Gmail + SMTP2GO | 阶段二：完整版 TrustMail-TG（再挂 TG 钩子） |
| :--- | :--- | :--- | :--- |
| **域名邮箱收件** | ✅ 免费接收 | ✅ 免费接收 | ✅ 免费接收（自动按站点贴标签） |
| **用自己域名邮箱回信** | ❌ 暴露 `@gmail.com`，客户缺乏信任 | ✅ **真正以 `support@domain.com` 回信** | ✅ 自动匹配对应站点域名别名与 HTML 签名 |
| **定时自动查信提醒** | ❌ 需手动刷 Gmail | ❌ 需手动刷 Gmail | ✅ **每 15/30 分钟自动扫描推卡片到 TG** |
| **多语言自动双向翻译** | ❌ 手动复制翻译 | ❌ 手动复制翻译 | ✅ **外语自动译中文看，中文回复自动译英文发** |
| **移动端快捷处理** | ❌ 只能在邮箱里操作 | ❌ 只能在邮箱里操作 | ✅ **TG 一键发模板 / 回复 / 查状态 / 拉黑 / 归档** |
| **月度服务器/软件成本** | $0 | **$0** | **$0（零服务器、零第三方数据库）** |

> 💡 **两阶段按需使用**：即使你暂时不想折腾 Telegram 机器人，只做完本文的**第一阶段（第 1~3 步）**，就已经能免费在 Gmail 里用自己的域名邮箱正常收发回信了；做好**第二阶段（第 4~7 步）**，再获得完整的 TG 自动化客服台。

---

## 🌟 实战应用案例（Author's Live Case）

本项目最初正是为了解决作者自己独立站的海外客服痛点而开发，目前已在生产环境长期稳定运行：

* **[MockAddress.com](https://mockaddress.com)**：在线免费生成全球最真实的地址工具，支持生成美国、中国香港、日本、英国、新加坡、中国台湾、加拿大、澳大利亚等多个国家与地区的真实地址信息，并支持在线卫星地图与街景照片实时验证（其官方客服邮箱 `support@mockaddress.com` 已全面接入本系统自动化管理）。

<img width="1397" height="913" alt="MockAddress.com 在线免费生成全球真实地址与卫星地图验证界面" src="https://github.com/user-attachments/assets/8e0de714-c3d6-4e12-b17f-a4c551924179" />


---

## 项目优点

- **真正 $0 服务器与数据库成本**：全链路基于 Cloudflare（Email Routing + Workers 免费版）、SMTP2GO（免费版每月 1,000 封）、Gmail 与 Google Apps Script 免费生态运行，无需购买 VPS，也无需部署或维护数据库。
- **100% 隐私自托管**：邮件原文、客户邮箱、工单状态和密钥全部留在你自己的 Gmail 与 GAS `ScriptProperties` 中，不经过任何第三方客服 SaaS 或他人中转服务器（Worker 仅做无状态请求透传）。
- **建立客户信任的品牌回信闭环**：根据 Gmail 标签自动区分站点；回信时自动匹配对应站点的 `support@domain.com` 别名、显示名称和品牌 HTML 签名，并经 SMTP2GO（DKIM + SPF 认证）发信，不易进垃圾箱。
- **智能语言识别与中英双向无缝回复**：中文来信原文展示、原样回复；外语来信自动翻成中文推送到 TG，你在 Telegram 里直接用中文输入回复，系统自动翻成自然英文发回客户。
- **内置一键快捷模板（如邀请客户来 TG）**：点击按钮即可用当前站点域名邮箱发送预设中/英文引导模板，并支持在源码顶部自定义话术或扩展多模板按钮。
- **Cloudflare Worker 10ms 异步中转（告别卡顿）**：由 Worker 先向 Telegram 返回标准 `200 OK`，再在后台消化 GAS 的 `302` 重定向，彻底消除 Telegram Webhook 重试风暴与按钮卡顿。
- **保留 Gmail 未读直至处理完结 + 严格防重状态机**：
  - 仅推送通知或仅发送「邀请来 TG」模板时，Gmail **始终保持未读**；只有正式回复、标为垃圾（拉黑）或归档后才标为已读；
  - 内置扫描抢占锁、发信前 `sending` 状态锁、异常转 `uncertain` 人工核实态、14 天工单留存与去重保护，杜绝重复发信；
  - TG 卡片支持原地修改状态文字与按钮（已回复工单禁止再标垃圾），避免误操作。

---

## 项目缺点与局限

为了方便你评估是否适合自己的业务，以下是本项目的已知局限：

1. **非毫秒级实时推送**：收件扫描依赖 GAS 定时触发器（默认每 15 分钟一次，也可一键改为每 30 分钟或 5 分钟），客户发信到 TG 收到卡片存在分钟级延迟，不适合要求秒级响应的在线即时聊天（Live Chat）场景。
2. **受限于免费平台配额与存储上限**：
   - **Gmail / GAS 配额**：普通个人 Gmail 账号通过脚本发信通常有约 100 封/天的限制，且受限于 GAS 翻译配额、单次运行 6 分钟上限及 `ScriptProperties` 存储容量（因此系统默认保留 14 天工单、去重记录上限 1,500 条）；
   - **SMTP2GO 免费配额**：免费套餐上限为每月 1,000 封发信，适合中小独立站；高并发或大流量站点需升级付费套餐或替换其他 SMTP 服务（如 Resend / Brevo / Amazon SES）。
3. **附件与复杂富文本能力有限**：TG 卡片可列出附件数量与文件名，并支持对纯 HTML 邮件提取文本兜底，但无法直接在 Telegram 里下载/预览大附件，也无法在 TG 回复中直接附带文件发送；超长邮件或纯截图咨询仍需回 Gmail 原件查看处理。
4. **单客服/单兵作战定位**：专为个人开发者或小团队共用一个运维窗口打造，不具备多客服坐席抢单分配、内部转单、SLA 统计报表等重型商业工单系统功能。
5. **首次配置链路较长**：需要依次串联 Cloudflare 域名邮箱路由、SMTP2GO DNS 验证、Gmail 别名与过滤器、GAS 部署与 Cloudflare Worker 五个环节，首次搭建大约需要 20~30 分钟耐心按文档操作。
6. **轻量启发式语言判断**：中英文识别基于汉字特征阈值；遇到极少数“中文打招呼 + 大段英文正文”的混合来信时，可能会触发中文分支处理，如有需要可按源码注释自行调高判断阈值。

---

## 目录

- [为什么做这个项目？（核心痛点对比）](#为什么做这个项目核心痛点对比)
- [🌟 实战应用案例（Author's Live Case）](#-实战应用案例authors-live-case)
- [项目优点](#项目优点)
- [项目缺点与局限](#项目缺点与局限)
- [系统架构与邮件流向](#系统架构与邮件流向)
- [部署前准备](#部署前准备)
- [阶段一：0 元搞定 Gmail 真域名邮箱收发（独立可用）](#阶段一0-元搞定-gmail-真域名邮箱收发独立可用)
  - [第一步：Cloudflare 域名邮箱收件设置（Email Routing）](#第一步cloudflare-域名邮箱收件设置email-routing)
  - [第二步：SMTP2GO 接入 Cloudflare 托管域名（发件配置）](#第二步smtp2go-接入-cloudflare-托管域名发件配置)
  - [第三步：Gmail 发件别名与标签过滤器设置](#第三步gmail-发件别名与标签过滤器设置)
- [阶段二：挂载 Telegram 自动化客服钩子](#阶段二挂载-telegram-自动化客服钩子)
  - [第四步：创建 Telegram 机器人并获取 ID](#第四步创建-telegram-机器人并获取-id)
  - [第五步：部署 Google Apps Script (GAS)](#第五步部署-google-apps-script-gas)
  - [第六步：部署 Cloudflare Worker 中转（解决 302 卡顿）](#第六步部署-cloudflare-worker-中转解决-302-卡顿)
  - [第七步：回填中转网址并启动定时巡检](#第七步回填中转网址并启动定时巡检)
- [自定义模板与提示语（修改邀请来 TG 文案）](#自定义模板与提示语修改邀请来-tg-文案)
- [日常运营操作说明](#日常运营操作说明)
- [常见问题排查](#常见问题排查)
- [开源前隐私自查清单](#开源前隐私自查清单)
- [License](#license)

---

## 系统架构与邮件流向

```text
  客户发信至 support@site-a.com
                │
                ▼  (MX 解析至 Cloudflare)
┌───────────────────────────────┐
│  Cloudflare Email Routing     │  免费域名邮箱路由转发至主 Gmail
└───────────────┬───────────────┘
                ▼
┌───────────────────────────────┐     定时自动扫描        ┌──────────────────────────┐
│  Gmail 收件箱 (按规则自动贴标签) │ ◄────────────────── │ Google Apps Script (GAS) │
│  • 回复时通过 SMTP2GO 别名发出 │ ──────────────────► │ • 翻译 / 推送卡片        │
└───────────────────────────────┘   保留未读直至处理完    └────────────┬─────────────┘
                ▲                                                    │
                │ 发件走 SMTP2GO (DKIM/SPF)                           │ 异步转发 / 回传状态
                │                                                    ▼
┌───────────────────────────────┐   Webhook POST       ┌──────────────────────────┐
│  Telegram 客户端 (运营操作卡片) │ ◄──────────────────► │ Cloudflare Worker 中转    │
└───────────────────────────────┘   10ms 直返 200 OK    │ 后台消化 GAS 302 重定向  │
                                                       └──────────────────────────┘
```

---

## 部署前准备

1. 1 个主 **Gmail 账号**（用来统一托管所有站点的收发邮件，并运行 GAS）；
2. 1 个或多个托管在 **Cloudflare DNS** 上的个人/项目域名（例如 `site-a.com`、`site-b.com`）；
3. 1 个免费的 **SMTP2GO 账号**（用于把你的域名邮箱配置成 Gmail 的合法发件服务器，让回复不再暴露 `@gmail.com`）；
4. 1 个 **Telegram 账号**（若只做阶段一可不需要）。

---

## 阶段一：0 元搞定 Gmail 真域名邮箱收发（独立可用）

> 完成本阶段后，你已经可以在 **1 个免费 Gmail** 里接收所有域名邮箱来信，并**直接以 `support@yourdomain.com` 身份对外回信**。

### 第一步：Cloudflare 域名邮箱收件设置（Email Routing）

> 目标：让客户发给 `support@site-a.com` 的邮件自动进入你的主 Gmail 收件箱（每个域名都按此操作一遍）。

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)，点击你要接入的域名（例如 `site-a.com`）。
2. 在左侧菜单进入 **「电子邮件（Email）」** → **「电子邮件路由（Email Routing）」**。
3. **验证目标邮箱（主 Gmail）**：
   - 切到 **「目标地址（Destination addresses）」** 标签页 → 点击 **「添加目标地址」**；
   - 输入你的主 Gmail 地址（如 `your-main@gmail.com`）；
   - 打开 Gmail 查收 Cloudflare 发来的验证邮件并点击确认链接（多个域名可共用同一个已验证的目标 Gmail）。
4. **开启 Email Routing 并自动写入 DNS**：
   - 如果是首次开启，按页面引导点击 **「开始使用 / 启用电子邮件路由」**；
   - Cloudflare 会提示需要添加几条 **MX 记录** 和 **SPF TXT 记录**，直接点击 **「添加记录并启用」**（注意：如果域名之前配过其他邮箱服务商的 MX 记录，需要先清理旧 MX 记录避免冲突）。
5. **创建自定义收件地址**：
   - 切到 **「路由规则（Routing rules）」** → 在 **「自定义地址（Custom addresses）」** 点 **「创建地址」**：
     - **自定义地址**：填写 `support`（即 `support@site-a.com`）
     - **操作（Action）**：选择 **「发送到电子邮件（Send to an email）」**
     - **目标位置**：选择刚才验证好的 `your-main@gmail.com`
   - 点击 **「保存」**，确保状态显示为 **已启用（Active）**。
6. （可选测试）用另一个外部邮箱给 `support@site-a.com` 发一封测试信，确认你的主 Gmail 能正常收到。

---

### 第二步：SMTP2GO 接入 Cloudflare 托管域名（发件配置）

> 目标：彻底解决 `CF + Gmail` 只能收不能用域名发的问题，让 Gmail 以 `support@site-a.com` 身份回信且不进客户垃圾箱。  
> 提示：免费版 SMTP2GO 每月提供 1,000 封发信额度（支持配置多个已验证域名，具体域名数量上限以官网当前免费套餐为准）。如果你的站点较多或发信量更大，也可以无缝替换为 **Resend**、**Brevo** 或 **Amazon SES** 的 SMTP 凭据，后续配置方式完全一致。

#### 2.1 添加并验证发件域名

1. 注册并登录 [SMTP2GO 控制台](https://app.smtp2go.com/)。
2. 左侧菜单进入 **「Sending」** → **「Verified Senders」** → 切换到 **「Sender domains」** 标签页 → 点击 **「Add a sender domain」**。
3. 输入你的域名（例如 `site-a.com`）并提交。
4. SMTP2GO 会给出 **3 条 CNAME 记录**（分别是 `DKIM`、`Return-Path` 和可选的链接追踪记录）。
5. 回到 **Cloudflare Dashboard → 该域名的 DNS → 记录（Records）**，逐条添加这 3 条 CNAME 记录：
   - **类型**：`CNAME`
   - **名称 / 目标**：按 SMTP2GO 页面给出的值一字不差复制粘贴
   - **代理状态（Proxy status）**：⚠️ **必须关闭小黄云（设为「仅 DNS / DNS only」灰色云朵）**，否则验证无法通过！
6. 回到 SMTP2GO 点击 **「Verify」**，通常 1 分钟内全部变成绿色打勾即验证成功。
7. 若有多个域名（如 `site-b.com`），重复 2~6 步全部加入 Sender domains。

> **SPF 记录补充提醒**：因为第一步 Cloudflare Email Routing 已经自动生成了一条 `v=spf1 include:_spf.mx.cloudflare.net ~all` 的 TXT 记录，建议在 Cloudflare DNS 里把这条 SPF 记录合并加上 SMTP2GO 的包含项：  
> `v=spf1 include:_spf.mx.cloudflare.net include:spf.smtp2go.com ~all`

#### 2.2 创建 SMTP 发件账号（凭据）

1. 在 SMTP2GO 左侧进入 **「Sending」** → **「SMTP Users」** → 点击 **「Add SMTP user」**。
2. 设置一个 **Username**（例如 `support-relay`）和强 **Password**（保存好备用，所有站点可以共用这一组 SMTP 凭据，也可以按站点分别建）。
3. 记下 SMTP2GO 的服务器信息：
   - **SMTP 服务器**：`mail.smtp2go.com`
   - **端口**：`587`（推荐，选 TLS）或 `465`（选 SSL）

---

### 第三步：Gmail 发件别名与标签过滤器设置

#### 3.1 在 Gmail 添加「用这个地址发送邮件」别名

每个网站的客服邮箱（`support@site-a.com`、`support@site-b.com` 等）都需要执行一次：

1. 打开主 Gmail 网页版 → 右上角齿轮 **「查看所有设置」** → **「账号和导入（Accounts and Import）」**。
2. 找到 **「用这个地址发送邮件（Send mail as）」** → 点击 **「添加其他电子邮件地址」**。
3. **第一页填写**：
   - **名称**：填该站点对外显示的发件人名字（例如 `Site A Support`，需与脚本 `SITE_CONFIG` 一致）
   - **电子邮件地址**：`support@site-a.com`
   - **「视为别名（Treat as an alias）」**：保持勾选即可（若不勾选，Gmail 有时会在同邮箱回信时行为不同，客服转发场景保持默认勾选最稳）
   - 点击 **「下一步」**。
4. **第二页填写 SMTP 服务器**：
   - **SMTP 服务器**：`mail.smtp2go.com`
   - **端口**：`587`
   - **用户名**：第二步在 SMTP2GO 创建的 **SMTP Username**（注意：不是邮箱地址，是你自定义的那个用户名！）
   - **密码**：第二步在 SMTP2GO 设置的 **SMTP Password**
   - 加密方式选 **「使用 TLS 的安全连接（推荐）」**
   - 点击 **「添加账号」**。
5. **完成验证**：
   - Gmail 会向 `support@site-a.com` 发送一封验证邮件；
   - 由于第一步已经配好了 Cloudflare Email Routing，这封验证邮件会立刻出现在你的主 Gmail 收件箱中；
   - 打开邮件点击里面的确认链接（或把验证码填回弹窗），即可完成该别名验证！
6. （可选优化）在同一页找到 **「回复邮件时（When replying to a message）」**，建议勾选 **「使用收到邮件的地址回复（Reply from the same address the message was sent to）」**，这样在 Gmail 网页版手动回信时也会自动选用对应域名别名！

#### 3.2 创建 Gmail 标签与自动分类过滤器（关键）

阶段二的自动化脚本完全依赖 Gmail 标签来区分“这封邮件属于哪个网站、该用哪个域名别名回复”，务必确保**标签名与脚本 `SITE_CONFIG` 的键名完全一字不差**。

1. **新建标签**：
   - 在 Gmail 左侧菜单最下方点 **「创建新标签」**，依次创建站点标签（例如：`站点A`、`站点B`）。
2. **设置自动贴标签过滤器**：
   - 点击 Gmail 顶部搜索栏右侧的 **「显示搜索选项（滑块图标）」**。
   - **包含字词（Has the words）**（或收件人）：建议填写 `deliveredto:support@site-a.com OR to:support@site-a.com`（可兼容各类转发邮件头）。
   - 点击右下角 **「创建过滤器」**。
   - 勾选以下选项：
     - ☑️ **应用标签**：选择 **`站点A`**
     - ☑️ **绝不将其发送到垃圾邮件**（推荐勾选，防止正常客户咨询被误杀进垃圾箱导致漏扫）
     - ❌ **不要勾选**「标记为已读」（否则阶段二的脚本扫描不到未读邮件！）
     - ❌ 建议也不要勾选「跳过收件箱（归档）」，保留在收件箱方便你直观看到未处理来信。
   - 点击 **「创建过滤器」**（多个站点重复以上步骤分别绑定到对应标签）。

---

## 阶段二：挂载 Telegram 自动化客服钩子

> 完成本阶段后，系统会定时巡检上述所有域名邮箱的未读新邮件并推送到 Telegram，让你在 TG 中一键发模板、翻译回复、拉黑（标垃圾）或归档。

### 第四步：创建 Telegram 机器人并获取 ID

1. **创建内部运维机器人**：
   - 在 Telegram 搜索 `@BotFather`，发送 `/newbot`，按提示设置名称和用户名（例如 `my_ops_support_bot`）。
   - 保存生成的 **`BOT_TOKEN`**（格式如 `123456789:ABCdef...`）。
   - （可选）若需要通过模板邀请客户联系另一个客服 TG 机器人或你的客服个人号，记住对应的用户名。
2. **激活机器人对话**：
   - 点开 `@BotFather` 给你的机器人链接，点击底部 **「Start」**（发送 `/start`），否则机器人无权给你发私信。
3. **获取个人数字 `CHAT_ID`**：
   - 搜索 `@userinfobot` 或 `@getidsbot` 发任意消息，记下纯数字 **`Id`**（例如 `987654321`）。

---

### 第五步：部署 Google Apps Script (GAS)

#### 5.1 新建项目并开启 V8 运行时

1. 打开 [Google Apps Script](https://script.google.com/)，点击 **「新建项目」**。
2. 点击左侧齿轮 **「项目设置」** → 勾选 **「在编辑器中显示“appsscript.json”清单文件」**。
3. 切回 **「编辑器」**，打开 `appsscript.json`，粘贴仓库内 `gas/appsscript.json` 的内容（脚本使用了 Unicode 正则 `\p{L}` 与 `\p{Script=Han}`，必须开启 V8）：
   ```json
   {
     "timeZone": "Asia/Shanghai",
     "dependencies": {},
     "exceptionLogging": "STACKDRIVER",
     "runtimeVersion": "V8",
     "webapp": {
       "executeAs": "USER_DEPLOYING",
       "access": "ANYONE_ANONYMOUS"
     }
   }
   ```

#### 5.2 填入脚本代码并核对基础配置

将仓库内 `gas/Code.gs` 完整粘贴进 `代码.gs`，核对修改顶部配置：

```javascript
// 1. Gmail 标签名（对象键）必须与 3.2 步创建的标签一字不差
const SITE_CONFIG = {
  '站点A': { email: 'support@site-a.com', name: 'Site A Support', avatar: '' },
  '站点B': { email: 'support@site-b.com', name: 'Site B Support', avatar: '' }
};

// 2. 机器人用户名（不含 @）
const OPS_BOT_USERNAME = 'your_ops_bot';
const CUSTOMER_BOT_USERNAME = 'your_customer_bot';

// 3. 己方发件人列表（主 Gmail + 所有已验证别名，防止自己回信触发通知）
const OWN_SENDERS = [
  'your-main@gmail.com',
  'support@site-a.com',
  'support@site-b.com'
];
```

按 `Ctrl + S` 保存。

#### 5.3 配置脚本属性（Script Properties）

> 所有密钥仅从脚本属性读取，不要写死在代码中。

打开左侧齿轮 **「项目设置」** → 底部 **「脚本属性」** → 添加以下 3 项：

| 属性名 | 填写值 | 说明 |
| :--- | :--- | :--- |
| `BOT_TOKEN` | `123456789:ABCdef...` | 内部运维机器人的 Token |
| `CHAT_ID` | `987654321` | 你的个人 Telegram 数字 ID |
| `WEBHOOK_SECRET` | 自定义随机字母数字串 | 例如 `my_secret_2026_xK9p`，用于保护 Webhook |

#### 5.4 首次运行授权并检验配置

在顶部函数下拉栏依次选择并点击 **「运行」**（首次需完成 Google 账号授权）：
1. 运行 `verifyBotIdentity`：确认 `BOT_TOKEN` 匹配 `OPS_BOT_USERNAME`；
2. 运行 `verifyGmailAliases`：确认 `SITE_CONFIG` 中所有邮箱均已在 Gmail「Send mail as」验证可用。

#### 5.5 部署为 Web App

1. 点击右上角 **「部署」** → **「新建部署」** → 类型选 **「Web 应用」**。
2. **执行身份**：选 **「我（Me）」**；**谁可以访问**：选 **「所有人（Anyone）」**。
3. 点击 **「部署」**，复制生成好的 **Web 应用网址**（以 `/exec` 结尾）。

> ⚠️ **版本更新提示**：每次修改 `Code.gs` 保存后，必须通过 **「部署」→「管理部署」→ 编辑 → 版本选择「新版本」→「部署」** 发布，线上接口才会生效。

---

### 第六步：部署 Cloudflare Worker 中转（解决 302 卡顿）

> **为什么需要这一步？** GAS Web App 固定返回 `302` 跳转，而 Telegram Webhook 不跟随 `302` 跳转，会导致 Telegram 误判失败并反复重试、卡顿队列。用免费 Cloudflare Worker 中转可让 Telegram 在 10 毫秒内收到标准 `200 OK`。

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → 左侧 **「Workers 和 Pages」** → **「创建」** → **「从 Hello World 开始」** → 起名（如 `tg-gmail-relay`）→ **「部署」**。
2. 点 **「编辑代码」**，清空默认代码，粘贴仓库内 `worker/worker.js`（将 `gasUrl` 里的 `REPLACE_WITH_YOUR_GAS_DEPLOYMENT_ID` 替换成你 5.5 步拿到的真实部署 ID）：

```javascript
export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') {
      return new Response('ok', { status: 200 });
    }

    const reqUrl = new URL(request.url);
    const key = reqUrl.searchParams.get('key') || '';
    const gasUrl =
      'https://script.google.com/macros/s/REPLACE_WITH_YOUR_GAS_DEPLOYMENT_ID/exec?key=' +
      encodeURIComponent(key);

    const body = await request.text();

    ctx.waitUntil(
      fetch(gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        redirect: 'follow',
      }).catch(() => {})
    );

    return new Response('ok', { status: 200 });
  },
};
```

3. 点击右上角 **「部署」**。
4. 返回 Worker 详情页，复制顶部公网地址（例如 `https://tg-gmail-relay.your-subdomain.workers.dev`，末尾不带斜杠）。

> **技术原理说明：为什么代码里显式写了 `redirect: 'follow'`？**
> 1. **GAS Web App 的 `302` 机制**：Google Apps Script 在执行完 `doPost(e)` 后，并不会直接对 `script.google.com/macros/s/.../exec` 返回 `200 OK`，而是固定返回一条 `HTTP 302 Found`，把响应体重定向到临时域名 `script.googleusercontent.com/macros/echo?...` 上。
> 2. **Telegram 的限制**：Telegram Webhook 服务器出于安全与性能考虑，**严格不跟随任何 `3xx` 重定向**。如果让 Telegram 直连 GAS，它会把 `302` 判定为投递失败，随后每 70~110 秒反复重发旧事件，导致回调按钮报 `query is too old` 或新消息排队卡死。
> 3. **`redirect: 'follow'` 的作用**：虽然标准 `fetch()` 默认行为就是跟随重定向，但在 Worker 后台异步任务 `ctx.waitUntil(fetch(...))` 中**显式写明 `redirect: 'follow'`** 有三重好处：
>    - 明确告诉运行环境由 Worker 替 Telegram 完整走完 `script.google.com (302)` → `script.googleusercontent.com (200 ok)` 的重定向链路；
>    - 避免部分边缘运行时或未来重构时误改为 `'manual'` 导致无法消费最终响应；
>    - 作为自文档化代码，让后续维护者一眼看懂“Worker 不仅负责 10ms 秒回 Telegram `200 OK`，也负责把 GAS 的 `302` 跳转在后台消化完毕”。

---

### 第七步：回填中转网址并启动定时巡检

1. 回到 **Google Apps Script → 项目设置 → 脚本属性**。
2. 新增（或修改）脚本属性：
   - 属性名：`WEBHOOK_PROXY_URL`
   - 值：填入第六步拿到的 Cloudflare Worker 网址（`https://tg-gmail-relay.your-subdomain.workers.dev`）
   - 点击 **「保存脚本属性」**。（注：脚本同时也兼容读取 `WEB_APP_EXEC_URL` 作为后备地址，日常统一填 `WEBHOOK_PROXY_URL` 最清晰）
3. 回到 **「编辑器」**，依次手动运行：
   - `setTelegramWebhook`：向 Telegram 注册 Worker Webhook 并自动清理积压队列；
   - `installFifteenMinuteTrigger`：安装每 15 分钟自动扫描新邮件的定时触发器。（💡 如需改成**每 30 分钟**或**每 5 分钟**巡检，只需在 `Code.gs` 最底部该函数里把 `.everyMinutes(15)` 改为 `.everyMinutes(30)` 或 `.everyMinutes(5)` 后重新运行一次即可，注意 Google 触发器仅支持 `1 / 5 / 10 / 15 / 30` 分钟档位。）
4. 浏览器打开 `https://api.telegram.org/bot<你的BOT_TOKEN>/getWebhookInfo`，看到 `url` 是 Worker 地址、`pending_update_count` 为 `0` 且无错误提示即上线成功！

---

## 自定义模板与提示语（修改邀请来 TG 文案）

你可以直接在 `gas/Code.gs` 顶部修改一键模板文案与引导链接，无需改动任何核心逻辑：

### 1. 修改引导链接目标（机器人 / 客服个人号 / 群组）

在脚本第 26 行与第 50 行附近：

```javascript
// 方式 A：引导到客户侧 Telegram 机器人（默认）
const CUSTOMER_BOT_USERNAME = 'your_customer_bot';
const CUSTOMER_TG_URL = 'https://t.me/' + CUSTOMER_BOT_USERNAME;

// 方式 B：如果你想直接引导客户联系你的某个 TG 账号或客服群链接，直接改 CUSTOMER_TG_URL 即可：
// const CUSTOMER_TG_URL = 'https://t.me/你的TG用户名';
```

### 2. 修改中英文「一键模板」提示语

在脚本第 51–52 行直接修改 `INVITE_ZH`（中文来信使用）与 `INVITE_EN`（外语来信使用）：

```javascript
const INVITE_ZH =
  '你好，你的邮件我们已经收到，会尽快处理并回复你。如果你觉得通过 Telegram 沟通更方便，欢迎点击下面的链接联系我：\n' +
  CUSTOMER_TG_URL;

const INVITE_EN =
  'Hello, we have received your email and will review it and get back to you as soon as possible. If Telegram is more convenient, please use the link below to contact us:\n' +
  CUSTOMER_TG_URL;
```

**修改注意事项**：
- 换行请使用 `\n`（发送 HTML 邮件时会自动转成 `<br>`）；
- 请保留 `+ CUSTOMER_TG_URL` 拼接：`emailBodyHtml_()` 会自动识别 `CUSTOMER_TG_URL` 并将其渲染为可点击的 HTML 超链接；
- 如果你想改成其他常见客服模板（如账号/退款说明）或按**不同站点**使用不同模板，可以在 `SITE_CONFIG` 每个站点对象里增加字段并在 `sendInviteAction_()` 中读取，也可在 `buildCaseKeyboard_()` 中扩展第二个模板按钮；
- 改完文案后请务必 **「管理部署 → 编辑 → 新版本 → 部署」** 才能在线上生效。

### 3. 修改运营端其他提示语（可选）

- **点击「回复邮件」后的弹出提示**：搜索函数 `sendReplyPrompt_(token)` 修改其中的中文文案（⚠️ 注意保留末尾的 `'#CASE:' + token`，这是关联工单的唯一标识，绝对不能删）。
- **发信成功/状态提示**：搜索 `safeNotify_` 与 `syncCardVisual_` 修改对应提示文字即可。

---

## 日常运营操作说明

| 卡片按钮 / 指令 | 功能说明 | Gmail 与卡片状态变化 |
| :--- | :--- | :--- |
| **✉️ 回复邮件** | 弹出引用回复框（中文输入，外语来信自动翻为英文用对应域名发出） | Gmail 自动标为已读；原卡片更新为 `✅ 已正式回复` |
| **🔎 查询状态** | 核实 Gmail 线程中是否已有客服回信或待核实发信 | 若 Gmail 已人工回复，同步关闭工单并更新卡片 |
| **💬 邀请客户来 TG** | 一键发送预设中/英文模板（用当前站点的域名别名发出） | **保留 Gmail 未读**与工单开启，按钮更新为 `✅ 已发 TG 邀请` |
| **🗑️ 标为垃圾** | 拉黑并移入 Gmail 垃圾箱（已正式回复的工单禁止标为垃圾） | 标为已读并移入垃圾箱，卡片更新为 `🗑️ 已标为垃圾邮件` |
| **📁 归档** | 从 Gmail 收件箱归档该邮件 | 标为已读并归档，卡片更新为 `📁 已归档` |
| `/spam` · `/archive` | 在点击「回复邮件」的引用回复框中发送快捷指令 | 与直接点按钮效果一致 |

---

## 常见问题排查

1. **发出去的邮件进了客户垃圾箱，或 Gmail 添加别名时提示认证失败？**
   - 检查 SMTP2GO `Sender domains` 中 3 条 CNAME 是否全部验证通过；
   - 检查 Cloudflare DNS 中 SMTP2GO 的 CNAME 记录是否关闭了小黄云（必须为「仅 DNS / 灰色云朵」）；
   - 检查 Gmail 添加别名第二页填的用户名是不是 **SMTP2GO 的 SMTP Username**（而不是 Gmail 地址）。
2. **改完 `Code.gs` 或提示语，TG 里还是旧文案？**
   - GAS 保存不会更新线上版本，必须走 **「管理部署 → 编辑 → 新版本 → 部署」**。
3. **测试时用自己邮箱给客服邮箱发信，TG 没收到推送？**
   - 脚本会跳过 `OWN_SENDERS` 里的己方地址以防死循环。请用**不在 `OWN_SENDERS` 里的其他外部邮箱**发信测试，并检查 Gmail 过滤器是否成功贴上标签且保持未读。
4. **运行脚本提示正则表达式语法报错？**
   - 确认 `appsscript.json` 中已启用 `"runtimeVersion": "V8"`。

---

## 开源前隐私自查清单

在 `git push` 到 GitHub 公开仓库前，请确认代码与文档中均已替换或清除你自己的私人信息：
- [ ] `SITE_CONFIG` 中的个人域名、客服邮箱与品牌名（仅保留需要公开展示的示例）
- [ ] `OWN_SENDERS` 中的个人主 Gmail 地址
- [ ] `OPS_BOT_USERNAME` 与 `CUSTOMER_BOT_USERNAME` 中的真实机器人用户名
- [ ] `worker/worker.js` 或提交历史中的 GAS `/exec` 部署 ID
- [ ] 任何 `BOT_TOKEN`、`CHAT_ID`、`WEBHOOK_SECRET` 与 SMTP2GO 密码

---

## License

本项目采用 [MIT License](LICENSE) 开源。
