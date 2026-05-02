import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = req.headers.get("Authorization");

    const response = await fetch("http://20.207.122.201/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: token }),
      },
      body: JSON.stringify(body),
    });

    const data = await response.text();
    if (!response.ok) {
      console.error(`[API Proxy] Logs Error: ${response.status} - ${data}`);
    }
    return new NextResponse(data, { 
      status: response.status,
      headers: { 'Content-Type': response.headers.get('Content-Type') || 'application/json' }
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to send log" }, { status: 500 });
  }
}

// Here i am fetching api routes for the logs