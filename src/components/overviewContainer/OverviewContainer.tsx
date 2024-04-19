import React from "react"
import styled from "@emotion/styled"
import { OverviewNavHeader } from "../overviewNavHeader/OverviewNavHeader"
import { River as RiverType } from "../../mocks/rivers"
import { PlaceholderStream as Stream } from "../stream/Stream"


export interface OverviewContainerProps {
  river: RiverType
}

export const OverviewContainer: React.FC<OverviewContainerProps> = ({ river }) => {
  // const riverEls = rivers.map((river, i) => <River row={i + 2}/>)
  const streams = river.streams.map((stream, i) => <Stream row={i + 2} data={stream} />)
  return (
    <Grid>
      <OverviewNavHeader />
      {streams}
    </Grid>
  )
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(22, 1fr);
  grid-template-rows: repeat(10, 1fr);
  column-gap: 10px;
  row-gap: 2px;
`
