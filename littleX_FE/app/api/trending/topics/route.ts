import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit") || "10";
    const useAI = searchParams.get("use_ai") === "true";

    // Call Jac backend walker: get_trending_topics
    const backendUrl = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";
    const response = await fetch(`${backendUrl}/walker/get_trending_topics`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        limit: parseInt(limit),
        use_ai: useAI
      }),
    });

    if (!response.ok) {
      console.error(`Backend returned ${response.status}`);
      // Return empty array on error instead of failing
      return NextResponse.json([]);
    }

    const data = await response.json();
    const trending = data.reports?.[0] || data.reports || data || [];
    
    // Ensure we return an array
    const result = Array.isArray(trending) ? trending : [];
    
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching trending topics:", error);
    // Return empty array instead of error to prevent UI breaks
    return NextResponse.json([]);
  }
}
