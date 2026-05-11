import { createTheme, type Shadows } from '@mui/material'

const theme = createTheme({
  // Define system colors
  palette: {
    primary: {
      dark: '#070D59',
      main: '#1F3C88',
      // medium: '#578FCA',
      light: '#5893D4',
    },
    secondary: {
      dark: '#27374d',
      main: '#526d82',
      light: '#9db2bf',
    },
    warning: {
      main: '#FF9D23',
      light: '#FFBF61',
    },
    error: {
      main: '#E55050',
      light: '#FF8080',
    },
    success: {
      main: '#519259',
      light: '#A7D397',
    },
    text: {
      primary: '#2C3E50',
      secondary: '#34495E',
    },
  },

  // Define typography styles
  typography: (palette) => ({
    fontFamily: '"Noto Sans", sans-serif',
    fontSize: 16,
    [`@media (max-width:900px)`]: {
      fontSize: 15,
    },
    [`@media (max-width:600px)`]: {
      fontSize: 14,
    },
    fontWeight: 500,
    letterSpacing: 0.5,
    h1: {
      fontSize: 34,
      [`@media (max-width:900px)`]: {
        fontSize: 32,
      },
      [`@media (max-width:600px)`]: {
        fontSize: 30,
      },
      fontWeight: 700,
      letterSpacing: 0.3,
      color: palette.text.primary,
      lineHeight: 1.5,
    },
    h2: {
      fontSize: 30,
      [`@media (max-width:900px)`]: {
        fontSize: 28,
      },
      [`@media (max-width:600px)`]: {
        fontSize: 26,
      },
      fontWeight: 700,
      color: palette.text.primary,
      lineHeight: 1.5,
    },
    h3: {
      fontSize: 26,
      [`@media (max-width:900px)`]: {
        fontSize: 24,
      },
      [`@media (max-width:600px)`]: {
        fontSize: 22,
      },
      fontWeight: 700,
      color: palette.text.primary,
      lineHeight: 1.5,
    },
    // h4: {
    //   fontSize: 24,
    //   [`@media (max-width:900px)`]: {
    //     fontSize: 22,
    //   },
    //   [`@media (max-width:600px)`]: {
    //     fontSize: 20,
    //   },
    //   fontWeight: 700,
    //   color: palette.text.primary,
    //   lineHeight: 1.5,
    // },
    // h5: {
    //   fontSize: 20,
    //   [`@media (max-width:900px)`]: {
    //     fontSize: 18,
    //   },
    //   [`@media (max-width:600px)`]: {
    //     fontSize: 16,
    //   },
    //   fontWeight: 700,
    //   color: palette.text.primary,
    //   lineHeight: 1.5,
    // },
    body1: {
      fontSize: 16,
      [`@media (max-width:900px)`]: {
        fontSize: 15,
      },
      [`@media (max-width:600px)`]: {
        fontSize: 14,
      },
      color: palette.text.primary,
      lineHeight: 1.5,
    },
    body2: {
      fontSize: 14,
      [`@media (max-width:900px)`]: {
        fontSize: 13,
      },
      [`@media (max-width:600px)`]: {
        fontSize: 12,
      },
      color: palette.text.secondary,
      lineHeight: 1.5,
    },
  }),

  // Define spacing unit
  spacing: 4, // 1 unit = 4px

  // Define shape styles
  // These shapes are used for components like buttons, cards, etc.
  shape: {
    borderRadius: 4,
  },

  shadows: [
    'none',
    '0px 2px 8px 0px #2f2b3d1f',
    ...Array(23).fill('none'),
  ] as Shadows,

  // Define z-index values
  // These z-index values are used to control the stacking order of components
  zIndex: {
    mobileStepper: 1000,
    appBar: 1100,
    drawer: 1200,
    modal: 1300,
    snackbar: 1400,
    tooltip: 1500,
  },

  // Define component styles
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          paddingTop: '2rem',
          paddingBottom: '2rem',
          backgroundColor: 'white',
        },
      },
      defaultProps: {
        maxWidth: 'lg',
      },
    },
  },
})

export default theme
