import { X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { Guest } from '../types'

type Props = { guest: Guest; index: number; onRemove?: (id: string) => void; readOnly?: boolean }

export default function GuestRow({ guest, index, onRemove, readOnly }: Props) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div className="guest-row" initial={reduceMotion ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduceMotion ? 0 : .3, delay: reduceMotion ? 0 : Math.min(index, 5) * .035 }}>
      {readOnly && <img className="guest-row__art" src={guest.art} alt="" />}
      <span className="guest-row__number">{String(index + 1).padStart(2, '0')}</span>
      <span className="guest-row__name">{guest.name}</span>
      {!readOnly && onRemove && (
        <button className="icon-button guest-row__remove" onClick={() => onRemove(guest.id)} type="button" aria-label={`Supprimer ${guest.name}`}>
          <X size={22} />
        </button>
      )}
    </motion.div>
  )
}
