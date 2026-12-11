import { Check, Eye } from 'lucide-react'
import Background from '../components/Background'
import PatchCard from '../components/PatchCard'
import ScreenHeader from '../components/ScreenHeader'
import type { Guest } from '../types'

type Props = { guests: Guest[]; openedIds: string[]; step: number; onPick: (guest: Guest) => void; onOrganizer: () => void; onBack: () => void }

export default function DrawScreen({ guests, openedIds, step, onPick, onOrganizer, onBack }: Props) {
  return (
    <main className="screen flow-screen draw-screen">
      <Background />
      <div className="draw-topline"><ScreenHeader label="Étape 3/3" onBack={onBack} /><button className="organizer-link" onClick={onOrganizer} type="button"><Eye size={17} /> Organisateur</button></div>
      <header className="screen-intro"><h1>À qui le tour ?</h1><p>Passe le téléphone : chacun n’ouvre que son enveloppe</p></header>
      <div className="patch-list">
        {guests.map((guest) => <PatchCard key={guest.id} guest={guest} opened={openedIds.includes(guest.id)} onClick={() => onPick(guest)} />)}
      </div>
      <div className="screen-bottom progress-block">
        <div className="progress-dots">{guests.map((guest) => <span className={openedIds.includes(guest.id) ? 'is-open' : ''} key={guest.id}>{openedIds.includes(guest.id) && <Check size={14} strokeWidth={3} />}</span>)}</div>
        <p>{step} / {guests.length} enveloppes ouvertes</p>
      </div>
    </main>
  )
}
