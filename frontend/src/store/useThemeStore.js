import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("globetrotter-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("globetrotter-theme", theme);
    set({ theme });
  },
}));