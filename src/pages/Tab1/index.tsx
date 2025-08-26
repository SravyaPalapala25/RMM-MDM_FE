import useAuthStore from '@/stores/authStore'
import { uploadFirebaseMultiple } from '@/utils/config/firebase'
import { UPLOAD } from '@/utils/constants/upload'
import { Button, DatePicker, Input, Modal } from '@paxanimi-hr-os/hros/ui'
import { useState } from 'react'
import viteLogo from '/vite2.svg'
import toast from '@/utils/functions/toast'

const Tab1 = () => {
  const [loadingUpload, setLoadingUpload] = useState(false)
  const [open, setOpen] = useState(false)
  const user = useAuthStore((state) => state.user)
  return (
    <div className='flex flex-col gap-4 h-fit px-6 pb-6'>
      <img src={viteLogo} className='w-20 h-20' alt='Vite logo' />
      Hello {user?.employee?.generalInfo?.legalName}
      <div>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
      </div>
      <div className='bg-primary-500 rounded-full w-20 h-20 dark:bg-red-500'></div>
      <Input placeholder='Search...' />
      <DatePicker />
      <Modal open={open} onClose={() => setOpen(false)}>
        Test
      </Modal>
      <Button
        onClick={() => {
          setLoadingUpload(true)
          uploadFirebaseMultiple([
            {
              file: new File(['Hello'], 'hello.txt'),
              folderPath: UPLOAD.PATH.HOME_PAGE,
              isGetUrl: true,
            },
          ])
            .then(() => {
              toast.success({
                message: 'Success',
                description: 'File uploaded successfully.',
              })
              setLoadingUpload(false)
            })
            .catch(() => {
              setLoadingUpload(false)
            })
        }}
        disabled={loadingUpload}
        loading={loadingUpload}
      >
        Upload a file (check Network tab in DevTool)
      </Button>
      <Button
        onClick={() => {
          toast.success({
            message: 'Success',
            description: 'Notification sent successfully.',
          })
          setTimeout(() => {
            toast.error({
              message: 'Error',
              description: 'Something went wrong.',
            })
          }, 1000)
        }}
      >
        Send notification
      </Button>
    </div>
  )
}

export default Tab1
