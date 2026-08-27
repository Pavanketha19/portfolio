import { NextResponse } from "next/server";
import { processContactSubmission } from "@/backend/services/contact.service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await processContactSubmission(body);
    return NextResponse.json(result.body, { status: result.status });
  } catch (err: any) {
    console.error("Contact Route Exception:", err);
    return NextResponse.json(
      { error: "Failed to process request. Please try again." },
      { status: 500 }
    );
  }
}

