import { useEffect, useState } from 'react'

export function useServiceData(loader, initialValue) {
  const [data, setData] = useState(initialValue)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    loader()
      .then((result) => {
        if (active) {
          setData(result)
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [loader])

  return { data, loading }
}
