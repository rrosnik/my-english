import { Preview } from '@storybook/react';
import { ThemeProvider } from '@mui/material/styles';
import { mainTheme } from '../src/themes';

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider theme={mainTheme} defaultMode="dark">
        <Story />
      </ThemeProvider>
    ),
  ],
};

export default preview;
