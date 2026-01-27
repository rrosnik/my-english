import { Meta, StoryObj } from '@storybook/react-vite';
import Slideshow from '.';

const meta = {
  render: (args) => (
    <div style={{ width: '500px', height: '800px' }}>
      <Slideshow {...args} />
    </div>
  ),
} satisfies Meta<typeof Slideshow>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  args: {
    imageSources: ['https://picsum.photos/200/300', 'https://picsum.photos/250/300', 'https://picsum.photos/300/200', 'https://picsum.photos/200/200', 'https://picsum.photos/300/300'],
    interval: 6000,
  },
};
