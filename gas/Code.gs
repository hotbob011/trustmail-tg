/**
 * TrustMail-TG — 多站域名客服邮箱 + Telegram 自动化客服台（GAS）
 * 中文来信显示原文并用中文回复；非中文来信翻译成中文供运营者阅读，运营者中文回复翻成英文。
 * 密钥仅从 Apps Script Script Properties 读取，请勿硬编码在源码中。
 *
 * 【第一次部署要配置/核对的项目】
 * 1) Apps Script 项目设置 → 脚本属性：BOT_TOKEN、CHAT_ID、WEBHOOK_SECRET；WEBHOOK_PROXY_URL（填写 Cloudflare Worker 地址）。
 * 2) 确保 appsscript.json 已启用 V8 运行时（"runtimeVersion": "V8"）。
 * 3) 核对下方 SITE_CONFIG 的 Gmail Send As 别名、发件人名称和标签名；头像 URL 可选。
 * 4) 核对 OWN_SENDERS：填写主收件 Gmail 地址及所有已验证的发件别名。
 * 5) 部署 Web App 后运行 setTelegramWebhook()；再运行 installFifteenMinuteTrigger()。
 * 6) 运行 verifyBotIdentity() 与 verifyGmailAliases() 确认配置无误。
 */

// Gmail 标签名称就是下面的对象键，必须与 Gmail 中的标签完全一致。
// email 必须已在 Gmail「用这个地址发送邮件 / Send mail as」添加并验证；avatar 可留空。
const SITE_CONFIG = {
  '站点A': { email: 'support@site-a.com', name: 'Site A Support', avatar: '' },
  '站点B': { email: 'support@site-b.com', name: 'Site B Support', avatar: '' }
};
const LABELS = Object.keys(SITE_CONFIG);
const TG_API = 'https://api.telegram.org/bot';

// BOT_TOKEN / CHAT_ID 对应内部运维机器人；客户邀请链接指向客户侧机器人或客服 TG。
const OPS_BOT_USERNAME = 'your_ops_bot';
const CUSTOMER_BOT_USERNAME = 'your_customer_bot';
const MAX_BODY = 4000;
const MAX_TG_MSG = 3600;
const MAX_CARD_CACHE_CHARS = 1800;
const MAX_CASE_BYTES = 8000;
const DEDUPE_LIMIT = 1500;
const CASE_EXPIRE_MS = 14 * 24 * 60 * 60 * 1000;
const CLAIM_MS = 5 * 60 * 1000;
const SCAN_LEASE_MS = 6 * 60 * 1000;
const SCAN_TIME_LIMIT_MS = 270 * 1000;
const REPLY_MATCH_GRACE_MS = 60 * 1000;
const SCAN_PAGE_SIZE = 30;
const PROP = PropertiesService.getScriptProperties();

// 必须核实：主收件地址和所有客服别名。用于识别 Gmail 线程中哪些邮件是自己发出的。
const OWN_SENDERS = [
  'your-main@gmail.com',
  'support@site-a.com',
  'support@site-b.com'
];
const OWN_SENDERS_LOWER = OWN_SENDERS.map(e => String(e || '').trim().toLowerCase()).filter(Boolean);

// 邀请客户来 Telegram 沟通的引导链接与中英文提示语（可按需自定义文案）
const CUSTOMER_TG_URL = 'https://t.me/' + CUSTOMER_BOT_USERNAME;
const INVITE_ZH = '你好，你的邮件我们已经收到，会尽快处理并回复你。如果你觉得通过 Telegram 沟通更方便，欢迎点击下面的链接联系我：\n' + CUSTOMER_TG_URL;
const INVITE_EN = 'Hello, we have received your email and will review it and get back to you as soon as possible. If Telegram is more convenient, please use the link below to contact us:\n' + CUSTOMER_TG_URL;

function config_(key) {
  const value = PROP.getProperty(key);
  if (!value) throw new Error('缺少脚本属性：' + key);
  return value;
}

