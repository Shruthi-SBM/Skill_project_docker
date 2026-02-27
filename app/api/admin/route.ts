// =============================================================================
// API Route: /api/admin
// Handles POST (admin login validation)
// In production, implement proper JWT/session-based auth.
// =============================================================================

import { NextResponse } from "next/server"
import { validateAdmin } from "@/lib/data"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { username, password } = body

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 }
      )
    }

    const isValid = validateAdmin(username, password)
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      )
    }

    // In production, return a signed JWT token or create a session
    return NextResponse.json({
      success: true,
      message: "Authentication successful",
    })
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    )
  }
}
