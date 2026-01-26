import { createTheme } from '@mui/material';

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#FF008A',
      light: '#FF4DB2',
      dark: '#C6006B',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#6C2BD9',
      light: '#9A6DF0',
      dark: '#4A1CA3',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#5F6368',
    },
  },
});
