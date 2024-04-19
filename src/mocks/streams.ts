import { BlockedBy, MOCK_TICKETS_1, MOCK_TICKETS_2, NoteRef, Tag, Ticket, User } from "./tickets"

export interface Stream {
  readonly id: string
  readonly title: string
  readonly tickets: ReadonlyArray<Ticket>
  readonly notes: ReadonlyArray<NoteRef>
  readonly createdBy: string
  readonly created: string
  readonly assignee: User["id"]
  readonly phase: number | null
  readonly blockedBy: BlockedBy | null
  readonly tags: ReadonlyArray<Tag["id"]>
}

export const MOCK_STREAM_1 = {
  id: "1",
  title: "Test Stream 1",
  tickets: MOCK_TICKETS_1,
  notes: [],
  createdBy: "1",
  created: "20241329134710",
  lastModified: "20241329134710",
  assignee: "2",
  phase: null,
  blockedBy: null,
  tags: []
}

export const MOCK_STREAM_2 = {
  id: "1",
  title: "Test Stream 2",
  tickets: MOCK_TICKETS_2,
  notes: [],
  createdBy: "1",
  created: "20241329134710",
  lastModified: "20241329134710",
  assignee: "2",
  phase: null,
  blockedBy: { type: "stream", id: "1" },
  tags: []
}