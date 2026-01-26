import { Preview } from '@storybook/react';
import { ThemeProvider } from '@mui/material';
import { lightTheme } from '../src/themes';

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={lightTheme}>
        <Story />
      </ThemeProvider>
    ),
  ],
};

export default preview;
