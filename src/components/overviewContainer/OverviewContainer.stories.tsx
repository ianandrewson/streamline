import { Meta, StoryObj } from "@storybook/react"
import { OverviewContainer, OverviewContainerProps } from "./OverviewContainer"

const meta: Meta<typeof OverviewContainer> = {
  component: OverviewContainer,
  title: "",
  parameters: { layout: "centered" },
  argTypes: {},
}

export default meta
type Story = StoryObj<typeof OverviewContainer>

export const Default: Story = {
  render: () => (
    <OverviewContainer />
  ),
  args: {

  },
}
