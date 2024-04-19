import { Meta, StoryObj } from "@storybook/react"
import { Stream, StreamProps } from "./Stream"
import { MOCK_STREAM_1 } from "@/mocks/streams"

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
    row: 1,
    data: MOCK_STREAM_1
  },
}
