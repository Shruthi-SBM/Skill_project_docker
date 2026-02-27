import { notFound } from "next/navigation"
import { getEventById } from "@/lib/data"
import { EventDetailView } from "@/components/event-detail-view"

export const dynamic = "force-dynamic"

interface EventDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params
  const event = getEventById(id)

  if (!event) {
    notFound()
  }

  return <EventDetailView event={event} />
}
