import React, { useState } from "react"
import { getDayArray } from "./utils"
import styled from "@emotion/styled"
import dayjs from "dayjs"

export interface OverviewNavHeaderProps {
  readonly startDay: dayjs.Dayjs
  readonly length?: number
}

export const OverviewNavHeader: React.FC<OverviewNavHeaderProps> = ({
  startDay,
  length = 20
}) => {
  // const [timelineStart, setTimelineStart] = useState(dayjs())

  const dayArray = getDayArray(startDay, length)

  const Days = dayArray.map((day, i) => <Day key={day + "-" + i}>{`${day.format("dd")} ${day.format("D")}`}</Day>)

  return(
    <DayContainer numDays={Days.length + 2}>
      <Day>{"<-"}</Day>
      {Days}
      <Day>{"->"}</Day>
    </DayContainer>
  )
}

const DayContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  grid-row: 1;
  grid-column: 1 / span ${props => props.numDays}
`

const Day = styled.div`
  height: 20px;
  width: 20px;
  border: black 1px solid;
  text-align: center;
  width: 99%;
`

/*
If the OverviewContainer is a grid, this component will be the first row in the grid.
It should be able to fit 100% of the OverviewContainer.
  The issue with this is what happens when a user starts to adjust time ranges?
    We should probably keep fixed increments of time ranges
  Day boxes need to be able to evenly space along the entire nav header, so that the number of displayed days can change: A month has 20 days, a week would have 5
    What happens when a user starts their grid on a day besides Monday?
      Should still go Monday to Friday, or Wednesday to Tuesday e.g.
Should probably keep a config file in global state, as tickets, rivers, and streams will all need to know what the time length of this header is. 
  Configuration changes will be triggered from here as we develop the zoom functionality.
Days need to calculate their width based on the number of days in the time window configuration.
Would be nice to have a way to loosely group a "time unit" together; a week within a month
If there is enough space, like there would be when rendering a single week, to show the entire day name instead of an abbreviation.
*/