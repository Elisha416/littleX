import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { context, suggestion_type } = body;

    // Call Jac backend walker: get_content_suggestions
    const backendUrl = process.env.NEXT_PUBLIC_JAC_BACKEND_URL || "http://localhost:8000";
    const response = await fetch(`${backendUrl}/walker/get_content_suggestions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        context: context || "",
      }),
    });

    if (!response.ok) {
      throw new Error(`Backend returned ${response.status}`);
    }

    const data = await response.json();
    // Return the first report (the list of suggestions) or the data itself
    return NextResponse.json(data.reports?.[0] || data);
  } catch (error) {
    console.error("Error generating suggestions:", error);
    return NextResponse.json(
      { error: "Failed to generate suggestions" },
      { status: 500 }
    );
  }
}
