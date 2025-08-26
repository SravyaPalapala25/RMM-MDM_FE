import { Spinner } from '@paxanimi-hr-os/hros/ui'

const LoadingSpinner = () => {
  return (
    <div
      className='flex items-center justify-center'
      style={{
        minHeight: 240,
      }}
    >
      <Spinner />
    </div>
  )
}

export default LoadingSpinner
