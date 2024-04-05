import React from "react"
import styled from "@emotion/styled"


export interface OverviewContainerProps {

}

export const OverviewContainer = () => {

  const devDays = ["M", "Tu", "W", "Th", "F"]

  return (
    <Grid>
      <p>testing</p>
    </Grid>
  )
}

const Grid = styled.div`
  font-size: 20px;
  display: grid;
  grid-template-columns: repeat(22, 1fr)
`
