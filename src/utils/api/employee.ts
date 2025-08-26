import { api } from './request/instances'

export const searchEmployeeAPI = ({
  search,
  status,
}: {
  search: string
  status: string | string[]
}) => {
  return api.get('/employees/search', { params: { search, status } })
}
