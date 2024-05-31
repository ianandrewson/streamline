import { Meta, StoryObj } from "@storybook/react"
import { Stream, StreamProps } from "./Stream"
import { MOCK_STREAM_1 } from "@/mocks/streams"
import styled from "@emotion/styled"
import { Ticket as TicketType } from "@/mocks/tickets"

const meta: Meta<typeof Stream> = {
  component: Stream,
  title: "",
  parameters: {},
  argTypes: {},
}

export default meta
type Story = StoryObj<typeof Stream>

export const Default: Story = {
  render: (args) => (
    <Container>
      <Stream {...args} />
    </Container>
  ),
  args: {
    // row: 1,
    // col: 1,
    // start: 1,
    // end: 12,
    col: 1,
    row: 1,
    data: MOCK_STREAM_1
  },
}

const Container = styled.div`
  border: 1px solid black;
  width: 95%;
  height: 600px;
  translate: 0 100px;
  display: grid;
  grid-template-rows: repeat(6, 50px);
  grid-template-columns: repeat(12, 1fr);
`