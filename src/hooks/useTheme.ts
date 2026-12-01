import { palette } from "@/constants/theme";
import { useColorScheme } from "react-native";

export function useTheme() {
  const scheme = useColorScheme();
  return scheme === "dark" ? palette.dark : palette.light;
}
