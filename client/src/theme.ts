import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: 'hsl(257, 97%, 53%)',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: 'hsl(159, 100%, 49%)',
      contrastText: '#FFFFFF',
    },
    background: {
      default: 'hsl(0, 0%, 100%)',
      paper: 'hsl(180, 6.6667%, 97.0588%)',
    },
    text: {
      primary: 'hsl(210, 25%, 7.8431%)',
      secondary: 'hsl(210, 3%, 46%)',
    },
  },
  typography: {
    fontFamily: "'Montserrat', sans-serif",
    h5: {
      fontWeight: 500,
      fontSize: '1.5rem',
      lineHeight: 1.5,
    },
    h6: {
      fontWeight: 400,
      fontSize: '1.25rem',
      lineHeight: 1.5,
    },
    button: {
      textTransform: 'uppercase',
      fontWeight: 500,
      letterSpacing: '0.02em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 48,
          paddingLeft: 32,
          paddingRight: 32,
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: 'hsl(204, 88%, 53%)',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: 'hsl(195, 15%, 95%)',
      contrastText: 'hsl(210, 25%, 7.8431%)',
    },
    background: {
      default: 'hsl(0, 0%, 0%)',
      paper: 'hsl(228, 9.8039%, 10%)',
    },
    text: {
      primary: 'hsl(200, 6.6667%, 91.1765%)',
      secondary: 'hsl(210, 3%, 46%)',
    },
  },
  typography: {
    fontFamily: "'Montserrat', sans-serif",
    h5: {
      fontWeight: 500,
      fontSize: '1.5rem',
      lineHeight: 1.5,
    },
    h6: {
      fontWeight: 400,
      fontSize: '1.25rem',
      lineHeight: 1.5,
    },
    button: {
      textTransform: 'uppercase',
      fontWeight: 500,
      letterSpacing: '0.02em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 48,
          paddingLeft: 32,
          paddingRight: 32,
        },
      },
    },
  },
});
