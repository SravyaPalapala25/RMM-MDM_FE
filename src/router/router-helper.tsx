import { APP_REMOTE_NAME, SUPPORTED_BASES } from '@/utils/config'
import { isInHostApp } from '@/utils/functions'

export const getMatchedBase = () => {
  const isHost = isInHostApp()
  return SUPPORTED_BASES.find((base) =>
    window.location.pathname.startsWith(
      '/' + (isHost ? base : APP_REMOTE_NAME + '/' + base),
    ),
  )
}
