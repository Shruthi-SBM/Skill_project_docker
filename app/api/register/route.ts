// =============================================================================
// API Route: /api/register
// Handles POST (new registration) and GET (all registrations)
// =============================================================================

import { NextResponse } from "next/server"
import {
  createRegistration,
  getAllRegistrations,
  getEventById,
} from "@/lib/data"

export async function GET() {
  const registrations = getAllRegistrations()
  return NextResponse.json(registrations)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { eventId, name, usn, email, phone } = body

    if (!eventId || !name || !usn || !email || !phone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Verify event exists and has capacity
    const event = getEventById(eventId)
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }
    if (event.registered >= event.capacity) {
      return NextResponse.json(
        { error: "Event is at full capacity" },
        { status: 400 }
      )
    }

    const registration = createRegistration({
      eventId,
      name,
      usn,
      email,
      phone,
    })

    return NextResponse.json(registration, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    )
  }
}
