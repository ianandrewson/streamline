import styled from "@emotion/styled"
import React from "react"
import { Stream as StreamType } from "../../mocks/streams"
import { Accordion, AccordionSummary } from "@mui/material"

export interface StreamProps {
  row: number
  data: StreamType
}

export const Stream: React.FC<StreamProps> = ({ row, data }) => {
  return (
    <Accordion>
      <AccordionSummary>{data.title}</AccordionSummary>
    </Accordion>
  )
}

export const PlaceholderStream: React.FC<StreamProps> = ({ row, data }) => {
  return (
    <PlaceholderContainer row={row} />
  )
}

const PlaceholderContainer = styled.div`
  height: 40px;
  width: 100%;
  border: 1px solid black;
  grid-row: ${props => props.row};
  grid-column: 1 / span 22;
`
