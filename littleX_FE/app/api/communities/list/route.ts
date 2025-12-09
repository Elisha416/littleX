import { NextRequest, NextResponse } from "next/server";

const JAC_BACKEND_URL = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const filter = searchParams.get("filter") || "all";
    const search_query = searchParams.get("search") || "";

    const response = await fetch(`${JAC_BACKEND_URL}/walker/get_communities`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        filter,
        search_query,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch communities");
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching communities:", error);
    return NextResponse.json(
      { error: "Failed to fetch communities" },
      { status: 500 }
    );
  }
}
