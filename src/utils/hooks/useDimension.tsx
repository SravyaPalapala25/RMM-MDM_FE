import { useEffect, useState } from 'react'

const useDimension = () => {
  const [dimension, setDimension] = useState({
    width: 0,
    height: 0,
  })

  useEffect(() => {
    const updateDimension = () => {
      const h = window.innerHeight
      const w = window.innerWidth
      setDimension({
        width: w,
        height: h,
      })
    }

    updateDimension()
    window.addEventListener('resize', updateDimension)

    return () => {
      window.removeEventListener('resize', updateDimension)
    }
  }, [])

  return dimension
}

export default useDimension
