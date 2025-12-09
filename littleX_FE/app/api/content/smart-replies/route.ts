import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tweet_id } = body;

    // Call Jac backend walker: get_smart_replies
    const backendUrl = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";
    const response = await fetch(`${backendUrl}/walker/get_smart_replies`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        tweet_content: tweet_id  // For now, pass the content directly
      }),
    });

    if (!response.ok) {
      throw new Error(`Backend returned ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data.reports || data);
  } catch (error) {
    console.error("Error generating smart replies:", error);
    return NextResponse.json(
      { error: "Failed to generate smart replies" },
      { status: 500 }
    );
  }
}
