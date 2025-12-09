import { NextRequest, NextResponse } from "next/server";

const JAC_BACKEND_URL = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";

export async function POST(request: NextRequest) {
  try {
    const { community_id } = await request.json();

    if (!community_id) {
      return NextResponse.json(
        { error: "Community ID is required" },
        { status: 400 }
      );
    }

    const response = await fetch(`${JAC_BACKEND_URL}/walker/leave_community`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: request.headers.get("Authorization") || "",
      },
      body: JSON.stringify({ community_id }),
    });

    if (!response.ok) {
      throw new Error("Failed to leave community");
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error leaving community:", error);
    return NextResponse.json(
      { error: "Failed to leave community" },
      { status: 500 }
    );
  }
}
