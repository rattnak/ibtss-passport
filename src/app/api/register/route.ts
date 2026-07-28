import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { createVerifyToken } from "@/lib/participantAuth";
import { sendParticipantVerifyLink } from "@/lib/email";
import { isAllowedEmail } from "@/lib/allowlist";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

export async function POST(req: NextRequest) {
  const { name, email } = await req.json();

  if (!name || !email) {
    return NextResponse.json({ error: "Name and email required." }, { status: 400 });
  }

  const clean = email.toLowerCase().trim();

  if (!isAllowedEmail(clean)) {
    return NextResponse.json(
      { error: "This email isn't on the workshop roster. Please use the email you registered for IBTSS 2026 with." },
      { status: 403 }
    );
  }

  const db = supabaseAdmin();

  const { data: existing } = await db
    .from("participants")
    .select("id, verified_at")
    .eq("email", clean)
    .single();

  let participantId: string;

  if (existing) {
    if (existing.verified_at) {
      // Never silently resume someone else's already-active passport under
      // a "register" action. Send them to sign in instead.
      return NextResponse.json(
        { error: "This email is already registered. Please sign in instead." },
        { status: 409 }
      );
    }
    // Unverified — nobody has claimed this passport yet, so re-registering
    // is just correcting a typo'd name and getting a fresh link, not
    // resuming someone else's account.
    const { error: updateError } = await db
      .from("participants")
      .update({ name: name.trim() })
      .eq("id", existing.id);
    if (updateError) {
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }
    participantId = existing.id;
  } else {
    const { data, error } = await db
      .from("participants")
      .insert({ name: name.trim(), email: clean })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    participantId = data.id;
  }

  const token = createVerifyToken(participantId);
  const verifyUrl = `${BASE_URL}/verify?token=${encodeURIComponent(token)}`;
  const sendResult = await sendParticipantVerifyLink(clean, name.trim(), verifyUrl);

  if (sendResult.error) {
    // The participant row exists but they have no way to verify it yet.
    // Tell them plainly rather than showing "check your inbox" for an
    // email that never left our sender.
    return NextResponse.json(
      { error: "We created your passport but couldn't send the confirmation email. Please try again in a moment or contact the workshop team." },
      { status: 502 }
    );
  }

  return NextResponse.json({ id: participantId, pendingVerification: true });
}
