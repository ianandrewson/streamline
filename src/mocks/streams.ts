import dayjs from "dayjs"
import { BlockedBy, MOCK_TICKETS_1, MOCK_TICKETS_2, MOCK_TICKETS_3, MOCK_TICKETS_4, NoteRef, Tag, Ticket, User } from "./tickets"
import { addPointsSkipWknds } from "@/components/overviewNavHeader/utils"

export interface Stream {
  readonly id: string
  readonly title: string
  readonly tickets: ReadonlyArray<Ticket>
  readonly notes: ReadonlyArray<NoteRef>
  readonly createdBy: string
  readonly created: string
  readonly lastModified: string
  readonly assignee: User["id"]
  readonly phase: number | null
  readonly blockedBy: BlockedBy | null
  readonly tags: ReadonlyArray<Tag["id"]>
  readonly startDate: dayjs.Dayjs | null // Will be transformed from BE string to this type in transform layer
  readonly points: number // Won't exist in BE table, but can be calcd during query and thus added to the response
  readonly estEndDate?: dayjs.Dayjs | null // Will be calc'd in transform layer
}

const mockOnePoints = MOCK_TICKETS_1.reduce((acc, curr) => {
  acc += curr.points
  return acc
}, 0)

export const MOCK_STREAM_1: Stream = {
  id: "1",
  title: "Test Stream 1",
  tickets: MOCK_TICKETS_1,
  notes: [],
  createdBy: "1",
  created: "20240329034710",
  lastModified: "20240329034710",
  assignee: "2",
  phase: null,
  blockedBy: null,
  tags: [],
  startDate: dayjs(),
  points: mockOnePoints,
  estEndDate: addPointsSkipWknds(dayjs(), mockOnePoints)
}

const mockTwoPoints = MOCK_TICKETS_2.reduce((acc, curr) => {
  acc += curr.points
  return acc
}, 0)

export const MOCK_STREAM_2: Stream = {
  id: "2",
  title: "Test Stream 2",
  tickets: MOCK_TICKETS_2,
  notes: [],
  createdBy: "1",
  created: "20240329034710",
  lastModified: "20240329034710",
  assignee: "2",
  phase: null,
  blockedBy: { type: "stream", id: "1" },
  tags: [],
  points: mockTwoPoints,
  // uh oh
  startDate: null,
  estEndDate: null
}

const mockThreePoints = MOCK_TICKETS_3.reduce((acc, curr) => {
  acc += curr.points
  return acc
}, 0)

export const MOCK_STREAM_3: Stream = {
  id: "3",
  title: "Test Stream 3",
  tickets: MOCK_TICKETS_3,
  notes: [],
  createdBy: "1",
  created: "202405121457",
  lastModified: "202405131527",
  assignee: "2",
  phase: null,
  blockedBy: null,
  tags: [],
  points: 6,
  startDate: dayjs().subtract(4, "day"),
  estEndDate: addPointsSkipWknds(dayjs().subtract(3, "day"), mockThreePoints)
}

const mockFourPoints = MOCK_TICKETS_3.reduce((acc, curr) => {
  acc += curr.points
  return acc
}, 0)

export const MOCK_STREAM_4: Stream = {
  id: "4",
  title: "Test Stream 4",
  tickets: MOCK_TICKETS_4,
  notes: [],
  createdBy: "1",
  created: "202405171457",
  lastModified: "202405181527",
  assignee: "2",
  phase: null,
  blockedBy: null,
  tags: [],
  points: 9,
  startDate: dayjs().add(21, "day"),
  estEndDate: addPointsSkipWknds(dayjs().add(17, "day"), mockFourPoints)
}