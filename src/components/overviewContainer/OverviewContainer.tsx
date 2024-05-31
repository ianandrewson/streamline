import React, { useState } from "react"
import styled from "@emotion/styled"
import { OverviewNavHeader } from "../overviewNavHeader/OverviewNavHeader"
import { River as RiverType } from "../../mocks/rivers"
import { Stream } from "../stream/Stream"
import dayjs from "dayjs"
import { getStreamTimelineIndex } from "../overviewNavHeader/utils"


export interface OverviewContainerProps {
  river: RiverType
}

export const OverviewContainer: React.FC<OverviewContainerProps> = ({ river }) => {
  // These should be refactored into a timeline config to allow adjustments. 
  const [timelineStart, setTimelineStart] = useState(dayjs())
  const [timelineLength, setTimelineLength] = useState(20)

  // Timeline length hardcoded to 20 days for now, need to introduce config for different timeline lengths
  // Offset col by one to skip timeline nav arrow
  const streams = river.streams.map((stream, i) => {
    return (
      <Stream key={stream.title} data={stream} col={getStreamTimelineIndex(stream, timelineStart, timelineLength, river)} row={i + 2}/>
    )
  })

  return (
    <Grid>
      <OverviewNavHeader startDay={timelineStart} />
      {streams}
    </Grid>
  )
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(22, 1fr);
  // grid-template-rows: repeat(10, 1fr);
  row-gap: 2px;
`
