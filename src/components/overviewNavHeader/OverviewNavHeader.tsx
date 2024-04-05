import React from "react"
import { getDayArray } from "./utils"
import styled from "@emotion/styled"

export interface OverviewNavHeaderProps {
  readonly startDay?: number
  readonly length?: number
}

export const OverviewNavHeader: React.FC<OverviewNavHeaderProps> = ({
  startDay = 0,
  length = 20
}) => {

  const dayArray = getDayArray(startDay, length)

  const Days = dayArray.map(day => <Day>{day}</Day>)

  return(
    <>
      <Day>{"<-"}</Day>
      {Days}
      <Day>{"->"}</Day>
    </>
  )
}

const Day = styled.div`
  height: 20px;
  width: 20px;
  border: black 1px solid;
  text-align: center;
  margin: auto;
`