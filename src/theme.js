import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#001AFF',
      dark: '#000080',
      contrastText: '#ffffff',
    },
    danger: {
      main: '#BF1D1D',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#101114',
      secondary: '#6B7280',
    },
    success: {
      main: '#06331D',
      light: '#DCFAEB',
    },
    info: {
      main: '#3B82F6',
      contrastText: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 600, fontSize: '1.25rem' },
    h6: { fontWeight: 600, fontSize: '1rem' },
    body2: { fontSize: '0.875rem' },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: '0' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { height: 'auto', borderRadius: '0' },
        colorPrimary: {
          backgroundColor: '#E5EFFF',
          color: '#001AFF',
        },
        colorSuccess: {
          backgroundColor: '#DCFAEB',
          color: '#06331D',
        },
        colorError: {
          backgroundColor: '#FDE8E8',
          color: '#BF1D1D',
        },
        colorDefault: {
          backgroundColor: '#F3F4F6',
          color: '#6B7280',
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 36,
          fontWeight: 600,
        },
        indicator: {
          height: 4,
          borderRadius: 0,
          left: '7px !important',
          width: '80px !important',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 36,
          fontWeight: 600,
          py: 0.5,
          textTransform: 'none',
        },
      },
    },
  },
});

export default theme;
