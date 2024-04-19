import styled from "@emotion/styled"
import React from "react"
import { Stream as StreamType } from "../../mocks/streams"

export interface StreamProps {
  row: number
  data: StreamType
}

export const Stream: React.FC<StreamProps> = ({ row, data }) => {
  return (
    <PlaceholderStream row={row} />
  )
}

const PlaceholderStream = styled.div`
  height: 40px;
  width: 100%;
  border: 1px solid black;
  grid-row: ${props => props.row};
  grid-column: 1 / span 22;
`

/*
Hm hm hm. It is still be determined whether all rivers should be viewable on the timeline, or if a user should just see a list of rivers and select a single river to be placed on the timeline. 
  This should be decided soon, as it will have a major impact on the containing element for a river, like whether or not it should be collapsable.
*/