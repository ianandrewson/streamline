import { Meta, StoryObj } from "@storybook/react"
import { Stream, StreamProps } from "./Stream"

const meta: Meta<typeof Stream> = {
  component: Stream,
  title: "",
  parameters: { layout: "centered" },
  argTypes: {},
}

export default meta
type Story = StoryObj<typeof Stream>

export const Default: Story = {
  render: (args) => (
    <Stream {...args} />
  ),
  args: {
    row: 1
  },
}
