import { ILocationGroupedCountry } from '@/utils/types'
import { ILocation } from '@paxanimi-hr-os/hros/utils'
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface IAppStore {
  locations: ILocation[]
  locationsGroupedCountry: ILocationGroupedCountry[]
  initLocations: (locationsGroupedCountry: ILocationGroupedCountry[]) => void

  // declare more states here example departments, positions, etc
}

const useAppStore = create<IAppStore>()(
  devtools(
    (set) => ({
      locations: undefined,
      locationsGroupedCountry: undefined,
      initLocations: (locationsGroupedCountry: ILocationGroupedCountry[]) => {
        set({
          locations: locationsGroupedCountry.map((item) => item.data).flat(),
          locationsGroupedCountry,
        })
      },
    }),
    { name: 'app-store' },
  ),
)

export default useAppStore
