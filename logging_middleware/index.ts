type Stack = "backend" | "frontend";
type Level = "debug" | "info" | "warn" | "error" | "fatal";

// Frontend only packages + Backend and Frontend packages
type Package = 
    | "api" | "component" | "hook" | "page" | "state" | "style" // Frontend only
    | "auth" | "config" | "middleware" | "utils"; // Both

const API_URL = "http://20.207.122.201/evaluation-service/logs";

// As per user prompt, hardcoding the provided authorization token for initial setup.
// In a real production environment, this should ideally be an environment variable.
const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyczg1MjhAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNTkxOSwiaWF0IjoxNzc3NzA1MDE5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzA5NzI0MmUtMzJjOS00YmE2LThmNjYtNzViYjMyOGZkMjQ2IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicml0ZXNoIGt1bWFyIHNpbmhhIiwic3ViIjoiYmJmMDQwMTctNzg3My00MjM4LTg4OTAtMGQwODI1YzUyZWUxIn0sImVtYWlsIjoicnM4NTI4QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoicml0ZXNoIGt1bWFyIHNpbmhhIiwicm9sbE5vIjoicmEyMzExMDAzMDMwMjU4IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiYmJmMDQwMTctNzg3My00MjM4LTg4OTAtMGQwODI1YzUyZWUxIiwiY2xpZW50U2VjcmV0IjoiYnlIak5yUFVZcFNwY2VYYyJ9.p3mrPDvEH_2hhkrdzOy06W615UufGbIWAc1PLEu_t9k";

/**
 * Reusable Logging Middleware Function
 * Makes an API call to the Test Server each time it is called.
 * 
 * @param stack - Either "frontend" or "backend"
 * @param level - Log severity level ("debug", "info", "warn", "error", "fatal")
 * @param pkg - The package where the log originated (must be lower case)
 * @param message - Descriptive context about what happened
 */
export async function Log(stack: Stack, level: Level, pkg: Package, message: string): Promise<void> {
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${AUTH_TOKEN}`
            },
            body: JSON.stringify({
                stack,
                level,
                package: pkg,
                message
            })
        });

        if (!response.ok) {
            console.error(`Logging failed with status: ${response.status} ${response.statusText}`);
        } else {
            const data = await response.json();
            // Log successfully created
            // { logID: "...", message: "log created successfully" }
        }
    } catch (error) {
        console.error("An error occurred while attempting to send log to the test server:", error);
    }
}
