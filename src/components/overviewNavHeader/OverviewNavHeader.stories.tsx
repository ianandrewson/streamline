import { Meta, StoryObj } from "@storybook/react"
import { OverviewNavHeader, OverviewNavHeaderProps } from "./OverviewNavHeader"

const meta: Meta<typeof OverviewNavHeader> = {
  component: OverviewNavHeader,
  title: "",
  parameters: { layout: "centered" },
  argTypes: {},
}

export default meta
type Story = StoryObj<typeof OverviewNavHeader>

export const DevMonth: Story = {
  render: (args) => (
    <div style={{ width: "1000px" }}>
      <OverviewNavHeader {...args} />
    </div>
  ),
  args: {
    startDay: 0,
    length: 20,
  },
}

export const DevWeek: Story = {
  render: (args) => (
    <div style={{ width: "1000px"}}>
      <OverviewNavHeader {...args} />
    </div>
  ),
  args: {
    startDay: 3,
    length: 5
  }
}