/** 每 15 分钟运行：近期邮件优先 + 持久游标分页 + 执行租约与超时保护。 */
function checkNewWebsiteEmails() {
  if (!acquireScanLease_()) return;
  const runStartedAt = Date.now();
  try {
    cleanExpiredCases_();
    const query = 'is:unread newer_than:30d {' + LABELS.map(x => 'label:"' + x + '"').join(' ') + '}';
    let cursor = Number(PROP.getProperty('SCAN_CURSOR') || 0);
    const firstPage = GmailApp.search(query, 0, 10);
    let page = GmailApp.search(query, cursor, SCAN_PAGE_SIZE);
    if (!page.length && cursor) {
      cursor = 0;
      page = GmailApp.search(query, 0, SCAN_PAGE_SIZE);
    }
    const byId = {};
    firstPage.concat(page).forEach(t => { byId[t.getId()] = t; });
    const threads = Object.keys(byId).map(k => byId[k]);
    let stoppedEarly = false;

    for (const thread of threads) {
      if (Date.now() - runStartedAt > SCAN_TIME_LIMIT_MS) {
        stoppedEarly = true;
        break;
      }
      const site = siteForThread_(thread);
      if (!site) continue;
      for (const msg of thread.getMessages()) {
        if (Date.now() - runStartedAt > SCAN_TIME_LIMIT_MS) {
          stoppedEarly = true;
          break;
        }
        if (!msg.isUnread() || isOwnMessage_(msg)) continue;
        const messageId = msg.getId();
        if (!claimMessage_(messageId)) continue;
        let createdToken = '';
        try {
          let body = cleanBody_(msg.getPlainBody());
          if (!body) body = cleanBody_(htmlToText_(msg.getBody()));
          const bodyTruncatedBeforeTranslate = Array.from(body).length > MAX_BODY;
          body = clipRaw_(body, MAX_BODY);

          const isEmptyBody = !body;
          const hasLanguageText = !isEmptyBody && hasNaturalLanguageText_(body);
          // 无自然语言文字或空白正文时原样展示，并默认走中文回复路径。
          const isChinese = isEmptyBody || !hasLanguageText || isChineseMessage_(body);
          const displayBody = isEmptyBody || !hasLanguageText || isChinese ? body : translate_(body, 'zh-CN');
          const subject = clip_(msg.getSubject() || '(无主题)', 180);
          const attachments = msg.getAttachments().map(a => a.getName()).filter(Boolean);
          createdToken = createCase_({
            threadId: thread.getId(), messageId, site, isChinese, hasLanguageText, subject,
            from: clip_(msg.getFrom(), 160), sourceDate: msg.getDate().getTime()
          });
          const header = [
            '📩【' + site + '】新邮件',
            '发件人：' + clip_(msg.getFrom(), 160),
            '主题：' + subject,
            '语言：' + (isEmptyBody ? '无纯文本正文（请到 Gmail 查看）' : !hasLanguageText ? '无语言文字（原样显示）' : isChinese ? '中文' : '非中文（译为中文）'),
            attachments.length ? '附件：' + clip_(attachments.join('、'), 350) : '附件：无',
            ''
          ].join('\n');
          const bodyLabel = isEmptyBody
            ? '【邮件正文】\n'
            : !hasLanguageText
              ? '【邮件正文（无语言文字）】\n'
              : isChinese ? '【邮件正文】\n' : '【中文译文】\n';
          const suffix = '\n\n#CASE:' + createdToken;
          const emptyHint = '⚠️ 未提取到纯文本正文（可能为纯图片或特殊 HTML 邮件），请直接到 Gmail 查看原邮件。';
          const available = Math.max(0, MAX_TG_MSG - header.length - bodyLabel.length - suffix.length - 40);
          const bodyText = isEmptyBody ? emptyHint : formatTruncatedBody_(displayBody, available, bodyTruncatedBeforeTranslate);
          const text = header + bodyLabel + bodyText + suffix;
          const keyboard = buildCaseKeyboard_(createdToken, false);
          const sent = telegram_('sendMessage', { chat_id: config_('CHAT_ID'), text, reply_markup: keyboard });

          // Telegram 已确认收到通知。保存精简卡片文本以支持后续状态原地更新。
          let dedupeSaved = false;
          try {
            updateCase_(createdToken, c => {
              c.tgChatId = String(config_('CHAT_ID'));
              c.notifyMessageId = sent.result.message_id;
              c.notifyText = clipRaw_(text, MAX_CARD_CACHE_CHARS);
            });
          } catch (stateErr) {
            safeNotify_('⚠️ TG 通知已送达，但卡片状态保存失败：' + stateErr.message);
          }
          try {
            rememberNotified_(messageId);
            dedupeSaved = true;
          } catch (dedupeErr) {
            safeNotify_('⚠️ TG 通知已送达，但去重记录保存失败：' + dedupeErr.message);
          }
          // 保留邮件在 Gmail 中的未读状态，直到正式回复、标为垃圾或归档后再标为已读。
          if (dedupeSaved) releaseClaim_(messageId);
        } catch (err) {
          if (createdToken) {
            try { PROP.deleteProperty('CASE_' + createdToken); } catch (_) {}
          }
          releaseClaim_(messageId);
          safeNotify_('❌ 邮件处理失败（未记录为已通知，可重试）：' + err.message);
        }
      }
      if (stoppedEarly) break;
    }

    // 仅在未提前超时退出时推进游标，避免跳过尚未处理的邮件线程。
    if (!stoppedEarly) {
      PROP.setProperty('SCAN_CURSOR', String(page.length < SCAN_PAGE_SIZE ? 0 : cursor + page.length));
    }
  } finally {
    releaseScanLease_();
  }
}

/** Telegram Webhook。部署访问权限需允许匿名访问，入口用 URL key 和运营者 ID 保护。 */
function doPost(e) {
  try {
    if (!e || !e.parameter || e.parameter.key !== config_('WEBHOOK_SECRET')) return ok_();
    if (!e.postData || !e.postData.contents) return ok_();
    const update = JSON.parse(e.postData.contents);
    if (isDuplicateUpdate_(update.update_id)) return ok_();
    if (update.callback_query) handleCallback_(update.callback_query);
    else if (update.message) handleOperatorMessage_(update.message);
  } catch (err) {
    safeNotify_('❌ Telegram 操作失败：' + err.message);
  }
  return ok_();
}

