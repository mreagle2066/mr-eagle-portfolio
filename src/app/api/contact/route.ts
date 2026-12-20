import { NextResponse } from "next/server";
import { BUDGET_RANGES, PROJECT_TYPES } from "@/data/portfolio";
import { saveContactSubmission } from "@/lib/contactStorage";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request format. Please check your entries and try again." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const projectType =
    typeof body.projectType === "string" ? body.projectType.trim() : "";
  const budgetRange =
    typeof body.budgetRange === "string" ? body.budgetRange.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!email || !EMAIL_PATTERN.test(email) || email.length > 180) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (
    !projectType ||
    !PROJECT_TYPES.includes(projectType as (typeof PROJECT_TYPES)[number])
  ) {
    return NextResponse.json(
      { error: "Please choose what kind of support you need." },
      { status: 400 }
    );
  }

  if (
    !budgetRange ||
    !BUDGET_RANGES.includes(budgetRange as (typeof BUDGET_RANGES)[number])
  ) {
    return NextResponse.json(
      { error: "Please select an estimated budget range." },
      { status: 400 }
    );
  }

  if (!message || message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      {
        error:
          "Please share a brief overview of your project (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  try {
    await saveContactSubmission({
      name,
      email,
      company: company.slice(0, 160),
      projectType,
      budgetRange,
      message,
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Failed to save contact submission:", err);
    return NextResponse.json(
      {
        error:
          "We could not save your message right now. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}
