// =============================================================================
// EventSphere Data Layer
// In-memory data store for events and registrations.
// In a production environment, this would connect to a database via
// environment variables (e.g., DATABASE_URL).
// =============================================================================

export interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  fullDescription: string
  category: string
  capacity: number
  registered: number
  image: string
}

export interface Registration {
  id: string
  eventId: string
  name: string
  usn: string
  email: string
  phone: string
  registeredAt: string
}

// Seed data for campus events
const initialEvents: Event[] = [
  {
    id: "evt-001",
    title: "Annual Tech Symposium 2026",
    date: "2026-03-15",
    time: "10:00 AM",
    location: "Main Auditorium, Block A",
    description: "A full-day symposium featuring talks on AI, Cloud Computing, and Cybersecurity.",
    fullDescription: "Join us for the Annual Tech Symposium 2026, a full-day event featuring keynote speakers from leading tech companies. Topics include Artificial Intelligence, Cloud Computing, Cybersecurity, and the future of Web Development. Network with industry professionals and participate in interactive workshops. Lunch and refreshments will be provided.",
    category: "Technology",
    capacity: 300,
    registered: 142,
    image: "/images/hero-campus.jpg",
  },
  {
    id: "evt-002",
    title: "Cultural Fest - Resonance",
    date: "2026-03-22",
    time: "9:00 AM",
    location: "Open Air Theatre",
    description: "Three days of music, dance, drama, and art celebrating campus creativity.",
    fullDescription: "Resonance is our annual cultural extravaganza spanning three days of non-stop entertainment. From classical dance competitions to rock band battles, stand-up comedy to theatrical performances, there's something for everyone. Participate in art exhibitions, photography contests, and creative writing workshops. Special guest performances to be announced soon!",
    category: "Cultural",
    capacity: 500,
    registered: 287,
    image: "/images/hero-campus.jpg",
  },
  {
    id: "evt-003",
    title: "Hackathon: Code Sprint 5.0",
    date: "2026-04-05",
    time: "8:00 AM",
    location: "CS Lab Complex, Block C",
    description: "24-hour coding marathon with exciting prizes and mentorship opportunities.",
    fullDescription: "Code Sprint 5.0 is a 24-hour hackathon where teams of 2-4 build innovative solutions to real-world problems. Categories include HealthTech, EdTech, FinTech, and Sustainability. Industry mentors will guide you throughout the event. Top 3 teams win cash prizes, internship opportunities, and swag kits. All participants receive certificates and meals.",
    category: "Technology",
    capacity: 200,
    registered: 156,
    image: "/images/hero-campus.jpg",
  },
  {
    id: "evt-004",
    title: "Career Fair 2026",
    date: "2026-04-12",
    time: "10:00 AM",
    location: "Convention Center",
    description: "Meet top recruiters from 50+ companies. Bring your resume and dress professionally.",
    fullDescription: "The annual Career Fair brings together over 50 companies from various sectors including IT, Finance, Manufacturing, and Consulting. Attend company presentations, participate in on-the-spot interviews, and explore internship and full-time opportunities. Resume review stations and mock interview booths will be available. Pre-registration is mandatory.",
    category: "Career",
    capacity: 400,
    registered: 312,
    image: "/images/hero-campus.jpg",
  },
  {
    id: "evt-005",
    title: "Sports Meet - Olympiad 2026",
    date: "2026-04-20",
    time: "7:00 AM",
    location: "University Sports Complex",
    description: "Inter-department sports competition with track, field, and team events.",
    fullDescription: "Olympiad 2026 is a week-long inter-department sports competition featuring athletics, basketball, football, cricket, volleyball, badminton, and table tennis. Opening ceremony includes a torch relay and oath taking. Medals and trophies for individual and team champions. All students are welcome to register as participants or volunteers.",
    category: "Sports",
    capacity: 600,
    registered: 445,
    image: "/images/hero-campus.jpg",
  },
  {
    id: "evt-006",
    title: "Workshop: UI/UX Design Masterclass",
    date: "2026-05-02",
    time: "2:00 PM",
    location: "Seminar Hall, Block B",
    description: "Hands-on workshop covering Figma, design systems, and user research methods.",
    fullDescription: "Learn the fundamentals of modern UI/UX design in this intensive 4-hour masterclass. Topics include design thinking, wireframing in Figma, building component libraries, conducting user research, and creating interactive prototypes. Bring your laptop with Figma installed. Limited seats available - first come, first served. Certificates will be provided upon completion.",
    category: "Workshop",
    capacity: 60,
    registered: 48,
    image: "/images/hero-campus.jpg",
  },
]

const initialRegistrations: Registration[] = [
  {
    id: "reg-001",
    eventId: "evt-001",
    name: "Priya Sharma",
    usn: "1MS21CS045",
    email: "priya.sharma@campus.edu",
    phone: "9876543210",
    registeredAt: "2026-02-20T10:30:00Z",
  },
  {
    id: "reg-002",
    eventId: "evt-001",
    name: "Rahul Verma",
    usn: "1MS21CS067",
    email: "rahul.verma@campus.edu",
    phone: "9876543211",
    registeredAt: "2026-02-21T14:15:00Z",
  },
  {
    id: "reg-003",
    eventId: "evt-003",
    name: "Ananya Reddy",
    usn: "1MS21IS023",
    email: "ananya.reddy@campus.edu",
    phone: "9876543212",
    registeredAt: "2026-02-22T09:00:00Z",
  },
]

// In-memory store (simulates a database)
let events: Event[] = [...initialEvents]
let registrations: Registration[] = [...initialRegistrations]

// =============================================================================
// Event Operations
// =============================================================================

export function getAllEvents(): Event[] {
  return events
}

export function getEventById(id: string): Event | undefined {
  return events.find((e) => e.id === id)
}

export function createEvent(data: Omit<Event, "id" | "registered" | "image">): Event {
  const newEvent: Event = {
    ...data,
    id: `evt-${Date.now()}`,
    registered: 0,
    image: "/images/hero-campus.jpg",
  }
  events.push(newEvent)
  return newEvent
}

export function updateEvent(id: string, data: Partial<Event>): Event | null {
  const index = events.findIndex((e) => e.id === id)
  if (index === -1) return null
  events[index] = { ...events[index], ...data }
  return events[index]
}

export function deleteEvent(id: string): boolean {
  const initialLength = events.length
  events = events.filter((e) => e.id !== id)
  return events.length < initialLength
}

// =============================================================================
// Registration Operations
// =============================================================================

export function getRegistrationsByEvent(eventId: string): Registration[] {
  return registrations.filter((r) => r.eventId === eventId)
}

export function getAllRegistrations(): Registration[] {
  return registrations
}

export function createRegistration(
  data: Omit<Registration, "id" | "registeredAt">
): Registration {
  const newReg: Registration = {
    ...data,
    id: `reg-${Date.now()}`,
    registeredAt: new Date().toISOString(),
  }
  registrations.push(newReg)

  // Increment event registered count
  const event = events.find((e) => e.id === data.eventId)
  if (event) {
    event.registered += 1
  }
  return newReg
}

// =============================================================================
// Admin Authentication (simple token-based for demo)
// In production, use proper auth (bcrypt, JWT, sessions, etc.)
// Admin credentials can be set via environment variables:
//   ADMIN_USERNAME and ADMIN_PASSWORD
// =============================================================================

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin"
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "eventsphere2026"

export function validateAdmin(username: string, password: string): boolean {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD
}
