import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { getTheme, setTheme, type Theme } from '../../lib/theme'

export function ThemeToggle() {
  const [theme, set] = useState<Theme>(getTheme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      aria-label={`Switch to ${next} mode`}
      aria-pressed={theme === 'dark'}
      onClick={() => { setTheme(next); set(next) }}
      className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line text-fg hover:bg-surface-2"
    >
      {theme === 'dark' ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
    </button>
  )
}
