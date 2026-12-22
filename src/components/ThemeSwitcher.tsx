import { Moon, MoonStar, Sun } from 'lucide-react'
import { useTheme, type Theme } from '../theme'

const OPTIONS: { id: Theme; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'dark', label: 'Dark', Icon: Moon },
  { id: 'night', label: 'Night', Icon: MoonStar },
]

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  return (
    <div role="group" aria-label="Color theme" className="flex border border-line bg-charcoal p-0.5">
      {OPTIONS.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={theme === id}
          aria-label={`${label} mode`}
          title={`${label} mode`}
          onClick={() => setTheme(id)}
          className={`p-1.5 transition-colors ${theme === id ? 'bg-ink text-void' : 'text-dim hover:text-ink'}`}
        >
          <Icon size={14} aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}
