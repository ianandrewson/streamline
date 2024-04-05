import React from "react"
import styled from "@emotion/styled"
import { OverviewNavHeader } from "../overviewNavHeader/OverviewNavHeader"


export interface OverviewContainerProps {

}

export const OverviewContainer = () => {
  return (
    <Grid>
      <OverviewNavHeader />
    </Grid>
  )
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(22, 1fr)
`
