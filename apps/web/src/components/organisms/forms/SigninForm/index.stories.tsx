import { Meta, StoryObj } from '@storybook/react-vite';
import SigninForm from '.';

const meta = {
  render: (props) => <SigninForm {...props} />,
} satisfies Meta<typeof SigninForm>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: {},
};
