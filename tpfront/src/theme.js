import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#7c4dff" },
    secondary: { main: "#ff6d00" },
    background: { default: "#fafafa" },
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: [
      "Roboto", "Inter", "system-ui", "-apple-system", "Segoe UI",
      "Helvetica Neue", "Arial", "Noto Sans", "sans-serif"
    ].join(","),
    h1: { fontWeight: 800 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 800 },
  },
  components: {
    MuiCard: { styleOverrides: { root: { boxShadow: "0 8px 30px rgba(0,0,0,.06)" } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});

export default theme;