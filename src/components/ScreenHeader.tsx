import { ArrowLeft } from 'lucide-react'

type Props = { label: string; onBack: () => void; centered?: boolean }

export default function ScreenHeader({ label, onBack, centered }: Props) {
  return (
    <button className={`screen-header${centered ? ' screen-header--centered' : ''}`} onClick={onBack} type="button">
      <ArrowLeft size={20} aria-hidden="true" />
      <span>{label}</span>
    </button>
  )
}
