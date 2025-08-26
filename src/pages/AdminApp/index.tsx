import { PERMISSIONS } from '@/utils/constants'
import { checkPermissions } from '@/utils/functions'
import useMyMatch from '@/utils/hooks/useMyMatch'
import useMyNavigate from '@/utils/hooks/useMyNavigate'
import { Tabs } from '@paxanimi-hr-os/hros/ui'
import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

const AdminApp = () => {
  console.log('🚀 ~ AdminApp ~ AdminApp:')

  const { t } = useTranslation()

  // ROUTES
  const navigate = useMyNavigate()
  const params = useMyMatch('/:tabName')?.params
  const tabName: string | undefined = params?.tabName

  // PERMISSIONS
  const canViewTab1 = checkPermissions([PERMISSIONS.TAB1_VIEW])
  const canViewTab2 = checkPermissions([PERMISSIONS.TAB2_VIEW])

  // CONSTANTS
  const tabItems = useMemo(
    () => [
      ...(canViewTab1
        ? [
            {
              tabName: t('app.tab1'),
              key: 'tab1',
              content: 'Admin App tab 1',
            },
          ]
        : []),
      ...(canViewTab2
        ? [
            {
              tabName: t('app.tab2'),
              key: 'tab2',
              content: 'Admin App tab 2',
            },
          ]
        : []),
    ],
    [canViewTab1, canViewTab2],
  )

  // EFFECTS
  useEffect(() => {
    if (!tabName) {
      const firstTabKey = tabItems?.[0]?.key
      if (firstTabKey) {
        navigate.push(`/${firstTabKey}`)
      }
    }
  }, [navigate, tabName, tabItems])

  // MEMOS
  const activeKey = useMemo(() => {
    return tabItems.findIndex((item) => item.key === tabName)
  }, [tabName, tabItems])

  // RENDER
  if (!tabName) {
    return null
  }
  return (
    <div>
      <Tabs
        tabHeadClasses='w-full pl-6 shadow-md [&>ul]:!mb-0'
        itemClasses='h-[60px] !p-0 !text-[16px]'
        tabItems={tabItems}
        defaultActiveKey={activeKey}
        onChange={(key) => {
          navigate.push(`/${key.key}`)
        }}
      />
    </div>
  )
}

export default AdminApp
