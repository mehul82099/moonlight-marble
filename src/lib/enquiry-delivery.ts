import { z } from "zod";
import nodemailer from "nodemailer";

export const enquirySchema = z.object({
  region: z.enum(["domestic", "international"]),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number with country code.")
    .max(30),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  cityOrPostal: z
    .string()
    .trim()
    .min(2, "Please enter your city, country, or postal/PIN code.")
    .max(120),
  customerRole: z.enum(["homeowner", "designer"]),
  preferredConfiguration: z.string().trim().max(150).optional().default(""),
  spaceDimensions: z.string().trim().max(150).optional().default(""),
  notes: z.string().trim().max(1500).optional().default(""),
  pageUrl: z.string().trim().max(500).optional().default(""),
  /** Honeypot field — must stay blank */
  website: z.string().max(200).optional().default(""),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;

export type DeliveryResult =
  | { ok: true; transport: "resend" | "smtp" | "webhook"; referenceId: string }
  | {
      ok: false;
      code: "DELIVERY_UNCONFIGURED" | "DELIVERY_FAILED";
      message: string;
    };

function formatEnquiryText(data: EnquiryPayload): string {
  return [
    `New Consultation Enquiry — Moonlight Star Marble Hub`,
    `--------------------------------------------------`,
    `Region: ${data.region === "international" ? "International" : "India / Domestic"}`,
    `Name: ${data.fullName}`,
    `Phone / WhatsApp: ${data.phone}`,
    `Email: ${data.email || "Not provided"}`,
    `City / Postal Code: ${data.cityOrPostal}`,
    `Client Type: ${data.customerRole === "designer" ? "Interior Designer / Architect" : "Homeowner"}`,
    `Configuration Interest: ${data.preferredConfiguration || "General Custom Temple"}`,
    `Space Dimensions: ${data.spaceDimensions || "Not provided"}`,
    `Page URL: ${data.pageUrl || "Direct"}`,
    `Notes: ${data.notes || "None"}`,
    `Submitted At: ${new Date().toISOString()}`,
  ].join("\n");
}

/**
 * Dispatches verified enquiries via a real configured transport (Resend, SMTP, or Webhook).
 * Never simulates success when no delivery transport is configured.
 */
export async function deliverEnquiry(data: EnquiryPayload): Promise<DeliveryResult> {
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() || "enquiries@moonlightstarmarblehub.local";

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpSecure = process.env.SMTP_SECURE === "true";

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();

  const subject = `New Temple Consultation (${data.region.toUpperCase()}): ${data.fullName}`;
  const textBody = formatEnquiryText(data);

  // 1. Resend API delivery
  if (resendKey && toEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject,
          text: textBody,
          ...(data.email ? { reply_to: data.email } : {}),
        }),
      });
      if (!res.ok) {
        const errBody = await res.text();
        return {
          ok: false,
          code: "DELIVERY_FAILED",
          message: `Email provider returned status ${res.status}: ${errBody.slice(0, 160)}`,
        };
      }
      const json = (await res.json()) as { id?: string };
      return {
        ok: true,
        transport: "resend",
        referenceId: json.id || `resend_${Date.now()}`,
      };
    } catch (err) {
      return {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          err instanceof Error ? err.message : "Failed to contact Resend API.",
      };
    }
  }

  // 2. Nodemailer SMTP delivery
  if (smtpHost && smtpUser && smtpPass && toEmail) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number.isFinite(smtpPort) ? smtpPort : 587,
        secure: smtpSecure,
        auth: { user: smtpUser, pass: smtpPass },
      });
      const info = await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: data.email || undefined,
        subject,
        text: textBody,
      });
      return {
        ok: true,
        transport: "smtp",
        referenceId: info.messageId || `smtp_${Date.now()}`,
      };
    } catch (err) {
      return {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          err instanceof Error ? err.message : "SMTP transport delivery failed.",
      };
    }
  }

  // 3. JSON Webhook delivery (CRM / Automation / Slack)
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(webhookSecret ? { "X-Enquiry-Secret": webhookSecret } : {}),
        },
        body: JSON.stringify({
          event: "consultation_enquiry",
          submittedAt: new Date().toISOString(),
          enquiry: {
            region: data.region,
            fullName: data.fullName,
            phone: data.phone,
            email: data.email || null,
            cityOrPostal: data.cityOrPostal,
            customerRole: data.customerRole,
            preferredConfiguration: data.preferredConfiguration || null,
            spaceDimensions: data.spaceDimensions || null,
            notes: data.notes || null,
            pageUrl: data.pageUrl || null,
          },
        }),
      });
      if (!res.ok) {
        return {
          ok: false,
          code: "DELIVERY_FAILED",
          message: `Webhook endpoint returned HTTP ${res.status}.`,
        };
      }
      return {
        ok: true,
        transport: "webhook",
        referenceId: `wh_${Date.now()}`,
      };
    } catch (err) {
      return {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          err instanceof Error ? err.message : "Webhook delivery request failed.",
      };
    }
  }

  // Honest fail-closed state when unconfigured — never simulate fake success
  return {
    ok: false,
    code: "DELIVERY_UNCONFIGURED",
    message:
      "Live email/CRM delivery is not yet configured on this server. Please reach Moonlight Star Marble Hub directly on Instagram (@moonlightstarmarblehub) or configure SMTP / Resend / Webhook environment variables.",
  };
}
