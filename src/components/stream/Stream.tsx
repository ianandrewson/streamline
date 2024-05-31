import styled from "@emotion/styled"
import React, { useState } from "react"
import { Stream as StreamType } from "../../mocks/streams"
import { Ticket } from "../ticket/Ticket"

export interface StreamProps {
  data: StreamType
  col: number
  row: number
}

  export const Stream: React.FC<StreamProps> = ({ col, row, data }) => {
  const [open, setOpen] = useState(false)

  const handleOpen = () => setOpen(!open)

  let ticketPoints = 1
  const tickets = data.tickets.map((ticket, i) => {
    const currentTicketPoints = ticketPoints
    ticketPoints += ticket.points
    return (<Ticket key={ticket.title} ticket={ticket} col={currentTicketPoints} row={i + 2}/>)
  })

  return (
    <StyledStream streamStart={col} row={row} streamEnd={data.points + col} onClick={handleOpen}>
      <p className="title">
        {open ? "^" : ">" } {data.title}
      </p>
      {open && tickets}
    </StyledStream>
  )
}

const StyledStream = styled.div`
  border: 1px solid red;
  height: fit-content;
  min-height: 50px;
  display: grid;
  grid-column: ${props => props.streamStart} / ${props => props.streamEnd};
  grid-row: ${props => props.row};
  grid-template-columns: subgrid;
  padding: 4px;
  row-gap: 2px;

  .title {
    width: 100%;
    row: 1;
    grid-column: 1 / end;
  }
`