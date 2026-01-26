import { Meta, StoryObj } from '@storybook/react-vite';
import Button from '.';

const meta = {
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: {
    color: 'primary',
  },
  render: (args) => (
    <Button variant="contained" {...args}>
      Default Button
    </Button>
  ),
};
