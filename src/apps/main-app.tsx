import AppLayout from '@/components/layouts/app-layout'
import { MainAppRoutes } from '@/router/routes/main-app-routes'

const MainApp = () => {
  return (
    <AppLayout>
      <MainAppRoutes />
    </AppLayout>
  )
}

export default MainApp
