import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit") || "5";

    const backendUrl = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";
    const response = await fetch(`${backendUrl}/walker/get_user_recommendations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        limit: parseInt(limit)
      }),
    });

    if (!response.ok) {
      console.error(`Backend returned ${response.status}`);
      // Return empty array on error instead of failing
      return NextResponse.json([]);
    }

    const data = await response.json();
    const recommendations = data.reports?.[0] || data.reports || data || [];
    
    // Ensure we return an array
    const result = Array.isArray(recommendations) ? recommendations : [];
    
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching user recommendations:", error);
    // Return empty array instead of error to prevent UI breaks
    return NextResponse.json([]);
  }
}
