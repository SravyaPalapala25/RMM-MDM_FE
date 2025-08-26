import { getLocationsAPI } from '@/utils/api/location'
import { QUERY_KEYS } from '@/utils/constants/query-keys'
import { useQuery } from '@tanstack/react-query'
import { Outlet } from 'react-router'
import LoadingSpinner from '../common/LoadingSpinner'
import { useEffect } from 'react'
import useAppStore from '@/stores/appStore'

const InitDataLayout = () => {
  const { initLocations } = useAppStore((state) => state)

  const { data: locationsData, isLoading: isLoadingLocations } = useQuery({
    queryKey: [QUERY_KEYS.GLOBAL_DATA.GET_LOCATIONS],
    queryFn: () =>
      getLocationsAPI({
        locations: undefined,
      }),
    gcTime: Infinity,
    staleTime: 0,
  })

  useEffect(() => {
    if (locationsData) {
      initLocations(locationsData.data?.data || [])
    }
  }, [locationsData, initLocations])

  if (isLoadingLocations) {
    return <LoadingSpinner />
  }
  return <Outlet />
}

export default InitDataLayout
