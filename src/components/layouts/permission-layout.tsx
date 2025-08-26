import { checkPermissions } from '@/utils/functions'
import { IPermission } from '@paxanimi-hr-os/hros/utils'
import { Outlet } from 'react-router'
import PermissionDenied from '../common/PermissionDenied'
import { ReactNode } from 'react'

const PermissionLayout = ({
  permissions,
  children,
}: {
  permissions: IPermission[]
  children?: ReactNode
}) => {
  if (checkPermissions(permissions)) {
    return children || <Outlet />
  }
  return <PermissionDenied />
}

export default PermissionLayout