function handleCallback_(q) {
  const chatId = q.message && q.message.chat ? String(q.message.chat.id) : '';
  if (!q.from || String(q.from.id) !== config_('CHAT_ID') || chatId !== config_('CHAT_ID')) return;
  const [action, token] = String(q.data || '').split(':');
  let callbackAnswered = false;
  try {
    if (action === 'reply') {
      const c = loadCase_(token);
      assertCaseOpen_(c);
      callbackAnswered = safeAnswerCallback_(q.id, '请回复机器人刚发出的提示消息');
      const promptId = sendReplyPrompt_(token);
      updateCase_(token, x => { x.replyPromptMessageId = promptId; });
      return;
    }
    if (action === 'status') {
      const result = checkReplyStatus_(token);
      callbackAnswered = safeAnswerCallback_(q.id, result.text, true);
      if (!callbackAnswered) safeNotify_('🔎 查询状态（#CASE:' + token + '）：' + result.text);
      return;
    }
    if (action === 'invite') {
      // Gmail 发信较慢，先立即应答按钮避免 Telegram 回调超时报错 query is too old。
      callbackAnswered = safeAnswerCallback_(q.id, '正在发送收件确认与 TG 邀请…');
      sendInviteAction_(token);
      return;
    }
    if (action === 'spam') {
      callbackAnswered = safeAnswerCallback_(q.id, '正在标为垃圾邮件…');
      markSpam_(token, true);
      return;
    }
    if (action === 'archive') {
      callbackAnswered = safeAnswerCallback_(q.id, '正在归档…');
      archiveCase_(token, true);
      return;
    }
    throw new Error('未知按钮操作');
  } catch (err) {
    if (!callbackAnswered) {
      callbackAnswered = safeAnswerCallback_(q.id, '操作失败：' + err.message, true);
    }
    if (!callbackAnswered) {
      safeNotify_('❌ 操作失败：' + err.message);
    }
  }
}

function handleOperatorMessage_(m) {
  if (!m.chat || !m.from || String(m.chat.id) !== config_('CHAT_ID') || String(m.from.id) !== config_('CHAT_ID')) return;
  if (!m.text) return;
  if (!m.reply_to_message) {
    safeNotify_('ℹ️ 请先点击邮件卡片上的「✉️ 回复邮件」，或引用机器人的回复提示消息再发送内容。');
    return;
  }
  const token = caseToken_(m.reply_to_message.text || '');
  if (!token) return;
  const c = loadCase_(token);
  if (String(m.reply_to_message.message_id) !== String(c.replyPromptMessageId)) {
    safeNotify_('⚠️ 这不是该邮件当前有效的回复提示，请重新点“回复邮件”。');
    return;
  }
  const text = m.text.trim();
  if (text === '/spam') return markSpam_(token, false);
  if (text === '/archive') return archiveCase_(token, false);
  sendOperatorReply_(token, text);
}

function sendReplyPrompt_(token) {
  const c = loadCase_(token);
  assertCaseOpen_(c);
  const ruleText = c.hasLanguageText === false
    ? '无语言文字，默认中文发送'
    : (c.isChinese ? '中文发送' : '翻译为英文发送');
  const text = [
    '✏️ 请回复本条提示，写下发给客户的内容（中文即可）',
    '站点：' + c.site,
    '主题：' + c.subject,
    '规则：' + ruleText,
    '#CASE:' + token
  ].join('\n');
  const result = telegram_('sendMessage', {
    chat_id: config_('CHAT_ID'), text,
    reply_markup: { force_reply: true, input_field_placeholder: '输入要发送的中文回复…' }
  });
  return result.result.message_id;
}

function sendOperatorReply_(token, operatorText) {
  const c = loadCase_(token);
  const site = SITE_CONFIG[c.site];
  if (!site) throw new Error('站点发件配置不存在');
  const body = c.isChinese ? operatorText : translate_(operatorText, 'en');
  sendEmailAction_(token, 'reply', body, site);
}

function sendInviteAction_(token) {
  const c = loadCase_(token);
  const site = SITE_CONFIG[c.site];
  if (!site) throw new Error('站点发件配置不存在');
  sendEmailAction_(token, 'invite', c.isChinese ? INVITE_ZH : INVITE_EN, site);
}

/**
 * 每个动作独立防重：确认/邀请不会关闭 Case，正式回复才会。
 * 始终基于客户原始邮件 message.reply()，避免先发邀请后再用 thread.reply() 回复给客服别名自己。
 */
