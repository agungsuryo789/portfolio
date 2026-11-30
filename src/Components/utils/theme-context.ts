import { createContext } from "react";

export interface ThemeContextProps {
  toggleDarkMode: () => void;
}

export const ThemeContext = createContext<ThemeContextProps>({
  toggleDarkMode: () => {},
});
