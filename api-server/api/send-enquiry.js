import nodemailer from "nodemailer";

// Map every accepted studio value → recipient inbox.
// Add lowercased variants (with and without the trailing "a") so both
// the home-page BookingForm ("sarjapura") and the contact ContactForm
// ("Sarjapur") route to the same address.
const STUDIO_RECIPIENTS = {
  sarjapur: "3mcarcare.sarjapur@gmail.com",
  sarjapura: "3mcarcare.sarjapur@gmail.com",
  "hsr-layout": "3mcarcarehsrlayout@gmail.com",
  "hsr layout": "3mcarcarehsrlayout@gmail.com",
  hsr: "3mcarcarehsrlayout@gmail.com",
};

function pickRecipient(studioRaw) {
  if (!studioRaw) return null;
  const key = String(studioRaw).toLowerCase().trim();
  return STUDIO_RECIPIENTS[key] || null;
}

function esc(v) {
  if (v == null) return "";
  return String(v)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHtml(data, studioLabel) {
  const rows = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Vehicle", data.vehicle],
    ["Service", data.service],
    ["Preferred Date", data.date],
    ["Studio", studioLabel],
  ]
    .filter(([, v]) => v)
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:10px 14px;background:#fafafa;border:1px solid #eee;font-size:12px;font-weight:700;color:#666;text-transform:uppercase;letter-spacing:.6px;width:160px;">${esc(k)}</td>
          <td style="padding:10px 14px;border:1px solid #eee;font-size:14px;color:#111;">${esc(v)}</td>
        </tr>`,
    )
    .join("");

  const msg = data.message
    ? `<p style="margin:16px 0 0;font-size:14px;color:#333;line-height:1.6;background:#fafafa;padding:14px;border-left:3px solid #e30613;">${esc(data.message)}</p>`
    : "";

  return `
  <div style="font-family:Arial,sans-serif;background:#f4f4f4;padding:24px;">
    <div style="max-width:640px;margin:0 auto;background:#fff;padding:28px;border-top:4px solid #e30613;">
      <h2 style="margin:0 0 6px;font-size:20px;color:#111;">New Website Enquiry</h2>
      <p style="margin:0 0 18px;color:#666;font-size:13px;">Received via 3mcarcarestudio.com</p>
      <table style="width:100%;border-collapse:collapse;">${rows}</table>
      ${msg}
      <p style="margin:22px 0 0;font-size:11px;color:#999;">This is an automated email. Reply directly to reach the customer.</p>
    </div>
  </div>`;
}

export default async function handler(req, res) {
  // CORS
  const allowed = process.env.ALLOWED_ORIGIN || "*";
  res.setHeader("Access-Control-Allow-Origin", allowed);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    // Vercel parses JSON bodies automatically for `application/json`.
    // Fall back for other content types.
    const data =
      typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};

    const { name, phone, service, studio } = data;
    if (!name || !phone || !service || !studio) {
      return res
        .status(400)
        .json({ ok: false, error: "Missing required fields (name, phone, service, studio)." });
    }

    const to = pickRecipient(studio);
    if (!to) {
      return res
        .status(400)
        .json({ ok: false, error: `Unknown studio: ${studio}` });
    }

    const studioLabel = to.includes("sarjapur") ? "Sarjapur" : "HSR Layout";

    const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
    if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
      console.error("Missing GMAIL_USER or GMAIL_APP_PASSWORD env vars");
      return res
        .status(500)
        .json({ ok: false, error: "Mail service is not configured." });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    });

    await transporter.sendMail({
      from: `"3M Car Care Studio" <${GMAIL_USER}>`,
      to,
      replyTo: data.email || undefined,
      subject: `New Enquiry — ${service} (${studioLabel})`,
      html: buildHtml(data, studioLabel),
      text: [
        `New enquiry (${studioLabel})`,
        "",
        `Name:    ${data.name}`,
        `Phone:   ${data.phone}`,
        data.email && `Email:   ${data.email}`,
        data.vehicle && `Vehicle: ${data.vehicle}`,
        `Service: ${data.service}`,
        data.date && `Date:    ${data.date}`,
        data.message && "",
        data.message && "Message:",
        data.message && data.message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return res.status(200).json({ ok: true, to });
  } catch (err) {
    console.error("send-enquiry error:", err);
    return res
      .status(500)
      .json({ ok: false, error: "Failed to send enquiry. Please try again." });
  }
}
