import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content_type } = body;

    // Call Jac backend walker: discover_content
    const response = await fetch(`${process.env.NEXT_PUBLIC_JAC_BACKEND_URL}/walker/discover_content`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${request.headers.get("authorization")}`,
      },
      body: JSON.stringify({ content_type }),
    });

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error discovering content:", error);
    return NextResponse.json(
      { error: "Failed to discover content" },
      { status: 500 }
    );
  }
}
