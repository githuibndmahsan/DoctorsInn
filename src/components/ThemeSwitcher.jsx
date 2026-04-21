import { useTheme } from './ThemeProvider.jsx'

const THEMES = [
  { id: 'light',  color: '#0d9488', label: 'Light' },
  { id: 'dark',   color: '#020617', label: 'Dark' },
  { id: 'sky',    color: '#0ea5e9', label: 'Sky' },
  { id: 'nature', color: '#16a34a', label: 'Nature' },
]

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex gap-2 glass" style={{ borderRadius: '2rem', padding: '0.25rem' }}>
      {THEMES.map(t => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          title={`${t.label} Theme`}
          style={{
            width: '24px', height: '24px', borderRadius: '50%',
            backgroundColor: t.color,
            border: theme === t.id ? '2px solid var(--foreground)' : '2px solid transparent',
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
            transform: theme === t.id ? 'scale(1.2)' : 'scale(1)',
          }}
        />
      ))}
    </div>
  )
}
