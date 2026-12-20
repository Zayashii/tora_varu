// Сайтаас ирсэн мэдэгдлийг Тора Варугийн баг руу Resend-ээр илгээнэ.
// RESEND_API_KEY, MEETING_EMAIL_FROM, MEETING_EMAIL_TO (уулзалтын маягттай ижил).

const DEFAULT_TO = ['munkhzaya@toravaru.mn', 'baldandorj.v@gmail.com'];

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function teamRecipients() {
  const list = (process.env.MEETING_EMAIL_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return list.length ? list : DEFAULT_TO;
}

/** rows: [[шошго, утга], ...] */
export async function sendTeamEmail({ subject, title, rows, footer, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return 'skipped';

  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0d1b2a">
<h2 style="margin:0 0 16px;font-size:20px">${escapeHtml(title)}</h2>
<table style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#586477;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(String(v))}</td></tr>`
    )
    .join('')}</table>
${footer ? `<p style="margin:20px 0 0;color:#586477;font-size:13px">${escapeHtml(footer)}</p>` : ''}
</div>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.MEETING_EMAIL_FROM || 'Тора Вару сайт <noreply@toravaru.mn>',
      to: teamRecipients(),
      reply_to: replyTo || undefined,
      subject,
      text,
      html,
    }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`resend ${res.status}: ${await res.text()}`);
  return 'sent';
}
