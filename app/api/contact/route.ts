import { z } from "zod";
import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 },
    );
  }

  // TODO: Connect an email service such as Resend (https://resend.com) to deliver this enquiry
  // to your inbox (e.g. hello@rasimlabs.com). Add RESEND_API_KEY to .env.local and Vercel first.
  // For now the enquiry is only logged on the server.
  console.log("[contact] New enquiry received:", parsed.data);

  return NextResponse.json({
    ok: true,
    message: "Thank you! Our team will contact you soon.",
  });
}
