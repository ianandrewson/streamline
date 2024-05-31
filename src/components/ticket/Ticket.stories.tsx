import { Meta, StoryObj } from "@storybook/react"
import { Ticket, TicketProps } from "./Ticket"
import { Ticket_1 } from "@/mocks/tickets"

const meta: Meta<typeof Ticket> = {
  component: Ticket,
  title: "",
  parameters: { layout: "centered" },
  argTypes: {},
}

export default meta
type Story = StoryObj<typeof Ticket>

export const Default: Story = {
  render: () => (
    <Ticket ticket={Ticket_1}/>
  ),
  args: {

  },
}
