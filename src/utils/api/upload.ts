import { api } from './request/instances'

export const uploadFilesAPI = (params: { attachments: Array<any> }) => {
  return api.post('/attachments/add', params)
}
