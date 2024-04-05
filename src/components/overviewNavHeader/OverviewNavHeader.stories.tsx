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

export const StoryName: Story = {
  render: (args) => (
    <OverviewNavHeader {...args} />
  ),
  args: {
    startDay: 0,
    length: 20,
  },
}
