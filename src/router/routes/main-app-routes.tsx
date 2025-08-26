import AuthLayout from '@/components/layouts/auth-layout'
import InitDataLayout from '@/components/layouts/init-data-layout'
import PermissionLayout from '@/components/layouts/permission-layout'
import AdminApp from '@/pages/AdminApp'
import NotFound from '@/pages/NotFound'
import { PERMISSIONS } from '@/utils/constants'
import { Route, Routes } from 'react-router'

export const MainAppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<AuthLayout />}>
        <Route element={<InitDataLayout />}>
          <Route
            path=''
            element={<PermissionLayout permissions={[PERMISSIONS.ROOT_VIEW]} />}
          >
            <Route path='' element={<AdminApp />} />
            <Route
              path='tab1'
              element={
                <PermissionLayout permissions={[PERMISSIONS.TAB1_VIEW]}>
                  <AdminApp />
                </PermissionLayout>
              }
            />
            <Route
              path='tab2'
              element={
                <PermissionLayout permissions={[PERMISSIONS.TAB2_VIEW]}>
                  <AdminApp />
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
