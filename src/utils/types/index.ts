import { ICompany, IEmployee, ILocation } from '@paxanimi-hr-os/hros/utils'

export interface IUser {
  _id: string
  email: string
  employee: IEmployee
  location: ILocation
  permissionEmployee: string[]
  permissionAdmin: string[]
  roles: string[]
  signInRole: string[]
  companies: ICompany[]
  tenantId: string
  isAdmin: string
  customization?: {
    theme: 'DARK' | 'LIGHT'
    color: string
    customTables?: {
      tableName: string
      columns: string[]
    }[]
  }
  // customer
  fullName?: string
  company?: ICompany
  // customer?: IUserCustomer
}

export interface ILocationGroupedCountry {
  country: {
    _id: string
    name: string
    flag: string
  }
  data: ILocation[]
}

export interface INotification {
  message: string
  description?: string
  duration?: number
}
