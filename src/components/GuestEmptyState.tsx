import { Snowflake } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

export default function GuestEmptyState() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div className="guest-empty-state" initial={reduceMotion ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : .38 }}>
      <Snowflake size={62} strokeWidth={1.2} aria-hidden="true" />
      <p>Aucun invité pour le moment</p>
      <span>Ajoute le premier prénom pour commencer.</span>
    </motion.div>
  )
}
