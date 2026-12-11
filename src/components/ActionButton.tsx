import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

type Props = { children: ReactNode; onClick: () => void; disabled?: boolean; secondary?: boolean }

export default function ActionButton({ children, onClick, disabled, secondary }: Props) {
  return (
    <button
      className={`action-button${secondary ? ' action-button--secondary' : ''}`}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {children}
      {!secondary && <ChevronRight size={20} aria-hidden="true" />}
    </button>
  )
}
