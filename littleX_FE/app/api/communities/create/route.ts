import { NextRequest, NextResponse } from "next/server";

const JAC_BACKEND_URL = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";

export async function POST(request: NextRequest) {
  try {
    const { name, description, is_private } = await request.json();

    if (!name) {
      return NextResponse.json(
        { error: "Community name is required" },
        { status: 400 }
      );
    }

    const response = await fetch(`${JAC_BACKEND_URL}/walker/create_community`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: request.headers.get("Authorization") || "",
      },
      body: JSON.stringify({
        name,
        description: description || "",
        is_private: is_private || false,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to create community");
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error creating community:", error);
    return NextResponse.json(
      { error: "Failed to create community" },
      { status: 500 }
    );
  }
}
