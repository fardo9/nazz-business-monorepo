"use client";

import { ThemeProvider } from "@/contexts/ThemeContext";
import { ContentProvider } from "@/contexts/ContentContext";

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <ContentProvider>{children}</ContentProvider>
    </ThemeProvider>
  );
}
