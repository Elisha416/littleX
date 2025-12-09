import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, starter_content } = body;

    // Call Jac backend walker: create_conversation_thread
    const response = await fetch(`${process.env.NEXT_PUBLIC_JAC_BACKEND_URL}/walker/create_conversation_thread`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${request.headers.get("authorization")}`,
      },
      body: JSON.stringify({ title, starter_content }),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error creating thread:", error);
    return NextResponse.json(
      { error: "Failed to create thread" },
      { status: 500 }
    );
  }
}
