import {
  ILocation,
  IPermission,
  IPermissionLocation,
} from '@paxanimi-hr-os/hros/utils'

export const isInHostApp = (): boolean => {
  return typeof window.__HOST_APP__ !== 'undefined'
}

export const checkEnvValid = () => {
  const invalidVars = []
  if (!import.meta.env.VITE_MAIN_APP_URL) {
    invalidVars.push('VITE_MAIN_APP_URL')
  }
  if (!import.meta.env.VITE_API_URL) {
    invalidVars.push('VITE_API_URL')
  }
  if (!import.meta.env.VITE_BASE_URL) {
    invalidVars.push('VITE_BASE_URL')
  }
  if (!import.meta.env.VITE_APP_PORT) {
    invalidVars.push('VITE_APP_PORT')
  }
  if (!import.meta.env.VITE_FIREBASE_API_KEY) {
    invalidVars.push('VITE_FIREBASE_API_KEY')
  }
  if (!import.meta.env.VITE_FIREBASE_AUTH_DOMAIN) {
    invalidVars.push('VITE_FIREBASE_AUTH_DOMAIN')
  }
  if (!import.meta.env.VITE_FIREBASE_PROJECT_ID) {
    invalidVars.push('VITE_FIREBASE_PROJECT_ID')
  }
  if (!import.meta.env.VITE_FIREBASE_STORAGE_BUCKET) {
    invalidVars.push('VITE_FIREBASE_STORAGE_BUCKET')
  }
  if (!import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID) {
    invalidVars.push('VITE_FIREBASE_MESSAGING_SENDER_ID')
  }
  if (!import.meta.env.VITE_FIREBASE_APP_ID) {
    invalidVars.push('VITE_FIREBASE_APP_ID')
  }
  if (!import.meta.env.VITE_FIREBASE_MEASUREMENT_ID) {
    invalidVars.push('VITE_FIREBASE_MEASUREMENT_ID')
  }
  return {
    isValid: invalidVars.length === 0,
    invalidVars: invalidVars,
  }
}

export const getLocalToken = () => {
  const token = localStorage.getItem('token')
  if (token) {
    const tokenData = JSON.parse(token)
    if (tokenData) {
      return tokenData
    }
  }
  return null
}

export const getLocalUser = () => {
  const user = localStorage.getItem('user')
  if (user) {
    const userData = JSON.parse(user)
    if (userData) {
      return userData
    }
  }
  return null
}

export const getTenantId = () => {
  const tenantId = localStorage.getItem('tenant_id')
  if (tenantId === 'undefined') return null
  return tenantId
}

export const getCompanyId = () => {
  const id = localStorage.getItem('company_id')
  if (id === 'undefined') return null
  return id
}

export const getPermissions = (): IPermissionLocation[] => {
  if (typeof window !== 'undefined') {
    const permissions = localStorage.getItem('permissions')
    if (!permissions || permissions === 'undefined') return []
    if (permissions) {
      const parsePermissions: IPermissionLocation[] = JSON.parse(permissions)
      return parsePermissions || []
    }
  }
  return []
}

export const checkPermissions = (
  permissions: IPermission | IPermission[] | boolean,
) => {
  if (typeof window !== 'undefined') {
    if (typeof permissions === 'boolean') return permissions
    if (!permissions || (Array.isArray(permissions) && !permissions.length))
      return true
    const userPermissions = getPermissions()

    if (userPermissions.length > 0) {
      const existPermission = userPermissions.some((userPermission) => {
        if (Array.isArray(permissions))
          return permissions.find(
            (item) =>
              item.name === userPermission.name &&
              item.action === userPermission.action,
          )
        return (
          permissions.name === userPermission.name &&
          permissions.action === userPermission.action
        )
      })
      return Boolean(existPermission)
    }
  }

  return false
}

export const getLocationByPermission = (permission: IPermissionLocation) => {
  const res = getPermissions()
  const find = res.find(
    (item) =>
      item.name === permission.name && permission.action === item.action,
  )
  return find?.locations || []
}

export const mapLocationsByIds = (locations: ILocation[], ids: string[]) => {
  return locations.filter((item) => ids.some((id) => item._id === id))
}
