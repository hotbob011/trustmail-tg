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

## Project Overview

> **Forwarded your custom domain emails to Gmail using Cloudflare Email Routing—able to receive emails, yet unable to reply from your own domain address?**
>
> Imagine this: A customer reaches out to your official `support@yourdomain.com`, only to receive a reply from an unfamiliar personal address like `john.doe123@gmail.com`.
>
> Not only does this confuse your customers, it also undermines your brand credibility and makes them question the authenticity of your emails.
>
> **This project solves the exact challenge of unified custom-domain email handling and mobile customer support.**
>
> By combining **Cloudflare Email Routing, SMTP2GO, Gmail, Google Apps Script, Cloudflare Workers, and Telegram**, you can build a completely free multi-domain email hub and Telegram support desk.

### Core Features

#### 1. Unified Multi-Domain Email Routing & Sending

Manage multiple custom domain inboxes seamlessly using Cloudflare Email Routing + SMTP2GO + Gmail.

- **Centralized Inbox:** Forward custom domain emails from multiple websites into a single Gmail account—no more juggling separate logins.
- **Reply with Official Identity:** Select the corresponding domain alias (e.g., `support@yourdomain.com`) directly in Gmail so customers always see your official business address.
- **Multi-Domain Management:** Operate support emails across multiple websites within one unified setup, cutting down on repetitive configuration and maintenance.

#### 2. Telegram Mobile Support Desk

Extend your inbox management to your phone by integrating Telegram via Google Apps Script + Cloudflare Workers.

- **Automated Email Polling:** Periodically scans all domain inboxes for new messages and pushes notifications straight to Telegram—no need to keep Gmail open.
- **One-Tap Template Replies:** Send pre-configured responses (such as pricing sheets, business introductions, or onboarding links) with a single tap in Telegram.
- **Two-Way Auto-Translation:** Built-in language detection translates incoming foreign-language emails into your working language (default: Chinese) and automatically switches reply languages to match the sender.
- **Customizable Languages:** Easily configure your working language and target reply language via top-level variables to fit any multilingual workflow.
- **Quick Inbox Cleanup:** Mark messages as spam or archive resolved threads directly from Telegram with one tap.

#### 3. Email Status Tracking & Delivery Receipts

Beyond receiving messages, ensure every customer inquiry is properly tracked and answered.

- **Duplicate Prevention:** Already-notified emails are tracked so they never flood your Telegram chat twice.
- **Unread Status Preservation:** Emails left unhandled in Telegram remain marked as unread in Gmail for easy follow-up later.
- **Reply Status Lookup:** Check in real time whether an email thread has already been answered right from a Telegram button.
- **Clear Delivery Feedback:** Every outgoing reply or template triggers an explicit success or failure confirmation in Telegram, ensuring no customer falls through the cracks.

### Project Goal

**One Gmail to manage all your domain inboxes; one Telegram bot to handle daily customer support.**

Build an all-in-one, lightweight support desk featuring custom-domain sending, quick templates, auto-translation, and status tracking—without paying for dedicated business email hosting or constantly switching accounts.



这个翻译和你的翻译，哪个好。

![TrustMail-TG Preview](docs/preview.svg)

---

## Why TrustMail-TG? (Core Pain-Point Comparison)

Many indie developers set up `Cloudflare Email Routing + Gmail` to receive custom-domain emails for free, only to hit a frustrating trust gap: **customers email `support@yourdomain.com`, but when you hit Reply in Gmail, they receive a response from `yourname@gmail.com`!** Replying from a personal Gmail hurts credibility, while paying for Google Workspace or helpdesk SaaS per domain gets pricey fast.

**TrustMail-TG** closes the loop cleanly at zero cost:

