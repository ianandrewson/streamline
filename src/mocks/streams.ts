import { NoteRef, Tag, Ticket, User } from "./tickets"

export interface Stream {
  readonly id: string
  readonly tickets: ReadonlyArray<Pick<Ticket, "id">>
  readonly notes: ReadonlyArray<NoteRef>
  readonly createdBy: Pick<User, "id">
  readonly created: string
  readonly assignee: Pick<User, "id">
  readonly phase: number | null
  readonly isBlockedBy: Pick<Ticket, "id"> | Pick<Stream, "id">
  readonly tags: ReadonlyArray<Pick<Tag, "id">>
}

export const MOCK_STREAM = {
  id: "1",
  tickets: ["1", "2", "4", "3"],
  notes: [],
  createdBy: "1",
  created: "20241329134710",
  lastModified: "20241329134710",
  assignee: "2",
  phase: null
}