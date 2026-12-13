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

## Overview

![TrustMail-TG Preview](docs/preview-en.png)

> **Using Cloudflare Email Routing to forward custom domain emails to Gmail works great for receiving—until you try to reply from your own domain.**
>
> Imagine a customer reaches out to `support@yourdomain.com`, only to get a reply from an unfamiliar `johndoe123@gmail.com`.
>
> That instantly creates confusion, undermines your brand's credibility, and makes customers question whether the email is even legitimate.
>
> **TrustMail-TG solves this by giving you unified multi-domain email sending/receiving and a mobile support desk—all for free.**
>
> By combining **Cloudflare Email Routing, SMTP2GO, Gmail, Google Apps Script, Cloudflare Workers, and Telegram**, you can build a zero-cost multi-domain email hub and Telegram-powered mobile helpdesk.

### Core Features

#### 1. Unified Multi-Domain Email Sending & Receiving

Manage email across multiple domains effortlessly using Cloudflare Email Routing + SMTP2GO + Gmail.

- **Centralized Inbox:** Forward custom domain addresses from multiple websites into a single Gmail inbox—no more juggling separate accounts.
- **Reply with Brand Identity:** Send replies directly from your matching domain address (e.g., `support@yourdomain.com`) right inside Gmail, so customers always see your official brand email.
- **Multi-Domain Support:** Manage support inboxes for multiple sites in one place, cutting down on repetitive setup and maintenance.

#### 2. Telegram Mobile Support Desk

Extend your inbox management to your phone via Google Apps Script + Cloudflare Workers + Telegram.

- **Automated Inbox Polling:** Periodically scans all configured domain inboxes for new emails and pushes interactive cards to Telegram—no need to keep Gmail open.
- **One-Tap Quick Templates:** Send pre-written responses (such as pricing info, product intros, or onboarding links) with a single tap in Telegram.
- **Auto Two-Way Translation:** Built-in Chinese language detection automatically translates foreign-language emails into Chinese for reading, and switches to the customer's language when sending replies.
- **Customizable Languages:** Easily configure your working and reply languages via top-level variables in the script to fit different support workflows.
- **Inbox Actions:** Mark messages as spam (move to Trash/Spam) or archive resolved threads right from Telegram.

#### 3. Ticket State Tracking & Delivery Feedback

Receiving emails is only half the battle—making sure no customer inquiry slips through the cracks matters just as much.

- **Duplicate Push Prevention:** Already-notified emails won't spam your Telegram chat again.
- **Unread Preservation:** Emails remain unread in Gmail until you actively resolve them in Telegram, keeping your follow-up queue clean and accurate.
- **Reply Status Lookup:** Check on demand via a Telegram button whether a thread has already been replied to.
- **Instant Delivery Feedback:** Every outgoing reply reports a clear success or failure confirmation in Telegram, so failed sends never go unnoticed.

### Project Goal

**One Gmail to manage all your domain inboxes. One Telegram chat to handle daily support.**

Build a lightweight, all-in-one customer support desk—with custom-domain sending/receiving, quick replies, auto-translation, and ticket status tracking—without paying for enterprise email hosting or constantly switching accounts.

---

## Why TrustMail-TG? (Comparison)

Many indie hackers set up `Cloudflare Email Routing + Gmail` for free inbound email, only to hit a frustrating wall: **inbound emails show `support@yourdomain.com`, but hitting Reply in Gmail sends from your personal `xxx@gmail.com`!** Seeing a personal Gmail address erodes customer trust, yet buying hosted email or helpdesk SaaS for every side project gets expensive fast.

**TrustMail-TG** closes the loop using a 100% free stack:

| Feature Comparison | CF + Gmail Only (Half-Baked) | Phase 1: CF + Gmail + SMTP2GO | Phase 2: Full TrustMail-TG (with TG Bot) |
| :--- | :--- | :--- | :--- |
| **Custom Domain Receiving** | ✅ Free forwarding | ✅ Free forwarding | ✅ Free forwarding (auto-labeled per site) |
| **Reply from Custom Domain** | ❌ Leaks `@gmail.com`, hurts trust | ✅ **True `support@domain.com` replies** | ✅ Auto-matches domain alias & HTML signature |
| **Scheduled Inbox Alerts** | ❌ Manual Gmail refresh | ❌ Manual Gmail refresh | ✅ **Auto-scans every 15/30 min & pushes TG cards** |
| **Auto Two-Way Translation** | ❌ Manual copy-paste | ❌ Manual copy-paste | ✅ **Incoming foreign mail → ZH; ZH reply → EN** |
| **Mobile Quick Actions** | ❌ Email client only | ❌ Email client only | ✅ **1-tap templates / reply / status / spam / archive** |
| **Monthly Server / SaaS Cost** | $0 | **$0** | **$0 (Serverless, zero external DB)** |

