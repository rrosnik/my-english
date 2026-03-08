import { createTheme, responsiveFontSizes } from '@mui/material';

const baseTheme = createTheme({
  colorSchemes: {
    dark: {
      palette: {
        primary: {
          main: '#FF0A8A',
          light: '#FF4DB2',
          dark: '#C6006B',
          contrastText: '#FFFFFF',
        },
        text: {
          primary: '#ffffff',
          secondary: '#99a3af',
          disabled: '#474646',
        },
        background: {
          default: '#2b2b2b',
          paper: '#2b2638',
        },
      },
    },
    light: {
      palette: {
        primary: {
          main: '#FF0A8A',
          light: '#FF4DB2',
          dark: '#C6006B',
          contrastText: '#FFFFFF',
        },
        background: {
          default: '#FAFAFA',
          paper: '#FFFFFF',
        },
        text: {
          primary: '#1A1A1A',
          secondary: '#53585e',
          disabled: '#aaaaaa',
        },
      },
    },
  },
  // palette: {
  //   mode: 'light',
  //   primary: {
  //     main: '#FF0A8A',
  //     light: '#FF4DB2',
  //     dark: '#C6006B',
  //     contrastText: '#FFFFFF',
  //   },
  //   text: {
  //     primary: '#1A1A1A',
  //     secondary: '#53585e',
  //     disabled: '#aaaaaa',
  //   },
  //   background: {
  //     default: '#FAFAFA',
  //     paper: '#FFFFFF',
  //   },
  // },
  typography: {
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: { fontSize: '2.5rem', lineHeight: 1.2, fontWeight: 600, letterSpacing: '-0.02em' },
    h2: { fontSize: '2rem', lineHeight: 1.25, fontWeight: 600, letterSpacing: '-0.015em' },
    h3: { fontSize: '1.75rem', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.01em' },
    h4: { fontSize: '1.5rem', lineHeight: 1.35, fontWeight: 500 },
    h5: { fontSize: '1.25rem', lineHeight: 1.4, fontWeight: 500 },
    h6: { fontSize: '1.125rem', lineHeight: 1.4, fontWeight: 500 },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
      fontSize: '0.875rem',
      letterSpacing: '0.02em',
    },
  },

  components: {
    MuiButton: {
      defaultProps: {
        variant: 'contained',
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          // fontSize: '0.75rem',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        // root: {
        //   fontSize: '0.75rem',
        // },
        // input: {
        //   paddingTop: '0.5rem',
        //   paddingBottom: '0.5rem',
        //   paddingLeft: '0.5rem',
        //   paddingRight: '0.5rem',
        // },
      },
    },
    MuiLink: {
      defaultProps: {},
    },
  },
});

export const mainTheme = responsiveFontSizes(baseTheme);
