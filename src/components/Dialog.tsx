import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type Props = { title: string; children: ReactNode; onClose?: () => void }

export default function Dialog({ title, children, onClose }: Props) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="dialog-backdrop" onClick={onClose} role="presentation">
      <motion.section initial={reduceMotion ? false : { opacity: 0, y: 10, scale: .975 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reduceMotion ? 0 : .32 }} className="dialog" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        {children}
      </motion.section>
    </div>
  )
}
