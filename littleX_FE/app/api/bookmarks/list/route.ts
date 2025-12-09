import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const backendUrl =
      process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";
    const response = await fetch(`${backendUrl}/walker/get_bookmarks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });

    if (!response.ok) {
      throw new Error(`Backend returned ${response.status}`);
    }

    const data = await response.json();
    const bookmarks = data.reports?.[0] || data.bookmarks || [];

    return NextResponse.json(Array.isArray(bookmarks) ? bookmarks : []);
  } catch (error) {
    console.error("Error fetching bookmarks:", error);
    return NextResponse.json([]);
  }
}
