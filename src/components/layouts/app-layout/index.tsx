import '@/i18n/config'
import i18next from '@/i18n/config'
import useAuthStore from '@/stores/authStore'
import {
  checkEnvValid,
  getLocalToken,
  getLocalUser,
  isInHostApp,
} from '@/utils/functions'
import { PaxUIProvider } from '@paxanimi-hr-os/hros/core'
import '@paxanimi-hr-os/hros/ui/styles.css'
import { getTailwindPaletteFromColor } from '@paxanimi-hr-os/hros/utils'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useEffect } from 'react'
import './index.css'
import { queryClient } from '@/utils/config/react-query'

function AppLayout({ children }: { children: React.ReactNode }) {
  const { isValid: isEnvValid, invalidVars } = checkEnvValid()

  useEffect(() => {
    const updateTheme = (color?: string, themeMode?: string) => {
      // Set attributes inside the inner div inside shadow DOM
      document.documentElement.setAttribute('data-mode', themeMode || '')
      document.documentElement.setAttribute('data-theme', color || '')

      if (color) {
        const palette = getTailwindPaletteFromColor(color)

        Object.entries(palette).forEach(([key, value]) => {
          document.documentElement.style.setProperty(`--primary-${key}`, value)
        })
      }
    }

    const initialColor = localStorage.getItem('primary_color') ?? undefined
    const initialThemeMode = localStorage.getItem('theme_mode') ?? undefined
    updateTheme(initialColor, initialThemeMode)

    const handleThemeUpdate = (
      event: CustomEvent<{ color?: string; themeMode?: string }>,
    ) => {
      if (event.detail) {
        updateTheme(event.detail.color, event.detail.themeMode)
      }
    }

    window.addEventListener('themeUpdated', handleThemeUpdate as EventListener)
    return () => {
      window.removeEventListener(
        'themeUpdated',
        handleThemeUpdate as EventListener,
      )
    }
  }, [])

  useEffect(() => {
    const token = getLocalToken()
    const user = getLocalUser()
    if (token) {
      useAuthStore.setState({ token })
    }
    if (user) {
      useAuthStore.setState({ user })
    }
    const newLocale = localStorage.getItem('locale')
    if (newLocale) {
      i18next.changeLanguage(newLocale)
    }
  }, [])

  if (!isInHostApp()) {
    return (
      <div>
        Error: This app doesn't support running outside of the Vite-host (old
        UmiJS) app yet.
      </div>
    )
  }

  return (
    <div className='remote-app-container'>
      {!isEnvValid && (
        <div className='bg-red-800 text-white px-6 py-2'>
          Env invalid: <b>{invalidVars.join(', ')}</b>
        </div>
      )}
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <PaxUIProvider locale={i18next.language}>{children}</PaxUIProvider>
      </QueryClientProvider>
    </div>
  )
}

export default AppLayout
