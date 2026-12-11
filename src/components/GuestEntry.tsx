import { Plus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type Props = { onAdd: (name: string) => boolean; maxReached: boolean }

export default function GuestEntry({ onAdd, maxReached }: Props) {
  const [name, setName] = useState('')
  const [duplicate, setDuplicate] = useState('')
  const reduceMotion = useReducedMotion()

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!name.trim()) return
    if (!onAdd(name.trim())) {
      setDuplicate(name.trim())
      return
    }
    setName('')
    setDuplicate('')
  }

  return (
    <div className="guest-entry-wrap">
      <form className="guest-entry" onSubmit={submit}>
        <label className="guest-entry__field">
          <span>Prénom</span>
          <input
            aria-label="Prénom"
            className={duplicate ? 'has-error' : ''}
            placeholder="Ajouter un prénom…"
            value={name}
            disabled={maxReached}
            onChange={(event) => { setName(event.target.value); setDuplicate('') }}
          />
        </label>
        <button className="add-button" disabled={maxReached} type="submit" aria-label="Ajouter un invité"><Plus size={19} /></button>
      </form>
      {duplicate && <motion.p initial={reduceMotion ? false : { opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduceMotion ? 0 : .28 }} className="guest-entry__hint guest-entry__hint--error">« {duplicate} » est déjà dans la liste</motion.p>}
    </div>
  )
}
