const light = {
  bg: "#F4F6FA",
  card: "#FFFFFF",
  text: "#141A2A",
  muted: "#6B7385",
  border: "#E3E7EF",
  primary: "#1E3A8A",
  primarySoft: "#E1E7F5",
  onPrimary: "#FFFFFF",
  warning: "#F5A524",
  danger: "#E5484D",
};

export type Theme = typeof light;

const dark: Theme = {
  bg: "#0B0F17",
  card: "#141A24",
  text: "#ECF0F7",
  muted: "#8A93A6",
  border: "#242C3A",
  primary: "#3B6FE0",
  primarySoft: "#152042",
  onPrimary: "#FFFFFF",
  warning: "#FFB224",
  danger: "#FF6369",
};

export const palette = { light, dark };

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 8, md: 12, lg: 18, pill: 999 };
