import { Button, ImageNotAuth } from '@paxanimi-hr-os/hros/ui'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'

const PermissionDenied = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <div className='flex flex-col items-center px-8 py-12'>
      <ImageNotAuth />
      <p className='mt-6 text-2xl'>403</p>
      <p className='my-2 text-gray-500'>{t('authentication.notAuthorized')}</p>
      <div className='mt-2'>
        <Button onClick={() => navigate(-1)}>{t('common.back')}</Button>
      </div>
    </div>
  )
}

export default PermissionDenied
