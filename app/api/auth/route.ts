import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const { email, password, hasIncome } = body;

  // Eligibility check
  if (!hasIncome) {
    return NextResponse.json(
      { error: "Income source required" },
      { status: 403 }
    );
  }

  // Temporary response (DB later)
  return NextResponse.json({
    message: "User eligible & authenticated",
    user: {
      email,
      subscription: "inactive",
    },
  });
}
