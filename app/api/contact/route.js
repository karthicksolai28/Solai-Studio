import { NextResponse } from "next/server";
import { validateContact } from "@/lib/validate";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // Demo only: in a real project, send an email or save to a database here.
  console.log("New enquiry from", body.name, `<${body.email}>`);

  return NextResponse.json({ ok: true });
}
