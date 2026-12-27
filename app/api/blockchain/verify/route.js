const BACKEND = process.env.BACKEND_URL || "http://127.0.0.1:8000";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(`${BACKEND}/api/blockchain/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(60000),
    });

    const data = await res.json();
    return Response.json(data, { status: res.status });
  } catch (err) {
    if (err.name === "TimeoutError") {
      return Response.json(
        { error: "Backend request timed out (service unresponsive)" },
        { status: 504 }
      );
    }
    return Response.json(
      { error: "Backend service unavailable. Please try again in a few seconds." },
      { status: 503 }
    );
  }
}