function sendEmailAction_(token, action, body, site) {
  const current = loadCase_(token);
  assertCaseOpen_(current);
  const fingerprint = buildBodyFingerprint_(body);
  reserveAction_(token, action, fingerprint);
  let returnedMessage = null;
  try {
    const sourceMsg = GmailApp.getMessageById(current.messageId);
    if (!sourceMsg) throw new Error('原客户邮件不存在');
    const thread = sourceMsg.getThread();
    const html = emailBodyHtml_(body) + signature_(site);
    returnedMessage = sourceMsg.reply(body, { from: site.email, name: site.name, htmlBody: html });

    const sentId = returnedMessage && returnedMessage.getId ? returnedMessage.getId() : '';
    updateCase_(token, c => {
      c.actions[action] = {
        state: 'sent', messageId: sentId, sentAt: Date.now(),
        expectedDigest: fingerprint.digest, expectedPrefix: fingerprint.prefix
      };
      if (action === 'reply') {
        c.status = 'replied';
        c.sentAt = Date.now();
        c.replyPromptMessageId = null;
      }
    });

    if (action === 'reply') {
      try { if (thread) thread.markRead(); } catch (e) { safeNotify_('⚠️ 邮件已发送，但 Gmail 标记已读失败：' + e.message); }
    }
    const statusLabel = action === 'reply' ? '✅ 已正式回复' : '💬 已发送 TG 邀请（待正式回复）';
    syncCardVisual_(token, statusLabel, action === 'reply' ? 'replied' : 'invited');

    const label = action === 'reply' ? '回复邮件' : '收件确认与 TG 邀请';
    safeNotify_('✅ 已发送【' + label + '】\n站点：' + current.site + '\n主题：' + current.subject);
  } catch (err) {
    // 外部邮件服务异常不能证明“未发送”。进入待核实，禁止盲目重发。
    try {
      updateCase_(token, c => {
        const a = c.actions[action] || {};
        if (a.state !== 'sent') {
          a.state = 'uncertain';
          a.error = clipRaw_(String(err.message), 200);
          a.updatedAt = Date.now();
          c.actions[action] = a;
          c.status = 'uncertain';
        }
      });
    } catch (_) {}
    safeNotify_('⚠️ 发送结果待核实。请先查询 Gmail 已发送邮件；确认未发出前不要重试。\n' + err.message);
    throw err;
  }
}

function reserveAction_(token, action, fingerprint) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) throw new Error('系统繁忙，请稍后再试');
  try {
    const c = loadCase_(token);
    assertCaseOpen_(c);
    const a = c.actions[action] || { state: 'pending' };
    if (a.state === 'sent') throw new Error('该操作已发送，不能重复发送');
    if (a.state === 'sending') {
      if (Date.now() - (a.startedAt || Date.now()) > CLAIM_MS) {
        a.state = 'uncertain'; a.updatedAt = Date.now(); c.actions[action] = a; c.status = 'uncertain';
        updateCaseUnlocked_(token, c);
        throw new Error('发送状态已超时并转为待核实，请先查询 Gmail');
      }
      throw new Error('该操作正在发送，请稍候');
    }
    if (a.state === 'uncertain' || c.status === 'uncertain') throw new Error('发送结果待核实，请先检查 Gmail，不可直接重试');
    a.state = 'sending';
    a.startedAt = Date.now();
    a.expectedDigest = fingerprint.digest;
    a.expectedPrefix = fingerprint.prefix;
    c.actions[action] = a;
    updateCaseUnlocked_(token, c);
  } finally { lock.releaseLock(); }
}

function assertCaseOpen_(c) {
  if (c.status === 'replied') throw new Error('该邮件已经正式回复');
  if (c.status === 'spam' || c.status === 'archived') throw new Error('该邮件已关闭');
  if (c.status === 'uncertain') throw new Error('发送结果待核实，请先查询 Gmail');
}

function checkReplyStatus_(token) {
  let c = loadCase_(token);
  if (c.status === 'replied') return { text: '已回复', alreadyReplied: true };
  if (c.status === 'spam') return { text: '已标为垃圾邮件', alreadyReplied: false };
  if (c.status === 'archived') return { text: '已归档', alreadyReplied: false };
  if (hasStaleSending_(c)) {
    updateCase_(token, x => {
      Object.keys(x.actions).forEach(k => {
        const a = x.actions[k];
        if (a.state === 'sending' && Date.now() - (a.startedAt || 0) > CLAIM_MS) a.state = 'uncertain';
      });
      x.status = 'uncertain';
    });
    c = loadCase_(token);
  }
  const thread = GmailApp.getThreadById(c.threadId);
  if (!thread) return { text: '找不到 Gmail 线程', alreadyReplied: false };
  const result = inspectThreadReply_(thread, c);
  if (result.externalReply) {
    updateCase_(token, x => { x.status = 'replied'; x.sentAt = result.date || Date.now(); });
    syncCardVisual_(token, '✅ 已回复（Gmail 中检测到客服回信）', 'replied');
    return { text: '已回复（Gmail 中检测到客服回信）', alreadyReplied: true };
  }
  if (result.resolvedAction) {
    resolveUncertainAction_(token, result);
    const latest = loadCase_(token);
    if (latest.status === 'replied') {
      syncCardVisual_(token, '✅ 已正式回复（已在 Gmail 中核实）', 'replied');
      return { text: '已回复（已在 Gmail 中核实）', alreadyReplied: true };
    }
    syncCardVisual_(token, '💬 已核实 TG 邀请发出（待正式回复）', 'invited');
    return { text: '已核实固定邮件已发出；仍可继续处理客户问题', alreadyReplied: false };
  }
  if (c.status === 'uncertain' || hasUncertainAction_(c)) {
    return { text: '暂未在 Gmail 线程中确认发送结果；为防重复发送，请人工检查 Gmail 已发送邮件', alreadyReplied: false };
  }
  return { text: '尚未正式回复', alreadyReplied: false };
}

