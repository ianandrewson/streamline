import dayjs from "dayjs"

export type NoteRef = Note["id"] | Link["id"]
export type TicketStatus = "backlog" | "for development" | "in progress" | "in review" | "done" | "blocked" | "paused"
export type UserRole = "admin" | "lead" | "dev"
export type LinkType = "doc" | "web_page" | "other"

export interface BlockedBy {
  type: "ticket" | "stream"
  id: string
}

export interface Ticket {
  readonly id: string
  readonly title: string
  readonly assignee: User["id"]
  readonly points: number
  readonly status: TicketStatus
  readonly link: string
  readonly startDate: dayjs.Dayjs | null
  readonly launchDate: string | null
  readonly delta: number | null
  readonly notes: ReadonlyArray<NoteRef>
  readonly blockedBy: string | null
  readonly tags: ReadonlyArray<Tag["id"]>
  readonly created: string
  readonly lastModified: string
}

export interface User {
  id: string
  name: string
  role: UserRole
}

export interface Note {
  readonly type: "note"
  readonly id: string
  readonly title: string
  readonly body: string
  readonly author: User["id"]
  readonly created: string
  readonly modified: string
}

export interface Link {
  id: string
  content: string
  type: LinkType
}

export interface Tag {
  id: string
  value: string
}

export const Ticket_1: Ticket = 
  {
    id: "1",
    title: "test 1",
    assignee: "2",
    points: 3,
    status: "in progress",
    link: "https://www.notareallink.com/ticket/1",
    startDate: dayjs(), // Transform from string to dayjs.Dayjs in transform layer
    launchDate: null,
    delta: null,
    notes: [],
    blockedBy: null,
    tags: [],
    created: "20240329135029",
    lastModified: "20240329135107"
  }

export const Ticket_2: Ticket = {
  id: "2",
  title: "test 2",
  assignee: "2",
  points: 1,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/2",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: "1",
  tags: [],
  created: "20240329135129",
  lastModified: "20240329135207"
}

export const Ticket_3: Ticket = {
  id: "3",
  title: "test 3",
  assignee: "2",
  points: 2,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/3",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: "2",
  tags: [],
  created: "20240329135229",
  lastModified: "20240329135307"
}

export const Ticket_4: Ticket = {
  id: "4",
  title: "test 4",
  assignee: "2",
  points: 5,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/4",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: "3",
  tags: [],
  created: "20240329135329",
  lastModified: "20240329135407"
}

export const Ticket_5: Ticket = {
  id: "5",
  title: "test 5",
  assignee: "2",
  points: 2,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/5",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: null,
  tags: [],
  created: "20240330135329",
  lastModified: "20240330135407"
}

export const Ticket_6: Ticket = {
  id: "6",
  title: "test 6",
  assignee: "2",
  points: 3,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/6",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: null,
  tags: [],
  created: "20240402135314",
  lastModified: "20240402135419"
}

export const Ticket_7: Ticket = {
  id: "7",
  title: "test 7",
  assignee: "2",
  points: 3,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/7",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: null,
  tags: [],
  created: "20240513121132",
  lastModified: "20240513121530",
}

export const Ticket_8: Ticket = {
  id: "8",
  title: "test 8",
  assignee: "2",
  points: 3,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/8",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: null,
  tags: [],
  created: "20240513121132",
  lastModified: "20240513121530",
}

export const Ticket_9: Ticket = {
    id: "9",
    title: "test 9",
    assignee: "2",
    points: 3,
    status: "backlog",
    link: "https://www.notareallink.com/ticket/9",
    startDate: null,
    launchDate: null,
    delta: null,
    notes: [],
    blockedBy: null,
    tags: [],
    created: "20240513121132",
    lastModified: "20240513121530",
}

export const Ticket_10: Ticket = {
  id: "10",
  title: "test 10",
  assignee: "2",
  points: 2,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/10",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: null,
  tags: [],
  created: "20240513121132",
  lastModified: "20240513121530",
}

export const Ticket_11: Ticket = {
  id: "11",
  title: "test 11",
  assignee: "2",
  points: 4,
  status: "backlog",
  link: "https://www.notareallink.com/ticket/11",
  startDate: null,
  launchDate: null,
  delta: null,
  notes: [],
  blockedBy: null,
  tags: [],
  created: "20240513121132",
  lastModified: "20240513121530",
}

export const MOCK_TICKETS_1: ReadonlyArray<Ticket> = [
  Ticket_1,
  Ticket_2,
  Ticket_3,
  Ticket_4,
]

export const MOCK_TICKETS_2: ReadonlyArray<Ticket> = [
  Ticket_5,
  Ticket_6,
]

export const MOCK_TICKETS_3: ReadonlyArray<Ticket> = [
  Ticket_7,
  Ticket_8,
]

export const MOCK_TICKETS_4: ReadonlyArray<Ticket> = [
  Ticket_9,
  Ticket_10,
  Ticket_11,
]