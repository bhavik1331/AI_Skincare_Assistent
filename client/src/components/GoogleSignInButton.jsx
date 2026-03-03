import { useEffect, useRef } from 'react'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

export default function GoogleSignInButton({ onSuccess, disabled }) {
  const containerRef = useRef(null)
  const onSuccessRef = useRef(onSuccess)
  onSuccessRef.current = onSuccess

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !containerRef.current) return

    const init = () => {
      if (!window.google?.accounts?.id) return
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response) => {
          if (response?.credential) onSuccessRef.current?.(response.credential)
        },
      })
      containerRef.current.innerHTML = ''
      window.google.accounts.id.renderButton(containerRef.current, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'rectangular',
        width: containerRef.current.offsetWidth || 320,
      })
    }

    if (window.google?.accounts?.id) {
      init()
    } else {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.onload = init
      document.head.appendChild(script)
    }
  }, [])

  if (!GOOGLE_CLIENT_ID) return null

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className={disabled ? 'pointer-events-none opacity-50' : ''}
        style={{ minHeight: 44 }}
      />
    </div>
  )
}