| Comparison | CF + Gmail Only (Incomplete) | Phase 1: CF + Gmail + SMTP2GO | Phase 2: Full TrustMail-TG (+ TG Hook) |
| :--- | :--- | :--- | :--- |
| **Receive domain mail** | ✅ Free | ✅ Free | ✅ Free (auto-labeled per site) |
| **Reply AS your domain** | ❌ Exposes `@gmail.com`, hurts trust | ✅ **Replies as `support@domain.com`** | ✅ Auto-matches brand alias & HTML signature |
| **Scheduled inbox polling** | ❌ Manual Gmail check | ❌ Manual Gmail check | ✅ **Auto-scans every 15/30 min & pushes cards** |
| **Bidirectional translation** | ❌ Manual copy-paste | ❌ Manual copy-paste | ✅ **Inbound translated to CN, replies to EN** |
| **Mobile quick actions** | ❌ Email client only | ❌ Email client only | ✅ **Template / Reply / Status / Spam / Archive** |
| **Monthly server/SaaS cost** | $0 | **$0** | **$0 (Zero servers, zero 3rd-party DB)** |

> 💡 **Two-Stage Adoption**: Even if you don't need Telegram right now, completing **Phase 1 (Steps 1–3)** alone gives you true free send-and-receive custom domain email inside Gmail. Complete **Phase 2 (Steps 4–7)** to attach the full Telegram support desk hook.

---

## 🌟 Author's Live Case

This project was originally built to solve overseas customer support pain points for the author's own indie websites and has been running reliably in production:

