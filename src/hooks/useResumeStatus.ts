import { useEffect, useState } from 'react'
import { site } from '../config/site'

/** Checks whether the resume PDF is actually present in /public. */
export function useResumeStatus(): 'checking' | 'ok' | 'missing' {
  const [status, setStatus] = useState<'checking' | 'ok' | 'missing'>('checking')
  useEffect(() => {
    let cancelled = false
    fetch(site.resumePath, { method: 'HEAD' })
      .then((r) => {
        const type = r.headers.get('content-type') ?? ''
        if (!cancelled) setStatus(r.ok && type.includes('pdf') ? 'ok' : 'missing')
      })
      .catch(() => !cancelled && setStatus('missing'))
    return () => {
      cancelled = true
    }
  }, [])
  return status
}
