import { River as RiverType } from "@/mocks/rivers"
import { Stream as StreamType} from "@/mocks/streams"
import dayjs from "dayjs"

export const getDayArray = (startDate: dayjs.Dayjs, length: number = 20) => {
  const result: dayjs.Dayjs[] = [startDate]

  let counter = 1
  let offset = 1
  while (counter < length) {
    const dateToAdd = startDate.add(offset, "day")

    if (dateToAdd.format("dd") === "Sa" || dateToAdd.format("dd") === "Su") {
      offset++
      continue
    }

    result.push(dateToAdd)
    offset++
    counter++
  }

  return result
}

export const getStreamTimelineIndex = (stream: StreamType, timelineStart: dayjs.Dayjs, timelineLength: number, river: RiverType) => {
  const timeline = getDayArray(timelineStart, timelineLength)

  if (!stream.startDate && stream.blockedBy?.id) {
    const estStartDate = getBlockedStartDate(stream, river)

    if (!estStartDate) return 0
    else if (estStartDate?.isAfter(timeline.slice(-1)[0])) {
      return timeline.length + 1
    }
    else if (estStartDate?.isBefore(timeline[0]) && estStartDate.format("YYYY-MM-DD")!== timeline[0].format("YYYY-MM-DD")) {
      return 0
    }

    for (let i = 0; i < timelineLength; i++) {
      console.log("i: ", i, "; date: ", timeline[i].format("YYYY-MM-DD"))
      if (timeline[i].format("YYYY-MM-DD") === estStartDate?.format("YYYY-MM-DD")) {
        return i + 2
      }
    }
  }

  // Place streams that start after the end of the timeline in last nav column
  if (stream.startDate.isAfter(timeline.slice(-1)[0])) {
    return timeline.length + 1
  }

  // Place streams that started before the first day in the timeline in first nav column
  if (stream.startDate.isBefore(timeline[0]) && stream.startDate.format("YYYY-MM-DD")!== timeline[0].format("YYYY-MM-DD")) {
    return 0
  }

  let result = 0
  for (let i = 0; i < timeline.length; i++) {
    if (stream.startDate.format("YYYY-MM-DD") === timeline[i].format("YYYY-MM-DD")) {
      result = i + 1
      break
    }
  }

  // offset by one because of zero index
  return result + 1
}

const getBlockedStartDate = (blockedStream: StreamType, river: RiverType) => {
  // Support for blocking by tickets to be implemented later
  if (blockedStream.blockedBy?.type === "ticket") return dayjs()

  const blockingStream = river.streams.find(stream => stream.id === blockedStream.blockedBy?.id)

  // TODO: blocked by a stream that's blocked by another stream; recurrsion?
  // bug here if returned date is on weekend
  const estBlockedStartDate = blockingStream?.estEndDate?.add(1, "day")
  const estDayAbbr = estBlockedStartDate?.format("dd")
  console.log("estDayAbbr: ", estDayAbbr)
  if (estDayAbbr === "Sa") {
    return estBlockedStartDate?.add(2, "day")
  } else if (estDayAbbr === "Su") {
    return estBlockedStartDate?.add(1, "day")
  }
  return estBlockedStartDate
}

// Stretch: support holidays
export const addPointsSkipWknds = (startDate: dayjs.Dayjs, days: number) => {
  let counter = 1
  let result = startDate
  while (counter < days) {
    result = result.add(1, "day")
    if (result.format("dd") === "Sa" || result.format("dd") === "Su") {
      continue
    }
    counter++
  }
  return result
}