/**
 * 扫描线程中原邮件之后的己方邮件。
 * - 使用 60 秒时钟/秒级截断宽容窗口。
 * - 优先使用去引用后的正文 SHA-256 摘要精确比对，避免短文本或引用历史误匹配。
 */
function inspectThreadReply_(thread, c) {
  const known = {};
  Object.keys(c.actions || {}).forEach(k => {
    const a = c.actions[k];
    if (a && a.messageId) known[a.messageId] = true;
  });
  let afterOriginal = false;
  for (const msg of thread.getMessages()) {
    if (msg.getId() === c.messageId) { afterOriginal = true; continue; }
    if (afterOriginal && !known[msg.getId()] && isOwnMessage_(msg)) {
      const date = msg.getDate().getTime();
      const rawPlain = msg.getPlainBody() || '';
      const cleanedNorm = normalizeText_(cleanBody_(rawPlain));
      const fullNorm = normalizeText_(rawPlain);
      const cleanedDigest = sha256Hex_(cleanedNorm);
      let matchedKnownSent = false;

      for (const action of Object.keys(c.actions || {})) {
        const state = c.actions[action];
        if (!state) continue;
        const legacyExpected = normalizeText_(state.expectedBody || state.body || '');
        const digestMatch = state.expectedDigest && cleanedDigest === state.expectedDigest;
        const prefixMatch = state.expectedPrefix && state.expectedPrefix.length >= 24 && (cleanedNorm.includes(state.expectedPrefix) || fullNorm.includes(state.expectedPrefix));
        const legacyMatch = legacyExpected && (cleanedNorm === legacyExpected || (legacyExpected.length >= 24 && fullNorm.includes(legacyExpected)));
        if (!digestMatch && !prefixMatch && !legacyMatch) continue;

        if (state.state === 'uncertain' || state.state === 'sending') {
          if (date >= (state.startedAt || 0) - REPLY_MATCH_GRACE_MS) {
            return { resolvedAction: action, messageId: msg.getId(), date };
          }
        }
        if (state.state === 'sent') {
          matchedKnownSent = true;
          break;
        }
      }
      if (matchedKnownSent) continue;
      return { externalReply: true, date };
    }
  }
  return { externalReply: false };
}

function resolveUncertainAction_(token, result) {
  updateCase_(token, c => {
    const action = c.actions[result.resolvedAction];
    if (action && (action.state === 'uncertain' || action.state === 'sending')) {
      action.state = 'sent'; action.messageId = result.messageId; action.sentAt = result.date;
      delete action.error;
      if (result.resolvedAction === 'reply') { c.status = 'replied'; c.sentAt = result.date; }
    }
    const stillUncertain = Object.keys(c.actions).some(k => c.actions[k].state === 'uncertain');
    if (!stillUncertain && c.status === 'uncertain' && result.resolvedAction !== 'reply') c.status = 'pending';
  });
}

function hasStaleSending_(c) {
  return Object.keys(c.actions || {}).some(k => {
    const a = c.actions[k];
    return a.state === 'sending' && a.startedAt && Date.now() - a.startedAt > CLAIM_MS;
  });
}
function hasUncertainAction_(c) {
  return Object.keys(c.actions || {}).some(k => c.actions[k].state === 'uncertain');
}

function markSpam_(token, silentNotify) {
  const c = loadCase_(token);
  if (c.status === 'replied') throw new Error('该邮件已正式回复，禁止标为垃圾');
  if (c.status === 'spam' || c.status === 'archived') throw new Error('该邮件已关闭');
  const thread = GmailApp.getThreadById(c.threadId);
  if (!thread) throw new Error('Gmail 线程不存在');
  try { thread.markRead(); } catch (_) {}
  thread.moveToSpam();
  updateCase_(token, x => { x.status = 'spam'; x.replyPromptMessageId = null; });
  syncCardVisual_(token, '🗑️ 已标为垃圾邮件', 'closed');
  if (!silentNotify) safeNotify_('✅ 已标为垃圾并更新原卡片状态。');
}

function archiveCase_(token, silentNotify) {
  const c = loadCase_(token);
  if (c.status === 'spam' || c.status === 'archived') throw new Error('该邮件已关闭');
  const thread = GmailApp.getThreadById(c.threadId);
  if (!thread) throw new Error('Gmail 线程不存在');
  try { thread.markRead(); } catch (_) {}
  thread.moveToArchive();
  updateCase_(token, x => { x.status = 'archived'; x.replyPromptMessageId = null; });
  syncCardVisual_(token, '📁 已归档', 'closed');
  if (!silentNotify) safeNotify_('✅ 已归档并更新原卡片状态。');
}

function buildCaseKeyboard_(token, invited) {
  const inviteBtn = invited
    ? { text: '✅ 已发 TG 邀请', callback_data: 'status:' + token }
    : { text: '💬 邀请客户来 TG', callback_data: 'invite:' + token };
  return {
    inline_keyboard: [
      [{ text: '✉️ 回复邮件', callback_data: 'reply:' + token }, { text: '🔎 查询状态', callback_data: 'status:' + token }],
      [inviteBtn],
      [{ text: '🗑️ 标为垃圾', callback_data: 'spam:' + token }, { text: '📁 归档', callback_data: 'archive:' + token }]
    ]
  };
}

