import { NextResponse } from "next/server";

function backendUnavailable() {
  return NextResponse.json(
    {
      detail:
        "ThreadFlow Python FastAPI backend is not hosted on Netlify. Deploy backend/ separately (e.g., Railway, Render, Fly.io, or Cloud Run) and set BACKEND_URL in Netlify environment variables.",
      backend_configured: false,
    },
    { status: 503 }
  );
}

export const GET = backendUnavailable;
export const POST = backendUnavailable;
export const PUT = backendUnavailable;
export const PATCH = backendUnavailable;
export const DELETE = backendUnavailable;
