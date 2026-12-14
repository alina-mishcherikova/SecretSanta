import { Delete } from 'lucide-react'
import { useState } from 'react'
import Background from '../components/Background'
import Dialog from '../components/Dialog'
import PatchCard from '../components/PatchCard'
import useKeypadKeys from '../hooks/useKeypadKeys'
import type { Guest } from '../types'

type Props = { guests: Guest[]; openedIds: string[]; onCancel: () => void; onUnlock: (code: string) => boolean }

export default function OrganizerAccessScreen({ guests, openedIds, onCancel, onUnlock }: Props) {
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)
  function press(key: string) {
    setCode((current) => key === 'delete' ? current.slice(0, -1) : current.length < 4 ? current + key : current)
    setError(false)
  }
  function unlock() {
    if (code.length === 4 && !onUnlock(code)) setError(true)
  }
  useKeypadKeys({ onKey: press, onSubmit: unlock, onEscape: onCancel })
  return (
    <main className="screen flow-screen draw-screen">
      <Background />
      <div className="draw-topline"><div className="screen-header"><span>‹</span><span>Étape 3/3</span></div><span className="organizer-link">Organisateur</span></div>
      <header className="screen-intro"><h1>À qui le tour ?</h1><p>Passe le téléphone : chacun n’ouvre que son enveloppe</p></header>
      <div className="patch-list">{guests.map((guest) => <PatchCard key={guest.id} guest={guest} opened={openedIds.includes(guest.id)} onClick={() => {}} />)}</div>
      <Dialog title="Espace organisateur" onClose={onCancel}>
        <h2>Espace organisateur</h2>
        <p>Entre ton code pour voir tous les duos. Vérifie que personne ne regarde par-dessus ton épaule.</p>
        <div className="mini-code-boxes">{[0,1,2,3].map((i) => <span key={i}>{code[i] ? '•' : ''}</span>)}</div>
        {error && <p className="dialog-error">Code incorrect, réessaie.</p>}
        <div className="mini-keypad">{['1','2','3','4','5','6','7','8','9','0','delete'].map((key) => <button key={key} type="button" onClick={() => press(key)}>{key === 'delete' ? <Delete size={18} /> : key}</button>)}</div>
        <button className="dialog-primary" disabled={code.length !== 4} onClick={unlock} type="button">Déverrouiller</button>
        <button className="dialog-text-button" onClick={onCancel} type="button">Annuler</button>
      </Dialog>
    </main>
  )
}