function syncCardVisual_(token, statusLine, mode) {
  try {
    const c = loadCase_(token);
    if (!c.tgChatId || !c.notifyMessageId) return;
    const replyMarkup = mode === 'replied'
      ? { inline_keyboard: [[{ text: '✅ 已回复 · 查看状态', callback_data: 'status:' + token }]] }
      : mode === 'invited'
        ? buildCaseKeyboard_(token, true)
        : { inline_keyboard: [] };

    if (c.notifyText) {
      const base = stripCardStatusFooter_(c.notifyText);
      const updatedText = clipRaw_(base, MAX_TG_MSG - 80) + '\n\n📌 状态：' + statusLine;
      telegram_('editMessageText', {
        chat_id: c.tgChatId,
        message_id: c.notifyMessageId,
        text: updatedText,
        reply_markup: replyMarkup
      });
      return;
    }
    telegram_('editMessageReplyMarkup', {
      chat_id: c.tgChatId,
      message_id: c.notifyMessageId,
      reply_markup: replyMarkup
    });
  } catch (_) {
    // 卡片可能已被运营者手动删除或内容未变化，忽略视觉更新异常以免影响主流程。
  }
}

function stripCardStatusFooter_(text) {
  return String(text || '').replace(/\n\n📌 状态：[\s\S]*$/, '').trim();
}

function safeAnswerCallback_(id, text, alert) {
  try {
    telegram_('answerCallbackQuery', { callback_query_id: id, text: clipRaw_(String(text), 190), show_alert: !!alert });
    return true;
  } catch (_) {
    return false;
  }
}

function isDuplicateUpdate_(updateId) {
  if (!updateId) return false;
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(2000);
  try {
    const cache = CacheService.getScriptCache();
    const key = 'TG_UPD_' + updateId;
    if (cache.get(key)) return true;
    cache.put(key, '1', 21600);
    return false;
  } finally {
    if (locked) lock.releaseLock();
  }
}

function acquireScanLease_() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(2000)) return false;
  try {
    const until = Number(PROP.getProperty('SCAN_LEASE_UNTIL') || 0);
    if (until > Date.now()) return false;
    PROP.setProperty('SCAN_LEASE_UNTIL', String(Date.now() + SCAN_LEASE_MS));
    return true;
  } finally { lock.releaseLock(); }
}
function releaseScanLease_() {
  try { PROP.deleteProperty('SCAN_LEASE_UNTIL'); } catch (_) {}
}

function claimMessage_(id) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return false;
  try {
    if (wasNotified_(id)) return false;
    const key = 'CLAIM_' + id, until = Number(PROP.getProperty(key) || 0);
    if (until > Date.now()) return false;
    PROP.setProperty(key, String(Date.now() + CLAIM_MS));
    return true;
  } finally { lock.releaseLock(); }
}
function releaseClaim_(id) { PROP.deleteProperty('CLAIM_' + id); }

function rememberNotified_(id) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) throw new Error('记录去重状态失败');
  try {
    const ids = notifiedIds_();
    if (!ids.includes(id)) ids.push(id);
    const keep = ids.slice(-DEDUPE_LIMIT);
    PROP.getKeys().filter(k => /^NOTIFIED_\d+$/.test(k)).forEach(k => PROP.deleteProperty(k));
    for (let i = 0; i < keep.length; i += 100) PROP.setProperty('NOTIFIED_' + Math.floor(i / 100), JSON.stringify(keep.slice(i, i + 100)));
  } finally { lock.releaseLock(); }
}
function wasNotified_(id) { return notifiedIds_().includes(id); }
function notifiedIds_() {
  return PROP.getKeys()
    .filter(k => /^NOTIFIED_\d+$/.test(k))
    .sort((a, b) => Number(a.slice(9)) - Number(b.slice(9)))
    .flatMap(k => {
      try { return JSON.parse(PROP.getProperty(k) || '[]'); } catch (_) { return []; }
    });
}

function createCase_(d) {
  const token = Utilities.getUuid().replace(/-/g, '').slice(0, 12);
  saveCase_(token, {
    token, threadId: d.threadId, messageId: d.messageId, site: d.site,
    isChinese: d.isChinese, hasLanguageText: d.hasLanguageText !== false,
    subject: d.subject, from: d.from,
    sourceDate: d.sourceDate, status: 'pending', createdAt: Date.now(), sentAt: null,
    tgChatId: null, notifyMessageId: null, notifyText: '', replyPromptMessageId: null,
    actions: {}
  });
  return token;
}

function saveCase_(token, c) {
  let json = JSON.stringify(c);
  if (utf8ByteLength_(json) > MAX_CASE_BYTES && c.notifyText) {
    c.notifyText = clipRaw_(c.notifyText, 600);
    json = JSON.stringify(c);
  }
  if (utf8ByteLength_(json) > MAX_CASE_BYTES && c.notifyText) {
    c.notifyText = '';
    json = JSON.stringify(c);
  }
  PROP.setProperty('CASE_' + token, json);
}

function utf8ByteLength_(str) {
  return Utilities.newBlob(String(str || ''), 'text/plain', 'size.txt').getBytes().length;
}

