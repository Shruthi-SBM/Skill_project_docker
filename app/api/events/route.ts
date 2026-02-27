// =============================================================================
// API Route: /api/events
// Handles GET (list all events) and POST (create event)
// Designed for reverse proxy routing (e.g., Nginx: /api/* -> backend)
// =============================================================================

import { NextResponse } from "next/server"
import { getAllEvents, createEvent } from "@/lib/data"

export async function GET() {
  const events = getAllEvents()
  return NextResponse.json(events)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, date, time, location, description, fullDescription, category, capacity } = body

    if (!title || !date || !time || !location || !description || !category || !capacity) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const event = createEvent({
      title,
      date,
      time,
      location,
      description,
      fullDescription: fullDescription || description,
      category,
      capacity: Number(capacity),
    })

    return NextResponse.json(event, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    )
  }
}
