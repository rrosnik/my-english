import { Meta, StoryObj } from '@storybook/react-vite';
import SignupForm from '.';

const meta = {
  render: (props) => <SignupForm {...props} />,
} satisfies Meta<typeof SignupForm>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: { name: 'asdasd' },
};