function loadCase_(token) {
  if (!token) throw new Error('缺少 Case Token');
  const raw = PROP.getProperty('CASE_' + token);
  if (!raw) throw new Error('关联记录已过期或不存在');
  const c = JSON.parse(raw);
  if (Date.now() - c.createdAt > CASE_EXPIRE_MS) {
    PROP.deleteProperty('CASE_' + token);
    throw new Error('关联记录已过期（超过 14 天）');
  }
  c.token = token;
  c.actions = c.actions || {};
  if (typeof c.hasLanguageText !== 'boolean') c.hasLanguageText = true;
  return c;
}
function updateCase_(token, fn) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) throw new Error('状态更新繁忙');
  try { const c = loadCase_(token); fn(c); updateCaseUnlocked_(token, c); }
  finally { lock.releaseLock(); }
}
function updateCaseUnlocked_(token, c) { delete c.token; saveCase_(token, c); }
function cleanExpiredCases_() {
  const now = Date.now();
  PROP.getKeys().filter(k => k.startsWith('CASE_')).forEach(k => {
    try { const c = JSON.parse(PROP.getProperty(k) || '{}'); if (now - c.createdAt > CASE_EXPIRE_MS) PROP.deleteProperty(k); }
    catch (_) { PROP.deleteProperty(k); }
  });
  PROP.getKeys().filter(k => k.startsWith('CLAIM_')).forEach(k => {
    if (Number(PROP.getProperty(k) || 0) < now) PROP.deleteProperty(k);
  });
}

function isChineseMessage_(text) {
  if (!text) return true;
  const kana = /[\u3040-\u30ff]/.test(text);
  const hangul = /[\uac00-\ud7af]/.test(text);
  const cyrillic = /[\u0400-\u04ff]/.test(text);
  if (kana || hangul || cyrillic) return false;
  const letters = text.match(/\p{L}/gu) || [];
  const han = text.match(/\p{Script=Han}/gu) || [];
  if (han.length >= 4) return true;
  return letters.length > 0 && han.length / letters.length > 0.15;
}
function hasNaturalLanguageText_(text) {
  const languageText = String(text || '')
    .replace(/https?:\/\/\S+|www\.\S+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/gi, ' ');
  return /\p{L}/u.test(languageText);
}
function translate_(text, target) {
  if (!text) return '';
  try { return LanguageApp.translate(text, '', target); }
  catch (e) { throw new Error('Google 翻译失败：' + e.message); }
}

function cleanBody_(text) {
  const lines = String(text || '').split(/\r?\n/);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (/^(On .+wrote:|.+于.+写道：|-{3,}\s*Original Message|-{3,}\s*Forwarded message|__________+)$/i.test(trimmed)) break;
    if (/^(From|发件人)\s*:/i.test(trimmed)) {
      const lookahead = lines.slice(i + 1, i + 4).join('\n');
      if (/^(Sent|Date|To|Subject|发送时间|日期|收件人|主题)\s*:/im.test(lookahead)) break;
    }
    if (/^\s*>/.test(lines[i]) || /^--\s*$/.test(trimmed)) continue;
    out.push(lines[i]);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function htmlToText_(html) {
  return String(html || '')
    .replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<br\s*\/?>|<\/p>|<\/div>|<\/tr>|<\/li>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function clipRaw_(value, max) {
  const chars = Array.from(String(value || ''));
  return chars.length <= max ? chars.join('') : chars.slice(0, Math.max(0, max)).join('');
}
function clip_(value, max) {
  const chars = Array.from(String(value || ''));
  return chars.length <= max ? chars.join('') : chars.slice(0, Math.max(0, max)).join('') + '…';
}
function formatTruncatedBody_(value, max, forceTruncatedSuffix) {
  const chars = Array.from(String(value || ''));
  if (chars.length <= max) {
    return forceTruncatedSuffix ? chars.join('') + '…（原邮件过长已截断，完整内容请看 Gmail）' : chars.join('');
  }
  return chars.slice(0, Math.max(0, max)).join('') + '…（已截断，完整内容请看 Gmail）';
}

function siteForThread_(thread) {
  const names = thread.getLabels().map(l => l.getName());
  return LABELS.find(x => names.includes(x)) || '';
}
function emailAddress_(from) {
  const raw = String(from || '').trim().toLowerCase();
  const bracketMatch = raw.match(/<([^>]+)>/);
  if (bracketMatch) return bracketMatch[1].trim();
  const emailMatch = raw.match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/);
  return emailMatch ? emailMatch[0] : raw;
}
function isOwnMessage_(msg) { return OWN_SENDERS_LOWER.includes(emailAddress_(msg.getFrom())); }
function caseToken_(text) { const m = String(text || '').match(/#CASE:([a-f0-9]{12})/i); return m && m[1]; }
function normalizeText_(text) { return String(text || '').replace(/\s+/g, ' ').trim(); }

function sha256Hex_(text) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(text || ''), Utilities.Charset.UTF_8);
  return bytes.map(b => ('0' + (b & 0xff).toString(16)).slice(-2)).join('');
}
function buildBodyFingerprint_(body) {
  const norm = normalizeText_(body);
  return {
    digest: sha256Hex_(norm),
    prefix: clipRaw_(norm, 120)
  };
}

function signature_(site) {
  const image = site.avatar ? '<img src="' + esc_(site.avatar) + '" width="56" height="56" style="border-radius:50%;object-fit:cover">' : '';
  return '<table style="margin-top:20px;border-top:1px solid #ddd;padding-top:12px;font:14px Arial;color:#333"><tr><td>' + image + '</td><td style="padding-left:12px"><b>' + esc_(site.name) + '</b><br>' + esc_(site.email) + '</td></tr></table>';
}
function esc_(s) { return String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c])); }
function emailBodyHtml_(text) {
  const escapedUrl = esc_(CUSTOMER_TG_URL);
  const anchor = '<a href="' + CUSTOMER_TG_URL + '" target="_blank" rel="noopener noreferrer">' + escapedUrl + '</a>';
  const content = esc_(text).split(escapedUrl).join(anchor).replace(/\n/g, '<br>');
  return '<div style="font-family:Arial,sans-serif;line-height:1.6">' + content + '</div>';
}
function safeNotify_(text) { try { telegram_('sendMessage', { chat_id: config_('CHAT_ID'), text: text }); } catch (_) {} }
function telegram_(method, payload) {
  const response = UrlFetchApp.fetch(TG_API + config_('BOT_TOKEN') + '/' + method, {
    method: 'post', contentType: 'application/json', payload: JSON.stringify(payload), muteHttpExceptions: true
  });
  const status = response.getResponseCode();
  const raw = response.getContentText();
  let data;
  try {
    data = JSON.parse(raw);
  } catch (_) {
    throw new Error('Telegram 响应异常（HTTP ' + status + '）：' + clipRaw_(raw, 120));
  }
  if (status < 200 || status >= 300 || !data.ok) {
    throw new Error('Telegram：' + (data.description || status));
  }
  return data;
}

