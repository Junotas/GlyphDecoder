import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface TypeBackground {
    third: string;
  }

  interface PaletteOptions {
    background?: Partial<TypeBackground>;
  }
}

export const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      light: "#9c4dcc",
      main: "#6a1b9a",
      dark: "#38006b",
      contrastText: "#ffffff",
    },

    secondary: {
      light: "#ff79b0",
      main: "#ff4081",
      dark: "#c60055",
      contrastText: "#ffffff",
    },

    text: {
      primary: "#ffffff",
      secondary: "#bdbdbd",
    },

    background: {
      default: "#0b0a10",
      paper: "#151222",
      third: "rgba(255,255,255,0.06)",
    },
  },
});
