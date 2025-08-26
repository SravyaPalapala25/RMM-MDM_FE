import {
  MAIN_APP_BASE_NAME,
  WORK_LOCATIONS_APP_BASE_NAME,
} from '@/utils/config'
import MainApp from './main-app'
import WorkLocationsApp from './work-locations-app'

export const getAppByBase = (base: string) => {
  switch (base) {
    case MAIN_APP_BASE_NAME:
      return <MainApp />
    case WORK_LOCATIONS_APP_BASE_NAME:
      return <WorkLocationsApp />
    default:
      return null
  }
}