> 💡 **Adopt in Two Phases:** Even if you don't want a Telegram bot right away, completing just **Phase 1 (Steps 1–3)** lets you send and receive emails using your custom domain inside Gmail for free. Add **Phase 2 (Steps 4–7)** whenever you're ready for the full automated Telegram support desk.

---

## 🌟 Live Production Case (Author's Setup)

This project was originally built to solve overseas customer support pain points for the author's own indie sites and has been running reliably in production:

* **[MockAddress.com](https://mockaddress.com/en/)**: A free online tool for generating realistic global addresses across the US, Hong Kong, Japan, the UK, Singapore, Taiwan, Canada, Australia, and more—complete with live satellite map and street view verification. Its official support address (`support@mockaddress.com`) is fully powered by TrustMail-TG.

<img width="1313" height="918" alt="MockAddress.com Free Online Realistic Global Address Generator with Satellite Map Verification" src="https://github.com/user-attachments/assets/c1efda80-a726-4da0-a18c-32011a0648b2" />

---

## Key Advantages

- **True $0 Server & Database Cost:** Runs entirely on free tiers—Cloudflare (Email Routing + Workers), SMTP2GO (1,000 free emails/month), Gmail, and Google Apps Script. No VPS to rent, no database to maintain.
- **100% Privacy & Self-Hosted:** Email contents, customer addresses, ticket states, and secrets stay strictly inside your own Gmail and GAS `ScriptProperties`. Nothing touches third-party helpdesk SaaS or external relay servers (the Worker is a stateless pass-through).
- **Brand-Consistent Replies That Build Trust:** Uses Gmail labels to identify each site; automatically selects the corresponding `support@domain.com` alias, display name, and branded HTML signature; delivers via SMTP2GO (DKIM + SPF authenticated) to stay out of spam folders.
- **Smart Language Detection & Seamless ZH/EN Replies:** Chinese emails are displayed and replied to as-is. Foreign-language emails are translated into Chinese for your Telegram feed, and your Chinese replies are automatically translated into natural English before being sent.
- **Built-In One-Tap Quick Templates (e.g., Invite to TG):** Send pre-configured Chinese/English templates from the matching domain alias with one click. Easily customize copy or add multiple template buttons at the top of the script.
- **10ms Async Cloudflare Worker Relay (No Lag):** The Worker immediately returns `200 OK` to Telegram while absorbing GAS's `302` redirect in the background—completely eliminating Telegram webhook retry storms and frozen buttons.
- **Unread Preservation & Strict Anti-Duplicate State Machine:**
  - Pushing a notification or sending the "Invite to TG" template keeps the email **unread in Gmail**; it is only marked read after an official reply, spam mark, or archive.
  - Built-in scan locks, pre-send `sending` locks, `uncertain` fallback state for manual verification on errors, and 14-day ticket retention with deduplication prevent duplicate replies.
  - Telegram cards update in place with clear status text and disable destructive actions (e.g., replied tickets cannot be marked as spam).

---

## Limitations & Trade-Offs

To help you decide if this fits your workflow, here are the known limitations:

1. **Not Sub-Second Real-Time:** Inbox polling relies on a GAS time-driven trigger (every 15 minutes by default, configurable to 5 or 30 minutes). There is a multi-minute delay between a customer sending an email and the card arriving in Telegram, so it isn't suited for instant live chat.
2. **Subject to Free-Tier Quotas & Storage Limits:**
   - **Gmail / GAS Quotas:** Standard personal Gmail accounts are typically capped at ~100 script-sent emails/day, alongside GAS translation quotas, a 6-minute max execution time per run, and `ScriptProperties` storage limits (hence the default 14-day retention and 1,500-item deduplication cap).
   - **SMTP2GO Free Tier:** Capped at 1,000 emails/month—plenty for small-to-medium indie sites. High-volume sites will need a paid plan or another SMTP provider (such as Resend, Brevo, or Amazon SES).
3. **Limited Attachment & Rich-Text Support:** Telegram cards list attachment counts and filenames, and extract fallback text from HTML-only emails, but you cannot download/preview large attachments or attach files directly from Telegram. Image-only or complex inquiries still require opening Gmail.
4. **Built for Solo Devs / Small Ops:** Designed for an individual developer or small team sharing one ops chat. It lacks multi-agent assignment, internal ticket routing, SLA analytics, or heavy enterprise helpdesk features.
5. **Multi-Step Initial Setup:** Connects five moving parts (Cloudflare Email Routing, SMTP2GO DNS verification, Gmail aliases & filters, GAS deployment, and Cloudflare Workers). Expect the first-time setup to take about 20–30 minutes.
6. **Lightweight Heuristic Language Detection:** Chinese/English detection uses a character-count threshold. Rare edge cases (like a Chinese greeting followed by a long English body) may trigger the Chinese branch; you can raise the threshold in the source code if needed.

---

## System Architecture & Email Flow

```text
  Customer emails support@site-a.com
                │
                ▼  (MX points to Cloudflare)
┌───────────────────────────────────────┐
│       Cloudflare Email Routing        │  Free forwarding to your main Gmail
└───────────────────┬───────────────────┘
                    ▼
┌───────────────────────────────────────┐   Scheduled Auto-Scan   ┌─────────────────────────────┐
│  Gmail Inbox (Auto-labeled by rules)  │ ◄────────────────────── │  Google Apps Script (GAS)   │
│  • Replies sent via SMTP2GO aliases   │ ──────────────────────► │  • Translate / Push Cards   │
└───────────────────────────────────────┘  Stays unread until     └──────────────┬──────────────┘
                    ▲                      resolved                              │
                    │ Outbound via SMTP2GO (DKIM/SPF)                            │ Async relay / Status sync
                    │                                                            ▼
┌───────────────────────────────────────┐      Webhook POST       ┌─────────────────────────────┐
│  Telegram Client (Support Dashboard)  │ ◄─────────────────────► │  Cloudflare Worker Relay    │
└───────────────────────────────────────┘   10ms instant 200 OK   │  Handles GAS 302 redirects  │
                                                                  └─────────────────────────────┘
```

---

## Prerequisites

1. **1 Primary Gmail Account** (hosts all forwarded emails, aliases, and runs GAS);
2. **1 or More Domains on Cloudflare DNS** (e.g., `site-a.com`, `site-b.com`);
3. **1 Free SMTP2GO Account** (acts as your authenticated SMTP relay so Gmail replies don't leak `@gmail.com`);
4. **1 Telegram Account** (optional if you only want Phase 1).

---

## Phase 1: Custom-Domain Email in Gmail for $0 (Usable Standalone)

> After completing Phase 1, you can receive all domain emails in **one free Gmail account** and **reply directly as `support@yourdomain.com`**.

### Step 1: Configure Cloudflare Email Routing (Inbound)

> Goal: Forward emails sent to `support@site-a.com` into your main Gmail inbox. Repeat for each domain.

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and select your domain (e.g., `site-a.com`).
2. In the left sidebar, go to **Email** → **Email Routing**.
3. **Verify Your Destination Address (Primary Gmail):**
   - Go to the **Destination addresses** tab → click **Add destination address**;
   - Enter your main Gmail (e.g., `your-main@gmail.com`);
   - Open Gmail, find Cloudflare's verification email, and click the confirmation link (all domains can share this verified Gmail address).
4. **Enable Email Routing & DNS Records:**
   - If this is your first time, follow the prompt to **Get started / Enable Email Routing**;
   - Cloudflare will prompt you to add **MX** and **SPF TXT** records—click **Add records and enable** (note: remove any conflicting legacy MX records from previous email providers first).
5. **Create a Custom Routing Rule:**
   - Go to **Routing rules** → under **Custom addresses**, click **Create address**:
     - **Custom address:** Enter `support` (for `support@site-a.com`)
     - **Action:** Select **Send to an email**
     - **Destination:** Choose your verified `your-main@gmail.com`
   - Click **Save** and confirm the rule status is **Active**.
6. *(Optional Test)* Send a test email from an external account to `support@site-a.com` and verify it lands in your main Gmail inbox.

---

### Step 2: Connect Domains to SMTP2GO (Outbound)

> Goal: Fix the "receive-only" limitation of `CF + Gmail` so Gmail sends from `support@site-a.com` with full authentication and high deliverability.  
> Note: SMTP2GO's free tier includes 1,000 emails/month and supports multiple verified domains (subject to their current free plan limits). If you need higher volume, you can swap in SMTP credentials from **Resend**, **Brevo**, or **Amazon SES** using the exact same setup flow.

#### 2.1 Add and Verify Your Sender Domain

1. Sign up and log in to the [SMTP2GO Dashboard](https://app.smtp2go.com/).
2. In the left menu, go to **Sending** → **Verified Senders** → switch to the **Sender domains** tab → click **Add a sender domain**.
3. Enter your domain (e.g., `site-a.com`) and submit.
4. SMTP2GO will provide **3 CNAME records** (`DKIM`, `Return-Path`, and an optional link-tracking record).
5. Go back to **Cloudflare Dashboard → Your Domain → DNS → Records** and add all 3 CNAME records:
   - **Type:** `CNAME`
   - **Name / Target:** Copy and paste the exact values from SMTP2GO
   - **Proxy status:** ⚠️ **Must be turned OFF (set to gray cloud / DNS only)**, otherwise verification will fail!
6. Return to SMTP2GO and click **Verify**. All three usually turn green within a minute.
7. Repeat steps 2–6 for any additional domains (e.g., `site-b.com`).

> **SPF Record Tip:** Step 1 automatically created a `v=spf1 include:_spf.mx.cloudflare.net ~all` TXT record. Update that TXT record in Cloudflare DNS to include SMTP2GO as well:  
> `v=spf1 include:_spf.mx.cloudflare.net include:spf.smtp2go.com ~all`

#### 2.2 Create SMTP Credentials

1. In SMTP2GO, go to **Sending** → **SMTP Users** → click **Add SMTP user**.
2. Set a **Username** (e.g., `support-relay`) and a strong **Password** (save these; all domains can share one SMTP user or use separate ones).
3. Note the SMTP server details:
   - **SMTP Server:** `mail.smtp2go.com`
   - **Port:** `587` (recommended, TLS) or `465` (SSL)

---

### Step 3: Set Up Gmail "Send Mail As" Aliases & Label Filters

#### 3.1 Add Custom "Send Mail As" Aliases in Gmail

Repeat this once for every support address (`support@site-a.com`, `support@site-b.com`, etc.):

1. Open Gmail on the web → click the gear icon → **See all settings** → **Accounts and Import**.
2. Under **Send mail as**, click **Add another email address**.
3. **Page 1:**
   - **Name:** Your public sender name for this site (e.g., `Site A Support`—keep consistent with `SITE_CONFIG` in the script)
   - **Email address:** `support@site-a.com`
   - **Treat as an alias:** Keep checked (recommended for forwarded support mailboxes)
   - Click **Next Step**.
4. **Page 2 (SMTP Server):**
   - **SMTP Server:** `mail.smtp2go.com`
   - **Port:** `587`
   - **Username:** The **SMTP Username** you created in Step 2.2 (⚠️ *not* your email address!)
   - **Password:** Your **SMTP Password** from Step 2.2
   - Select **Secured connection using TLS (recommended)**
   - Click **Add Account**.
5. **Verify Ownership:**
   - Gmail sends a confirmation email to `support@site-a.com`;
   - Thanks to Step 1, it arrives straight in your main Gmail inbox;
   - Open it and click the confirmation link (or paste the verification code into the popup).
6. *(Recommended)* On the same **Accounts and Import** page under **When replying to a message**, select **Reply from the same address the message was sent to**, so manual replies in Gmail automatically pick the right domain alias.

#### 3.2 Create Gmail Labels & Auto-Labeling Filters (Crucial)

Phase 2 automation relies entirely on Gmail labels to identify which site an email belongs to and which alias to reply with. Make sure **label names match the keys in `SITE_CONFIG` character-for-character**.

1. **Create Labels:**
   - At the bottom of Gmail's left sidebar, click **Create new label** and create one per site (e.g., `Site A`, `Site B`).
2. **Create Auto-Labeling Filters:**
   - Click the **Show search options** icon (sliders) on the right side of Gmail's search bar.
   - In **Has the words** (or **To**), enter: `deliveredto:support@site-a.com OR to:support@site-a.com` (reliably catches various forwarding headers).
   - Click **Create filter**.
   - Check the following options:
     - ☑️ **Apply the label:** Select **`Site A`**
     - ☑️ **Never send it to Spam** (recommended so valid inquiries aren't hidden from polling)
     - ❌ **Do NOT check** *Mark as read* (otherwise Phase 2 won't detect unread emails!)
     - ❌ **Do NOT check** *Skip the Inbox (Archive it)*, so unresolved emails remain visible in your inbox.
   - Click **Create filter** (repeat for each site and its corresponding label).

---

## Phase 2: Connect the Telegram Automated Support Desk

> After completing Phase 2, the system automatically polls all labeled domain inboxes for unread emails and pushes them to Telegram—allowing you to send templates, translate & reply, mark as spam, or archive with one tap.

### Step 4: Create Telegram Bots & Get Your Chat ID

1. **Create Your Internal Ops Bot:**
   - Search for `@BotFather` in Telegram, send `/newbot`, and follow the prompts to set a name and username (e.g., `my_ops_support_bot`).
   - Save the generated **`BOT_TOKEN`** (e.g., `123456789:ABCdef...`).
   - *(Optional)* If your quick-reply template invites customers to message a customer-facing bot or personal Telegram handle, note that username too.
2. **Activate the Bot:**
   - Open your new bot's link from `@BotFather` and click **Start** (sends `/start`), otherwise the bot cannot message you.
3. **Get Your Numeric `CHAT_ID`:**
   - Message `@userinfobot` or `@getidsbot` and copy your numeric **`Id`** (e.g., `987654321`).

---

### Step 5: Deploy Google Apps Script (GAS)

#### 5.1 Create Project & Enable V8 Runtime

1. Open [Google Apps Script](https://script.google.com/) and click **New project**.
2. Click the gear icon (**Project Settings**) on the left → check **Show "appsscript.json" manifest file in editor**.
3. Return to **Editor**, open `appsscript.json`, and paste the contents of `gas/appsscript.json` from this repo (V8 runtime is required for Unicode regex `\p{L}` and `\p{Script=Han}`):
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

#### 5.2 Paste Script Code & Edit Base Config

Paste the entire `gas/Code.gs` into `Code.gs` and update the configuration block at the top:

```javascript
// 1. Keys MUST match the Gmail label names created in Step 3.2 character-for-character
const SITE_CONFIG = {
  'Site A': { email: 'support@site-a.com', name: 'Site A Support', avatar: '' },
  'Site B': { email: 'support@site-b.com', name: 'Site B Support', avatar: '' }
};

// 2. Bot usernames (without @)
const OPS_BOT_USERNAME = 'your_ops_bot';
const CUSTOMER_BOT_USERNAME = 'your_customer_bot';

// 3. Your own sender addresses (primary Gmail + all verified aliases) to prevent self-notification loops
const OWN_SENDERS = [
  'your-main@gmail.com',
  'support@site-a.com',
  'support@site-b.com'
];
```

Press `Ctrl + S` (or `Cmd + S`) to save.

#### 5.3 Configure Script Properties

> All secrets are read exclusively from Script Properties—never hardcode them in source files.

Go to **Project Settings** (gear icon) → scroll down to **Script Properties** → add these 3 properties:

| Property | Value | Description |
| :--- | :--- | :--- |
| `BOT_TOKEN` | `123456789:ABCdef...` | Token of your internal ops Telegram bot |
| `CHAT_ID` | `987654321` | Your personal numeric Telegram user ID |
| `WEBHOOK_SECRET` | Random alphanumeric string | e.g., `my_secret_2026_xK9p`, used to secure the webhook |

#### 5.4 Authorize & Verify Configuration

In the top toolbar function dropdown, run these two functions in order (grant Google permissions when prompted on first run):
1. Run `verifyBotIdentity`: Confirms `BOT_TOKEN` matches `OPS_BOT_USERNAME`.
2. Run `verifyGmailAliases`: Confirms every address in `SITE_CONFIG` is verified under Gmail's "Send mail as".

#### 5.5 Deploy as Web App

1. Click **Deploy** (top right) → **New deployment** → select type **Web app**.
2. **Execute as:** **Me**; **Who has access:** **Anyone**.
3. Click **Deploy** and copy the generated **Web app URL** (ending in `/exec`).

> ⚠️ **Important for Future Updates:** Saving `Code.gs` does *not* update the live deployment. After any code edit, always go to **Deploy** → **Manage deployments** → click the edit pencil → choose **New version** → **Deploy**.

---

### Step 6: Deploy Cloudflare Worker Relay (Eliminates 302 Lag)

> **Why is this needed?** GAS Web Apps always respond with an HTTP `302` redirect, which Telegram Webhooks refuse to follow. Without a relay, Telegram treats every update as failed, retries endlessly, and freezes your bot buttons. A free Cloudflare Worker returns `200 OK` to Telegram within 10ms while handling the redirect in the background.

1. Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Start with Hello World!** → name it (e.g., `tg-gmail-relay`) → **Deploy**.
2. Click **Edit code**, replace the boilerplate with `worker/worker.js` from this repo (replace `REPLACE_WITH_YOUR_GAS_DEPLOYMENT_ID` with your real deployment ID from Step 5.5):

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

3. Click **Deploy** in the top right.
4. Return to the Worker overview page and copy its public URL (e.g., `https://tg-gmail-relay.your-subdomain.workers.dev`, without a trailing slash).

> **Technical Note: Why `redirect: 'follow'` is explicitly set**
> 1. **GAS Web App `302` Behavior:** After executing `doPost(e)`, Google Apps Script does not return `200 OK` directly from `script.google.com/macros/s/.../exec`; instead, it issues an `HTTP 302 Found` redirecting to a temporary `script.googleusercontent.com/macros/echo?...` URL.
> 2. **Telegram's Limitation:** For security and performance reasons, Telegram's webhook servers **never follow `3xx` redirects**. Pointing Telegram straight at GAS makes Telegram mark every delivery as failed, retrying every 70–110 seconds and causing `query is too old` errors or stalled updates.
> 3. **Role of `redirect: 'follow'`:** While standard `fetch()` follows redirects by default, explicitly specifying `redirect: 'follow'` inside `ctx.waitUntil(fetch(...))` provides three guarantees:
>    - Ensures the Worker completes the full `script.google.com (302)` → `script.googleusercontent.com (200 OK)` chain on Telegram's behalf;
>    - Prevents future refactoring or edge-runtime quirks from accidentally switching to `'manual'` and dropping the response;
>    - Serves as self-documenting code so future maintainers immediately see why the Worker both replies `200 OK` in 10ms and consumes GAS's `302` redirect asynchronously.

---

### Step 7: Set the Relay URL & Start Scheduled Polling

1. Return to **Google Apps Script → Project Settings → Script Properties**.
2. Add (or update) this property:
   - **Property:** `WEBHOOK_PROXY_URL`
   - **Value:** Your Cloudflare Worker URL from Step 6 (`https://tg-gmail-relay.your-subdomain.workers.dev`)
   - Click **Save script properties**. *(Note: The script also falls back to `WEB_APP_EXEC_URL`, though using `WEBHOOK_PROXY_URL` is recommended.)*
3. Return to the **Editor** and run these two functions manually:
   - `setTelegramWebhook`: Registers the Worker webhook with Telegram and clears any pending update queue.
   - `installFifteenMinuteTrigger`: Installs an automatic 15-minute polling trigger. *(💡 To switch to **30 minutes** or **5 minutes**, edit `.everyMinutes(15)` at the bottom of `Code.gs` to `.everyMinutes(30)` or `.everyMinutes(5)` and re-run this function. Google only allows `1 / 5 / 10 / 15 / 30` minute intervals.)*
4. Visit `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo` in your browser. If `url` shows your Worker URL, `pending_update_count` is `0`, and there are no errors, you're live!

---

## Customizing Templates & Prompts

You can tweak quick-reply templates and redirect links directly at the top of `gas/Code.gs` without touching any core logic:

### 1. Change the Telegram Redirect Link (Bot / Personal Account / Group)

Around lines 26 and 50 in `Code.gs`:

```javascript
// Option A: Direct customers to a customer-facing Telegram bot (default)
const CUSTOMER_BOT_USERNAME = 'your_customer_bot';
const CUSTOMER_TG_URL = 'https://t.me/' + CUSTOMER_BOT_USERNAME;

// Option B: Direct customers to your personal TG handle or support group instead:
// const CUSTOMER_TG_URL = 'https://t.me/your_tg_username';
```

### 2. Customize Bilingual One-Tap Templates

Edit `INVITE_ZH` (for Chinese inquiries) and `INVITE_EN` (for foreign-language inquiries) around lines 51–52:

```javascript
const INVITE_ZH =
  '你好，你的邮件我们已经收到，会尽快处理并回复你。如果你觉得通过 Telegram 沟通更方便，欢迎点击下面的链接联系我：\n' +
  CUSTOMER_TG_URL;

const INVITE_EN =
  'Hello, we have received your email and will review it and get back to you as soon as possible. If Telegram is more convenient, please use the link below to contact us:\n' +
  CUSTOMER_TG_URL;
```

**Notes when editing:**
- Use `\n` for line breaks (automatically converted to `<br>` in HTML emails);
- Keep `+ CUSTOMER_TG_URL` intact: `emailBodyHtml_()` automatically detects `CUSTOMER_TG_URL` and turns it into a clickable HTML hyperlink;
- Want a different canned reply (e.g., refund policy, account instructions) or site-specific templates? Add fields to each site object in `SITE_CONFIG` and read them in `sendInviteAction_()`, or add a second button in `buildCaseKeyboard_()`;
- Remember to publish via **Manage deployments → Edit → New version → Deploy** after making edits.

### 3. Customize Other Operator UI Strings (Optional)

- **Reply prompt text:** Search for `sendReplyPrompt_(token)` to customize the prompt message (⚠️ **never remove** `'#CASE:' + token` at the end—it links your reply to the ticket).
- **Status notifications & card labels:** Search for `safeNotify_` and `syncCardVisual_` to translate or adjust the status messages shown in Telegram.

---

## Daily Operations Guide

| Button / Command | Action | Gmail & Card Behavior |
| :--- | :--- | :--- |
| **✉️ Reply** | Opens a reply-to-message prompt (type in Chinese; foreign inquiries are auto-translated to English and sent from the site's domain alias) | Marks Gmail thread as read; card updates to `Replied` (`✅ 已正式回复`) |
| **🔎 Check Status** | Checks Gmail to see if a human reply or pending send already exists in the thread | Closes the ticket & updates the card if already answered in Gmail |
| **💬 Invite to TG** | One-tap sends your preset ZH/EN template via the site's domain alias | **Keeps Gmail unread** & ticket open; button updates to `TG Invite Sent` (`✅ 已发 TG 邀请`) |
| **🗑️ Mark as Spam** | Moves thread to Gmail Spam (disabled once a ticket has been officially replied to) | Marks read & moves to Spam; card updates to `Marked as Spam` (`🗑️ 已标为垃圾邮件`) |
| **📁 Archive** | Archives the thread out of your Gmail Inbox | Marks read & archives; card updates to `Archived` (`📁 已归档`) |
| `/spam` · `/archive` | Shortcut commands sent inside the **Reply** prompt box | Same effect as tapping the corresponding buttons |

---

## Troubleshooting

1. **Sent emails land in spam, or Gmail rejects the alias credentials?**
   - Verify all 3 CNAME records in SMTP2GO **Sender domains** show green checkmarks;
   - Make sure those CNAME records in Cloudflare DNS have the orange proxy cloud **OFF (DNS only / gray cloud)**;
   - Ensure Page 2 of Gmail's "Send mail as" uses your **SMTP2GO SMTP Username**—not your Gmail address.
2. **Edited `Code.gs` or templates, but Telegram still shows old text?**
   - Saving `Code.gs` doesn't update the live endpoint. Go to **Deploy → Manage deployments → Edit → New version → Deploy**.
3. **Sent a test email from your own account and nothing appeared in Telegram?**
   - The script intentionally ignores addresses in `OWN_SENDERS` to avoid infinite loops. Test from an **external email address not listed in `OWN_SENDERS`**, and verify your Gmail filter applied the label while leaving the email unread.
4. **Getting regex syntax errors when running the script?**
   - Double-check that `"runtimeVersion": "V8"` is set in `appsscript.json`.

---

## License

This project is open-sourced under the [MIT License](LICENSE).
````
