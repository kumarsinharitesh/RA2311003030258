import { Log } from "../utils/logger";
import { Notification } from "../utils/priority";

const API_URL = "/api/notifications";
const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyczg1MjhAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNTkxOSwiaWF0IjoxNzc3NzA1MDE5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzA5NzI0MmUtMzJjOS00YmE2LThmNjYtNzViYjMyOGZkMjQ2IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicml0ZXNoIGt1bWFyIHNpbmhhIiwic3ViIjoiYmJmMDQwMTctNzg3My00MjM4LTg4OTAtMGQwODI1YzUyZWUxIn0sImVtYWlsIjoicnM4NTI4QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoicml0ZXNoIGt1bWFyIHNpbmhhIiwicm9sbE5vIjoicmEyMzExMDAzMDMwMjU4IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiYmJmMDQwMTctNzg3My00MjM4LTg4OTAtMGQwODI1YzUyZWUxIiwiY2xpZW50U2VjcmV0IjoiYnlIak5yUFVZcFNwY2VYYyJ9.p3mrPDvEH_2hhkrdzOy06W615UufGbIWAc1PLEu_t9k";


export async function fetchNotifications(limit?: number, page?: number, type?: string): Promise<Notification[]> {
  try {
    const params = new URLSearchParams();
    if (limit) params.append("limit", limit.toString());
    if (page) params.append("page", page.toString());
    if (type && type !== "All") params.append("notification_type", type);
    
    const queryString = params.toString() ? `?${params.toString()}` : "";
    const url = `${API_URL}${queryString}`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
      },
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`API Error: ${response.status} - ${errText}`);
      Log("frontend", "error", "api", `Failed to fetch notifications: ${response.status} - ${errText}`);
      throw new Error("Failed to fetch notifications");
    }

    const data = await response.json();
    Log("frontend", "info", "api", "Successfully fetched notifications");
    return data.notifications || [];
  } catch (error: any) {
    Log("frontend", "error", "api", `Error fetching notifications: ${error.message}`);
    console.error(error);
    return [];
  }
}
