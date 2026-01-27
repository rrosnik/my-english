import { Preview } from '@storybook/react';
import { ThemeProvider } from '@mui/material';
import { mainTheme } from '../src/themes';

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={mainTheme}>
        <Story />
      </ThemeProvider>
    ),
  ],
};

export default preview;
