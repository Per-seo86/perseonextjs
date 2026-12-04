import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Solo questi destinatari sono ammessi: senza whitelist chiunque potrebbe
// usare l'endpoint per inviare email arbitrarie tramite il nostro SMTP.
const ALLOWED_RECIPIENTS = ['info@perseo.biz', 'urgente@perseo.biz'];

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Stringa casuale tipo "nQHwKFbzXnMTUssrEHi": una sola parola lunga,
// senza spazi, con maiuscole sparse nel mezzo.
const looksRandom = (s: string) =>
  !/\s/.test(s) && s.length >= 12 && (s.slice(1).match(/[A-Z]/g) ?? []).length >= 3;

// Gmail con tanti punti nella parte locale (u.n.oy.e.duxe.3.9@gmail.com):
// tipico dei bot, Gmail ignora i punti quindi generano varianti infinite.
const dottedGmail = (e: string) => {
  const [local, domain] = e.toLowerCase().split('@');
  return /^(gmail|googlemail)\.com$/.test(domain ?? '') && (local.match(/\./g) ?? []).length >= 3;
};

// Ai bot rispondiamo "ok" senza inviare nulla, così non capiscono di essere bloccati.
const silentOk = (reason: string) => {
  console.warn('Form contatti: richiesta scartata (' + reason + ')');
  return NextResponse.json({ ok: true });
};

export async function POST(req: NextRequest) {
  try {
    const { nome, email, oggetto, messaggio, recipientEmail, website, t } = await req.json();

    if (!nome || !email || !oggetto || !messaggio) {
      return NextResponse.json({ error: 'Campi mancanti' }, { status: 400 });
    }
    if ([nome, email, oggetto, messaggio].some((v) => typeof v !== 'string')) {
      return NextResponse.json({ error: 'Dati non validi' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email) || email.length > 200 || nome.length > 200 ||
        oggetto.length > 300 || messaggio.length > 5000) {
      return NextResponse.json({ error: 'Dati non validi' }, { status: 400 });
    }

    if (website) return silentOk('honeypot');
    const elapsed = Date.now() - Number(t);
    if (!t || !Number.isFinite(elapsed) || elapsed < 3000 || elapsed > 24 * 60 * 60 * 1000) {
      return silentOk('tempo');
    }
    if (dottedGmail(email)) return silentOk('gmail con punti');
    if (looksRandom(nome) || looksRandom(oggetto) || looksRandom(messaggio.trim())) {
      return silentOk('testo casuale');
    }

    const to = ALLOWED_RECIPIENTS.includes(recipientEmail) ? recipientEmail : ALLOWED_RECIPIENTS[0];

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${nome}" <${process.env.SMTP_USER}>`,
      replyTo: email,
      to,
      subject: oggetto,
      text: `Nome: ${nome}\nEmail: ${email}\n\n${messaggio}`,
      html: `
        <p><strong>Nome:</strong> ${escapeHtml(nome)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <hr />
        <p>${escapeHtml(messaggio).replace(/\n/g, '<br />')}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Errore invio email:', err);
    return NextResponse.json({ error: 'Errore interno' }, { status: 500 });
  }
}
