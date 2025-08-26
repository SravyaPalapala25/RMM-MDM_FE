import { notify as paxUINotify } from '@paxanimi-hr-os/hros/utils'
import { INotification } from '../types'

const notificationPromise = import('mainApp/notification').then(
  (module) => module.default,
)

const notify = async (
  type: 'success' | 'error' | 'warning' | 'info',
  params: INotification,
) => {
  try {
    const notification = await notificationPromise
    notification[type](params)
  } catch (error) {
    console.error('Failed to use mainApp notification:', error)
    paxUINotify.show({
      type,
      message: params.message,
      description: params.description,
      duration: params.duration || 7000,
      id: params.description,
    })
  }
}

export default {
  success: (params: INotification) => notify('success', params),
  error: (params: INotification) => notify('error', params),
  warning: (params: INotification) => notify('warning', params),
  info: (params: INotification) => notify('info', params),
}
