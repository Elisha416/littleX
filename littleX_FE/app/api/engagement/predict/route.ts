import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, follower_count } = body;

    const backendUrl = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";
    const response = await fetch(`${backendUrl}/walker/predict_virality`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        content,
        follower_count: follower_count || 0,
      }),
    });

    if (!response.ok) {
      throw new Error(`Backend returned ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data.reports || data);
  } catch (error) {
    console.error("Error predicting engagement:", error);
    return NextResponse.json(
      { error: "Failed to predict engagement" },
      { status: 500 }
    );
  }
}
