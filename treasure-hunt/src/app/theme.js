import { createTheme } from "@mui/material/styles";

const colors = {
  paper: "#F5EFE4",
  paperLight: "#FAF7F0",
  kraft: "#E7D8C2",
  brown: "#3F2B22",
  brownSoft: "#6B5549",
  rose: "#B98B87",
  roseLight: "#D8B9B4",
  ink: "#332923",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: colors.brown },
    secondary: { main: colors.rose },
    background: {
      default: colors.paper,
      paper: colors.paperLight,
    },
    text: {
      primary: colors.ink,
      secondary: colors.brownSoft,
    },
  },

  typography: {
    fontFamily: '"Inter", "Lato", "Source Sans 3", sans-serif',

    h1: {
      fontFamily: '"Cormorant Garamond", "Georgia", serif',
      fontWeight: 500,
      letterSpacing: "-0.025em",
    },

    h2: {
      fontFamily: '"Cormorant Garamond", "Georgia", serif',
      fontWeight: 500,
    },

    button: {
      fontFamily: '"Inter", "Lato", sans-serif',
      textTransform: "none",
      fontWeight: 500,
    },
  },

  shape: {
    borderRadius: 0,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 48,
          borderRadius: 2,
          paddingInline: 22,
        },
      },
    },
  },
});

export { colors };
export default theme;