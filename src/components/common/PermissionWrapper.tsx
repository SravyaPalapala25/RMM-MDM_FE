import { checkPermissions } from '@/utils/functions'
import { IPermissionLocation } from '@paxanimi-hr-os/hros/utils'
import type { ReactNode } from 'react'

const PermissionWrapper = ({
  permission,
  children,
}: {
  permission: IPermissionLocation
  children: ReactNode
}) => {
  if (checkPermissions(permission)) {
    return children
  }
  return null
}

export default PermissionWrapper
