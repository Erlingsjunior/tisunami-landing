import { useEffect, useState } from 'react'

/** A página já rolou mais que `limite` px? (ex.: abas fixas ficam compactas). */
export function useRolouDoTopo(limite = 120) {
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    const medir = () => setRolou(window.scrollY > limite)
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    return () => window.removeEventListener('scroll', medir)
  }, [limite])

  return rolou
}
