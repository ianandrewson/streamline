import { MOCK_STREAM, Stream } from "./streams"
import { NoteRef, User } from "./tickets"

export interface River {
  streams: ReadonlyArray<Pick<Stream, "id">>
  notes: ReadonlyArray<NoteRef>
  createdBy: Pick<User, "id">
  created: string
  lastModified: string
}

export const MOCK_RIVER: River = {
  streams: [MOCK_STREAM.id],
  notes: [],
  createdBy: "1" as User["id"],
  created: "202413134812",
  lastModified: "202413134815"
}