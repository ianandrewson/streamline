import { Meta, StoryObj } from "@storybook/react"
import { COMPONENT, COMPONENTProps } from "COMPONENT"

const meta: Meta<typeof COMPONENT> = {
  component: COMPONENT,
  title: "",
  parameters: { layout: "centered" },
  argTypes: {},
}

export default meta
type Story = StoryObj<typeof COMPONENT>

export const StoryName: Story = {
  render: args => (
    <COMPONENT {...args} />
  ),
  args: {

  },
}
