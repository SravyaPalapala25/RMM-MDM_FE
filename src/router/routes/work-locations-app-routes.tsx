import AuthLayout from '@/components/layouts/auth-layout'
import InitDataLayout from '@/components/layouts/init-data-layout'
import PermissionLayout from '@/components/layouts/permission-layout'
import NotFound from '@/pages/NotFound'
import WorkLocations from '@/pages/WorkLocations'
import { PERMISSIONS } from '@/utils/constants'
import { Route, Routes } from 'react-router'

export const WorkLocationsAppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<AuthLayout />}>
        <Route element={<InitDataLayout />}>
          <Route
            path=''
            element={<PermissionLayout permissions={[PERMISSIONS.ROOT_VIEW]} />}
          >
            <Route path='' element={<WorkLocations />} />
            <Route
              path='tab1'
              element={
                <PermissionLayout permissions={[PERMISSIONS.TAB1_VIEW]}>
                  <WorkLocations />
                </PermissionLayout>
              }
            />
            <Route
              path='tab2'
              element={
                <PermissionLayout permissions={[PERMISSIONS.TAB2_VIEW]}>
                  <WorkLocations />
                </PermissionLayout>
              }
            />
          </Route>
        </Route>
      </Route>

      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}
