import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const limit = url.searchParams.get("limit");
    const page = url.searchParams.get("page");
    const type = url.searchParams.get("notification_type");
    
    const targetUrl = new URL("http://20.207.122.201/evaluation-service/notifications");
    if (limit) targetUrl.searchParams.append("limit", limit);
    if (page) targetUrl.searchParams.append("page", page);
    if (type) targetUrl.searchParams.append("notification_type", type);

    const token = req.headers.get("Authorization");

    const response = await fetch(targetUrl.toString(), {
      method: "GET",
      headers: {
        ...(token && { Authorization: token }),
      },
    });

    const data = await response.text();
    return new NextResponse(data, { 
      status: response.status,
      headers: { 'Content-Type': response.headers.get('Content-Type') || 'application/json' }
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}

// Here the notification data is fetch from the api you provided
