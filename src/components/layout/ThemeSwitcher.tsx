'use client';

import { useTheme } from '@/components/providers/ThemeProvider';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex gap-2 p-1 glass" style={{ borderRadius: '2rem', padding: '0.25rem' }}>
      <button 
        onClick={() => setTheme('light')}
        title="Light Theme"
        style={{ 
          width: '24px', 
          height: '24px', 
          borderRadius: '50%', 
          backgroundColor: '#0d9488',
          border: theme === 'light' ? '2px solid var(--foreground)' : 'none',
          cursor: 'pointer'
        }}
      />
      <button 
        onClick={() => setTheme('dark')}
        title="Dark Theme"
        style={{ 
          width: '24px', 
          height: '24px', 
          borderRadius: '50%', 
          backgroundColor: '#020617',
          border: theme === 'dark' ? '2px solid #fff' : 'none',
          cursor: 'pointer'
        }}
      />
      <button 
        onClick={() => setTheme('sky')}
        title="Sky Blue Theme"
        style={{ 
          width: '24px', 
          height: '24px', 
          borderRadius: '50%', 
          backgroundColor: '#0ea5e9',
          border: theme === 'sky' ? '2px solid var(--foreground)' : 'none',
          cursor: 'pointer',
          transition: 'transform 0.2s ease',
          transform: theme === 'sky' ? 'scale(1.2)' : 'scale(1)'
        }}
      />
      <button 
        onClick={() => setTheme('nature')}
        title="Nature Green Theme"
        style={{ 
          width: '24px', 
          height: '24px', 
          borderRadius: '50%', 
          backgroundColor: '#16a34a',
          border: theme === 'nature' ? '2px solid var(--foreground)' : 'none',
          cursor: 'pointer',
          transition: 'transform 0.2s ease',
          transform: theme === 'nature' ? 'scale(1.2)' : 'scale(1)'
        }}
      />
    </div>
  );
}
