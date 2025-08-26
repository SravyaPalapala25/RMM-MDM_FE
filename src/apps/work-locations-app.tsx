import AppLayout from '@/components/layouts/app-layout'
import { WorkLocationsAppRoutes } from '@/router/routes/work-locations-app-routes'

const WorkLocationsApp = () => {
  return (
    <AppLayout>
      <WorkLocationsAppRoutes />
    </AppLayout>
  )
}

export default WorkLocationsApp