* **[MockAddress.com](https://mockaddress.com/en/)**: Free online realistic global address generator. Supports generating authentic address details for the United States, Hong Kong, Japan, United Kingdom, Singapore, Taiwan, Canada, Australia, and more, featuring real-time online satellite map and street view photo verification (its official support inbox `support@mockaddress.com` is powered by this exact system).

<img width="1313" height="918" alt="MockAddress.com Free Online Realistic Global Address Generator with Satellite Map Verification" src="https://github.com/user-attachments/assets/c1efda80-a726-4da0-a18c-32011a0648b2" />


---

## Advantages (Pros)

- **Truly $0 Server & Database Cost**: Built entirely on free tiers of Cloudflare (Email Routing + Workers), SMTP2GO (1,000 emails/month free), Gmail, and Google Apps Script. No VPS, no Redis, no external database.
- **100% Self-Hosted Privacy**: Emails, customer addresses, case states, and credentials stay strictly inside your own Gmail account and GAS `ScriptProperties` (Cloudflare Worker is a stateless relay).
- **Credible Branded Replies & High Deliverability**: Auto-routes sites by Gmail labels and replies using each site's `support@domain.com` Send-As alias, display name, and HTML signature over DKIM/SPF-verified SMTP2GO.
- **Smart Language Detection & Bidirectional Translation**: Chinese emails stay in Chinese; non-Chinese emails are translated into Chinese for the operator, and operator Chinese replies are automatically translated into English for the customer.
- **Built-In One-Click Templates**: Click once to send a preset bilingual confirmation / Telegram invite template using the site's domain alias, easily customizable or expandable.
- **10ms Cloudflare Worker Relay (No 302 Stalls)**: Responds `200 OK` to Telegram immediately and resolves GAS `302` redirects asynchronously in the background.
- **Unread Preservation & Idempotent State Machine**:
  - Gmail stays **unread** on notification and after sending a TG invite; it is only marked read on formal reply, spam, or archive;
  - Includes scan lease locks, pre-send `sending` locks, `uncertain` safety fallback on errors, 14-day retention, and in-place Telegram card updates.

---

## Limitations & Trade-Offs (Cons)

To help you evaluate fit:

1. **Not millisecond real-time**: Inbound scanning uses a GAS time-driven trigger (15 min by default; easily adjustable to 30 or 5 min). Not suited for sub-second live-chat expectations.
2. **Free-tier quotas & storage limits**:
   - Gmail / GAS daily outbound quotas (~100/day on personal Gmail), translation limits, 6-min execution cap, and `ScriptProperties` size caps (14-day case retention, 1,500-message dedupe window);
   - SMTP2GO's free plan allows 1,000 outbound emails/month (high-volume sites can substitute Resend, Brevo, or Amazon SES).
3. **Limited attachment & rich-HTML workflow**: Cards list attachment filenames and extract text from HTML-only emails as fallback, but cannot preview or upload large attachments inside Telegram.
4. **Single-operator focus**: Built for indie founders or small teams sharing one Telegram ops chat rather than multi-agent seat assignment or SLA reporting.
5. **Multi-step initial setup**: Wiring Cloudflare Email Routing, SMTP2GO DNS, Gmail aliases/filters, GAS, and Cloudflare Worker takes ~20–30 minutes initially.
6. **Lightweight language heuristic**: Uses character thresholds; rare mixed emails (e.g., short Chinese greeting + English paragraphs) may take the Chinese branch unless you adjust the threshold.

---

## Table of Contents

- [Why TrustMail-TG? (Core Pain-Point Comparison)](#why-trustmail-tg-core-pain-point-comparison)
- [🌟 Author's Live Case](#-authors-live-case)
- [Advantages (Pros)](#advantages-pros)
- [Limitations & Trade-Offs (Cons)](#limitations--trade-offs-cons)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Phase 1: Free Custom-Domain Email Receive & Reply in Gmail (Standalone)](#phase-1-free-custom-domain-email-receive--reply-in-gmail-standalone)
  - [Step 1: Cloudflare Email Routing (Inbound)](#step-1-cloudflare-email-routing-inbound)
  - [Step 2: SMTP2GO Domain Verification (Outbound)](#step-2-smtp2go-domain-verification-outbound)
  - [Step 3: Gmail Send-As Aliases & Label Filters](#step-3-gmail-send-as-aliases--label-filters)
- [Phase 2: Hook Up Telegram Support Automation](#phase-2-hook-up-telegram-support-automation)
  - [Step 4: Create Telegram Bot & Get Chat ID](#step-4-create-telegram-bot--get-chat-id)
  - [Step 5: Deploy Google Apps Script (GAS)](#step-5-deploy-google-apps-script-gas)
  - [Step 6: Deploy Cloudflare Worker Relay (Eliminate 302 Stalls)](#step-6-deploy-cloudflare-worker-relay-eliminate-302-stalls)
  - [Step 7: Configure Proxy URL & Start Scheduled Polling](#step-7-configure-proxy-url--start-scheduled-polling)
- [Customizing Templates & Invite Wording](#customizing-templates--invite-wording)
- [Operator Controls](#operator-controls)
- [Troubleshooting](#troubleshooting)
- [Pre-Publish Privacy Checklist](#pre-publish-privacy-checklist)
- [License](#license)

---

## Architecture

```text
  Customer emails support@site-a.com
                │
                ▼  (MX via Cloudflare)
┌───────────────────────────────┐
│  Cloudflare Email Routing     │  Free forwarding to your main Gmail
└───────────────┬───────────────┘
                ▼
┌───────────────────────────────┐     Scheduled polling   ┌──────────────────────────┐
│  Gmail Inbox (Auto-Labeled)   │ ◄───────────────────── │ Google Apps Script (GAS) │
│  • Replies via SMTP2GO alias  │ ─────────────────────► │ • Translate / Push card  │
└───────────────────────────────┘  Stays unread until    └────────────┬─────────────┘
                ▲                  formally resolved                  │
                │ Outbound via SMTP2GO (DKIM/SPF)                     │ Async relay
                │                                                     ▼
┌───────────────────────────────┐   Webhook POST        ┌──────────────────────────┐
│  Telegram Client (Bot Card)   │ ◄───────────────────► │ Cloudflare Worker Relay  │
└───────────────────────────────┘   10ms 200 OK         │ Follows GAS 302 in bg    │
                                                        └──────────────────────────┘
```

---

## Prerequisites

1. 1 main **Gmail account**;
2. 1 or more domains on **Cloudflare DNS** (`site-a.com`, `site-b.com`);
3. 1 free **SMTP2GO account** (or Resend / Brevo / Amazon SES SMTP);
4. 1 **Telegram account** (optional if only doing Phase 1).

---

## Phase 1: Free Custom-Domain Email Receive & Reply in Gmail (Standalone)

> After Phase 1, you can already receive all custom-domain emails in **1 free Gmail** and reply directly as `support@yourdomain.com`.

### Step 1: Cloudflare Email Routing (Inbound)

1. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) and select your domain (`site-a.com`).
2. Go to **Email** → **Email Routing**.
3. Under **Destination addresses**, add and verify your main Gmail (`your-main@gmail.com`).
4. Enable Email Routing and accept the **MX** and **SPF TXT** DNS records (remove conflicting legacy MX records first).
5. Under **Routing rules** → **Custom addresses**, route `support@site-a.com` → **Send to an email** → `your-main@gmail.com`.

---

### Step 2: SMTP2GO Domain Verification (Outbound)

> Goal: Fix the `CF + Gmail` reply limitation so replies come from `support@site-a.com` with full DKIM/SPF alignment.  
> Tip: SMTP2GO's free plan provides 1,000 emails/month. If you have more domains or higher volume, you can swap in **Resend**, **Brevo**, or **Amazon SES** SMTP credentials using the exact same Gmail Send-As steps.

#### 2.1 Verify Sender Domains

1. Log in to [SMTP2GO](https://app.smtp2go.com/) → **Sending** → **Verified Senders** → **Sender domains** → **Add a sender domain** (`site-a.com`).
2. Add the **3 CNAME records** to **Cloudflare DNS → Records** with Proxy set to **DNS only (grey cloud)**.
3. Click **Verify** in SMTP2GO until all 3 CNAMEs turn green.
4. Optionally merge into your SPF TXT record:  
   `v=spf1 include:_spf.mx.cloudflare.net include:spf.smtp2go.com ~all`

#### 2.2 Create an SMTP User

1. Go to **Sending** → **SMTP Users** → **Add SMTP user**.
2. Set a **Username** (e.g., `support-relay`) and strong **Password**.
3. Note server details: `mail.smtp2go.com`, Port `587` (TLS).

---

### Step 3: Gmail Send-As Aliases & Label Filters

#### 3.1 Add "Send mail as" in Gmail

1. Gmail **Settings** → **See all settings** → **Accounts and Import** → **Send mail as** → **Add another email address**.
2. Enter display name (`Site A Support`) and email (`support@site-a.com`), keep **Treat as an alias** checked → **Next Step**.
3. Enter `mail.smtp2go.com`, Port `587`, **Username** (the SMTP2GO Username, *not* the email address), **Password**, TLS → **Add Account**.
4. Confirm the verification link arriving in your Gmail inbox.
5. *(Recommended)* Under **When replying to a message**, select **Reply from the same address the message was sent to**.

#### 3.2 Create Labels & Auto-Label Filters

1. Create Gmail labels matching the keys of `SITE_CONFIG` in `gas/Code.gs` (e.g., `站点A`, `站点B`).
2. Search slider → **Has the words**: `deliveredto:support@site-a.com OR to:support@site-a.com` → **Create filter**.
3. Check **Apply the label** and **Never send it to Spam**. **Do NOT check** *Mark as read*.

---

## Phase 2: Hook Up Telegram Support Automation

### Step 4: Create Telegram Bot & Get Chat ID

1. Message `@BotFather` with `/newbot` to create your ops bot (`your_ops_bot`) and save `BOT_TOKEN`.
2. Open the bot link and press **Start** (`/start`).
3. Message `@userinfobot` or `@getidsbot` to copy your numeric `CHAT_ID`.

---

### Step 5: Deploy Google Apps Script (GAS)

1. Create a project at [Google Apps Script](https://script.google.com/).
2. Enable **Show "appsscript.json" manifest file in editor** and paste `gas/appsscript.json` (`"runtimeVersion": "V8"`).
3. Paste `gas/Code.gs`, updating `SITE_CONFIG`, `OPS_BOT_USERNAME`, `CUSTOMER_BOT_USERNAME`, and `OWN_SENDERS`.
4. Add `BOT_TOKEN`, `CHAT_ID`, and `WEBHOOK_SECRET` under **Project Settings → Script Properties**.
5. Run `verifyBotIdentity` and `verifyGmailAliases`.
6. **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and copy the `/exec` URL.

> ⚠️ Always deploy a **New version** under **Manage deployments** after any code edit.

---

### Step 6: Deploy Cloudflare Worker Relay (Eliminate 302 Stalls)

1. In [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Hello World** → **Deploy**.
2. Paste `worker/worker.js` with your Step 5 deployment ID:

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

3. Deploy and copy your Worker URL (`https://your-worker.your-subdomain.workers.dev`).

> **Technical Note — Why `redirect: 'follow'` is written explicitly:**
> 1. **GAS `302` behavior**: After running `doPost(e)`, Google Apps Script always responds with `HTTP 302 Found` pointing to `script.googleusercontent.com/macros/echo?...`.
> 2. **Telegram's restriction**: Telegram's Webhook dispatcher strictly refuses to follow `3xx` redirects, causing retries every 70–110 seconds (`query is too old`).
> 3. **Role of `redirect: 'follow'`**: While `fetch()` defaults to `'follow'`, specifying `redirect: 'follow'` explicitly inside `ctx.waitUntil(fetch(...))` ensures the Worker resolves the entire `302 -> 200 ok` hop in the background while returning `200 OK` to Telegram in ~10ms, and prevents future edits from accidentally switching to `'manual'`.

---

### Step 7: Configure Proxy URL & Start Scheduled Polling

1. Add `WEBHOOK_PROXY_URL` = your Step 6 Worker URL in **GAS Project Settings → Script Properties**.
2. Run `setTelegramWebhook` and `installFifteenMinuteTrigger`.
   - *(Tip)* To poll every **30 minutes** or **5 minutes** instead of 15, edit `.everyMinutes(15)` at the bottom of `gas/Code.gs` to `.everyMinutes(30)` or `.everyMinutes(5)` and re-run the trigger installer.
3. Verify via `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo` (`pending_update_count` should be `0`).

---

## Customizing Templates & Invite Wording

Edit `CUSTOMER_TG_URL`, `INVITE_ZH`, and `INVITE_EN` in `gas/Code.gs`, keep `+ CUSTOMER_TG_URL` for clickable HTML link rendering, and deploy a **New version**.

---

## Operator Controls

| Button / Command | Action | Gmail & Card Behavior |
| :--- | :--- | :--- |
| **✉️ 回复邮件** | Opens quote-reply prompt (auto-translates for non-Chinese emails) | Marks read; updates card to `✅ 已正式回复` |
| **🔎 查询状态** | Checks Gmail thread for manual replies or uncertain sends | Syncs card if already replied in Gmail |
| **💬 邀请客户来 TG** | Sends preset bilingual template via the site's domain alias | **Keeps Gmail unread** & ticket open |
| **🗑️ 标为垃圾** | Blocks & moves thread to Gmail Spam (blocked if replied) | Marks read & updates card |
| **📁 归档** | Archives thread in Gmail | Marks read & updates card |
| `/spam` · `/archive` | Quick commands inside a reply prompt | Same as clicking the buttons |

---

## Troubleshooting

1. **Outbound mail lands in Spam / alias check fails**: Ensure all 3 SMTP2GO CNAMEs in Cloudflare DNS are **DNS only (grey cloud)**, and Gmail uses the **SMTP2GO Username**, not your email address.
2. **Code edits don't apply**: Deploy a **New version** under **Manage deployments** in GAS.
3. **Self-test emails don't push to TG**: Emails from `OWN_SENDERS` are ignored to prevent reply loops; test from an external email address.

---

## Pre-Publish Privacy Checklist

Before pushing to GitHub, ensure none of your private values remain:
- [ ] Personal domains/brands in `SITE_CONFIG` (keep only public examples you wish to show)
- [ ] `OWN_SENDERS` personal Gmail address
- [ ] `OPS_BOT_USERNAME` and `CUSTOMER_BOT_USERNAME`
- [ ] GAS `/exec` deployment ID in `worker/worker.js`
- [ ] `BOT_TOKEN`, `CHAT_ID`, `WEBHOOK_SECRET`, or SMTP passwords

---

## License

Licensed under the [MIT License](LICENSE).
