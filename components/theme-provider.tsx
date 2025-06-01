"use client"

import type React from "react"
import { createContext, useContext } from "react"

interface ThemeContextType {
  isDarkMode: boolean
}

const ThemeContext = createContext<ThemeContextType>({ isDarkMode: false })

export const useTheme = () => useContext(ThemeContext)

interface ThemeProviderProps {
  children: React.ReactNode
  isDarkMode: boolean
}

export function ThemeProvider({ children, isDarkMode }: ThemeProviderProps) {
  return (
    <ThemeContext.Provider value={{ isDarkMode }}>
      <div className={isDarkMode ? "dark" : ""}>{children}</div>
    </ThemeContext.Provider>
  )
}