/** 首次配置后可手动运行，确认脚本属性 BOT_TOKEN 属于内部邮件机器人。 */
function verifyBotIdentity() {
  const result = telegram_('getMe', {});
  const actual = result.result && result.result.username;
  if (actual !== OPS_BOT_USERNAME) {
    throw new Error('BOT_TOKEN 对应 @' + actual + '，应配置为 @' + OPS_BOT_USERNAME + ' 的 Token');
  }
  return '内部邮件机器人身份正确：@' + actual;
}

/** 首次部署前运行：确认所有站点的客服地址都已在 Gmail 中添加并验证为发件别名。 */
function verifyGmailAliases() {
  const aliases = GmailApp.getAliases().map(x => x.toLowerCase());
  const required = LABELS.map(label => SITE_CONFIG[label].email.toLowerCase());
  const missing = required.filter(email => !aliases.includes(email));
  if (missing.length) throw new Error('以下客服地址不是当前 Gmail 可用的发件别名：' + missing.join(', '));
  return '所有站点的 Gmail 发件别名均可用。';
}

/**
 * Web App 部署后运行一次：注册 Telegram Webhook。
 * 若使用 Cloudflare Worker 中转，可将 Worker 网址填入脚本属性 WEBHOOK_PROXY_URL（同时兼容 WEB_APP_EXEC_URL）。
 */
function setTelegramWebhook() {
  verifyBotIdentity();
  const proxyUrl = (PROP.getProperty('WEBHOOK_PROXY_URL') || '').trim();
  const manualUrl = (PROP.getProperty('WEB_APP_EXEC_URL') || '').trim();
  const autoUrl = String(ScriptApp.getService().getUrl() || '').trim();
  const rawUrl = proxyUrl || manualUrl || autoUrl;
  const validGasUrl = /^https:\/\/script\.google\.com\/(?:a\/macros\/[^/]+\/|macros\/(?:u\/\d+\/)?)s\/[^/?#]+\/exec$/;
  const validHttpsProxy = /^https:\/\/[a-z0-9.-]+(?:\/.*)?$/i;
  if (!validGasUrl.test(rawUrl) && !validHttpsProxy.test(rawUrl)) {
    throw new Error('没有有效的 Webhook 地址。请填写 Cloudflare Worker HTTPS 地址到 WEBHOOK_PROXY_URL。');
  }
  const cleanUrl = rawUrl.replace(/\/+$/, '');
  const sep = cleanUrl.includes('?') ? '&' : '?';
  const webhookUrl = cleanUrl + sep + 'key=' + encodeURIComponent(config_('WEBHOOK_SECRET'));
  const result = telegram_('setWebhook', {
    url: webhookUrl,
    allowed_updates: ['message', 'callback_query'],
    drop_pending_updates: true
  });
  return result.result ? 'Telegram Webhook 设置成功：' + cleanUrl : 'Telegram Webhook 设置失败。';
}
function ok_() { return ContentService.createTextOutput('ok'); }

/** 部署后运行一次：移除旧扫描/同步触发器，并改成每 15 分钟扫描邮件。 */
function installFifteenMinuteTrigger() {
  const names = ['checkNewWebsiteEmails', 'syncAndCleanup', 'installMinuteTriggers', 'installFiveMinuteTrigger', 'installFifteenMinuteTrigger'];
  ScriptApp.getProjectTriggers().forEach(t => { if (names.includes(t.getHandlerFunction())) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('checkNewWebsiteEmails').timeBased().everyMinutes(15).create();
}
