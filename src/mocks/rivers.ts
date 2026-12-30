import { MOCK_STREAM_1, MOCK_STREAM_2, MOCK_STREAM_3, MOCK_STREAM_4, Stream } from "./streams"
import { NoteRef, User } from "./tickets"

export interface River {
  streams: ReadonlyArray<Stream>
  notes: ReadonlyArray<NoteRef>
  createdBy: string
  created: string
  lastModified: string
}

export const MOCK_RIVER: River = {
  streams: [MOCK_STREAM_1, MOCK_STREAM_2, MOCK_STREAM_3, MOCK_STREAM_4],
  notes: [],
  createdBy: "1",
  created: "202413134812",
  lastModified: "202413134815"
}