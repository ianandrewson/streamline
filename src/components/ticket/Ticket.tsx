import { Ticket as TicketType } from "@/mocks/tickets"
import styled from "@emotion/styled"
import React from "react"

export interface TicketProps {
  ticket: TicketType
  col: number
  row: number
}

export const Ticket: React.FC<TicketProps> = ({ ticket, col, row }) => {
  
  return (
    <TicketContainer col={col} row={row} span={ticket.points}>
      {ticket.title}
    </TicketContainer>
  )
}

const TicketContainer = styled.div`
  border: 1px solid blue;
  padding: 4px;
  grid-column: ${props => props.col} / span ${props => props.span};
  grid-row: ${props => props.row};
`