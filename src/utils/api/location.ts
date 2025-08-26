import { settingsApi } from './request/instances'

export const getLocationsAPI = async ({
  locations,
}: {
  locations?: string[]
}) => {
  return settingsApi.get('/locations/group-country', {
    params: { locations },
  })
}
