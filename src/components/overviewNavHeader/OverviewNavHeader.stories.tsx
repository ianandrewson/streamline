import { Meta, StoryObj } from "@storybook/react"
import { OverviewNavHeader, OverviewNavHeaderProps } from "./OverviewNavHeader"
import dayjs from "dayjs"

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
    startDay: dayjs(),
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
    startDay: dayjs("05-21-2024").add(2, "day"),
    length: 5
  }
}