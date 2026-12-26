const BACKEND = process.env.BACKEND_URL || "http://127.0.0.1:8000";

export async function GET() {
  try {
    const res = await fetch(`${BACKEND}/api/models/comparison`, {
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
