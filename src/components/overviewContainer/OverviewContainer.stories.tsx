import { Meta, StoryObj } from "@storybook/react"
import { OverviewContainer, OverviewContainerProps } from "./OverviewContainer"
import { MOCK_RIVER } from "../../mocks/rivers"

const meta: Meta<typeof OverviewContainer> = {
  component: OverviewContainer,
  title: "",
  parameters: { layout: "centered" },
  argTypes: {},
}

export default meta
type Story = StoryObj<typeof OverviewContainer>

export const RiverOverview: Story = {
  render: (args) => (
    <div style={{ width: "1200px" }}>
      <OverviewContainer {...args} />
    </div>
  ),
  args: {
    river: MOCK_RIVER,
  },
}
