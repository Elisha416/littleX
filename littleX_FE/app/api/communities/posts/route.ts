import { NextRequest, NextResponse } from "next/server";

const JAC_BACKEND_URL = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const community_id = searchParams.get("community_id");

    if (!community_id) {
      return NextResponse.json(
        { error: "Community ID is required" },
        { status: 400 }
      );
    }

    const response = await fetch(`${JAC_BACKEND_URL}/walker/get_community_posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ community_id }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch community posts");
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching community posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch community posts" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { community_id, content } = await request.json();

    if (!community_id || !content) {
      return NextResponse.json(
        { error: "Community ID and content are required" },
        { status: 400 }
      );
    }

    const response = await fetch(`${JAC_BACKEND_URL}/walker/create_community_post`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: request.headers.get("Authorization") || "",
      },
      body: JSON.stringify({ community_id, content }),
    });

    if (!response.ok) {
      throw new Error("Failed to create community post");
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error creating community post:", error);
    return NextResponse.json(
      { error: "Failed to create community post" },
      { status: 500 }
    );
  }
}
