import { NextResponse } from "next/server";
import type { ContactPayload } from "@/types/portfolio";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 120;
const MAX_SUBJECT_LENGTH = 160;
const MAX_MESSAGE_LENGTH = 4000;

function sanitizeLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;

  try {
    body = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? sanitizeLine(body.name) : "";
  const email = typeof body.email === "string" ? sanitizeLine(body.email) : "";
  const subject =
    typeof body.subject === "string" ? sanitizeLine(body.subject) : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > MAX_NAME_LENGTH) {
    return NextResponse.json(
      { ok: false, error: "Name must be between 2 and 120 characters." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "A valid email address is required." },
      { status: 400 }
    );
  }

  if (subject.length > MAX_SUBJECT_LENGTH) {
    return NextResponse.json(
      { ok: false, error: "Subject exceeds maximum length." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { ok: false, error: "Message must be between 10 and 4000 characters." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "agustinlazarte412@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  // If Resend is configured, dispatch the real email via Resend REST API (zero extra SDK needed)
  if (resendApiKey) {
    try {
      const emailSubject = subject
        ? `[Portfolio] ${subject}`
        : `[Portfolio] Nuevo mensaje de ${name}`;

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: emailSubject,
          text: [
            `Nombre: ${name}`,
            `Email: ${email}`,
            subject ? `Asunto: ${subject}` : null,
            "",
            "Mensaje:",
            message,
          ]
            .filter((line): line is string => line !== null)
            .join("\n"),
        }),
      });

      if (!resendResponse.ok) {
        console.error(
          "[contact] Resend API error:",
          resendResponse.status,
          await resendResponse.text()
        );
        return NextResponse.json(
          {
            ok: false,
            error:
              "Error al entregar el mensaje. Intentá nuevamente o escribí directamente por email.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "resend" }, { status: 200 });
    } catch (error) {
      console.error("[contact] Unexpected delivery error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Error de conexión con el servidor de correo. Intentá nuevamente más tarde.",
        },
        { status: 500 }
      );
    }
  }

  // Safe local/demo fallback when RESEND_API_KEY is not configured yet
  console.info("[contact] Fallback mode (RESEND_API_KEY not set):", {
    name,
    email,
    subject: subject || "(sin asunto)",
    messagePreview: message.slice(0, 120),
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json(
    {
      ok: true,
      mode: "demo",
    },
    { status: 200 }
  );
}
