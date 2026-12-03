import nodemailer from "nodemailer";

const RECIPIENT = process.env.CONTACT_TO_EMAIL || "auduviktoria@gmail.com";

const SERVICES = [
  "Building Construction",
  "Building Materials & Scaffolding",
  "Estate Management",
  "Fumigation",
  "Interior & Exterior Decoration",
  "Farming",
  "Import & Export",
  "General Contracts & Supply",
  "General Merchandise & Trading",
  "Other Enquiry",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field, bots usually do.
  if (clean(body.company_website, 200)) {
    return Response.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const service = clean(body.service, 80);
  const message = clean(body.message, 5000);

  if (!name || !email || !phone || !service || !message) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!SERVICES.includes(service)) {
    return Response.json({ error: "Please select a valid service." }, { status: 400 });
  }

  const user = process.env.GMAIL_USER?.trim();
  // Google shows app passwords in groups of 4 ("abcd efgh ijkl mnop"); spaces aren't part of it.
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) {
    console.error("Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is not set.");
    return Response.json(
      { error: "The enquiry service is not configured yet. Please try again later." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Service", service],
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;color:#101820">
      <h2 style="margin:0 0 4px">New website enquiry</h2>
      <p style="margin:0 0 20px;color:#666">Sent from the Ojochononu Ventures contact form</p>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 12px;border:1px solid #e5e5e5;background:#f5f5f3;font-weight:bold;width:110px">${label}</td>
            <td style="padding:8px 12px;border:1px solid #e5e5e5">${escapeHtml(value)}</td>
          </tr>`
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px">Message</h3>
      <p style="white-space:pre-wrap;line-height:1.6;margin:0">${escapeHtml(message)}</p>
    </div>`;

  const text = `New website enquiry\n\n${rows
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n")}\n\nMessage:\n${message}`;

  try {
    await transporter.sendMail({
      from: `"Ojochononu Ventures Website" <${user}>`,
      to: RECIPIENT,
      replyTo: { name, address: email },
      subject: `Website Enquiry – ${service} – ${name}`,
      text,
      html,
    });
  } catch (error) {
    console.error("Contact form: failed to send email.", error);
    return Response.json(
      { error: "We couldn't send your enquiry right now. Please try again shortly." },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
