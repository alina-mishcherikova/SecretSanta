import { useEffect, useRef } from 'react'

type Handlers = { onKey: (key: string) => void; onSubmit?: () => void; onEscape?: () => void }

/** Lets a physical keyboard drive the on-screen keypad: digits, Backspace, Enter and Escape. */
export default function useKeypadKeys(handlers: Handlers) {
  const latest = useRef(handlers)
  useEffect(() => { latest.current = handlers })

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, [contenteditable="true"]')) return
      const { onKey, onSubmit, onEscape } = latest.current
      if (/^[0-9]$/.test(event.key)) onKey(event.key)
      else if (event.key === 'Backspace' || event.key === 'Delete') onKey('delete')
      else if (event.key === 'Enter' && onSubmit) {
        // Enter on a focused button already activates it; only submit when focus is elsewhere.
        if (target?.closest('button')) return
        onSubmit()
      } else if (event.key === 'Escape' && onEscape) onEscape()
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}
