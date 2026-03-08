import { StoryObj, Meta } from '@storybook/react-vite';
import SignupPage from '.';

const meta: Meta<typeof SignupPage> = {
  component: SignupPage,
  args: {},
};

export default meta;

export const Default: StoryObj<typeof meta> = {};
