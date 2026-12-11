import type { Guest } from '../types'
import { Check } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

type Props = { guest: Guest; opened?: boolean; onClick: () => void }

export default function PatchCard({ guest, opened, onClick }: Props) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.button initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : .4, ease: [0.16, 1, 0.3, 1] }} className={`patch-card${opened ? ' patch-card--opened' : ''}`} onClick={onClick} type="button">
      <img src={guest.art} alt="" />
      {opened && <span className="patch-card__status"><Check size={18} strokeWidth={3} /> Ouverte</span>}
      <span className="patch-card__name">{guest.name}</span>
    </motion.button>
  )
}
