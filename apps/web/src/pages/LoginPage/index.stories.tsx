import { Meta, StoryObj } from '@storybook/react-vite';

import LoginPage from '.';

const meta: Meta<typeof LoginPage> = {
  component: LoginPage,
  args: {},
};

export default meta;

export const Default: StoryObj<typeof meta> = {};
