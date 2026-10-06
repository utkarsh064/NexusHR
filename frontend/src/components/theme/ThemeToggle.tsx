import { useEffect, useState } from "react"
import { Button } from "../ui/button"

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark")
      setDarkMode(true)
    } else {
      document.documentElement.classList.remove("dark")
      setDarkMode(false)
    }
  }, [])

  const toggleTheme = () => {
    const nextTheme = !darkMode

    setDarkMode(nextTheme)

    if (nextTheme) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </Button>
  )
}

export default ThemeToggle