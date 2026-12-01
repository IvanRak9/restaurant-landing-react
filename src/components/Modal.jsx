import { useEffect, useRef } from 'react'

// Accessible modal: closes on Escape, backdrop click and the close button
export default function Modal({ open, onClose, children }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-up w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl dark:bg-stone-900"
      >
        {children}
        <button
          ref={closeRef}
          onClick={onClose}
          className="mt-8 rounded-full bg-stone-900 px-8 py-3 font-bold text-white hover:bg-stone-700 dark:bg-gold-500 dark:text-stone-900"
        >
          Great!
        </button>
      </div>
    </div>
  )
}
