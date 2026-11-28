import { createTheme } from '@mui/material/styles';

export const vsCodeTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#1e1e1e',
      paper: '#252526',
    },
    text: {
      primary: '#ffffff',
      secondary: '#858585',
    },
    divider: '#2d2d2d',
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          border: '1px solid #3c3c3c',
          borderRadius: 8,
        },
      },
    },
  },
});

