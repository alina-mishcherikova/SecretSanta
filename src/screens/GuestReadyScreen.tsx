import Background from '../components/Background'
import GuestEntry from '../components/GuestEntry'
import GuestEmptyState from '../components/GuestEmptyState'
import GuestRow from '../components/GuestRow'
import ScreenHeader from '../components/ScreenHeader'
import type { Guest } from '../types'

type Props = { guests: Guest[]; onAdd: (name: string) => boolean; onRemove: (id: string) => void; onBack: () => void; onContinue: () => void }

export default function GuestReadyScreen({ guests, onAdd, onRemove, onBack, onContinue }: Props) {
  return (
    <main className="screen flow-screen guests-screen">
      <Background />
      <ScreenHeader label="Étape 1/3" onBack={onBack} />
      <header className="screen-intro"><h1>Les invités</h1><p>Qui participe au Secret Santa ?</p></header>
      <GuestEntry onAdd={onAdd} maxReached={guests.length >= 9} />
      {guests.length === 0 ? <GuestEmptyState /> : (
        <div className="guest-list guest-list--ready">
          {guests.map((guest, index) => <GuestRow key={guest.id} guest={guest} index={index} onRemove={onRemove} />)}
        </div>
      )}
      <div className="screen-bottom">
        <p className="bottom-note">{guests.length} invités · tout le monde est là</p>
        <button className="action-button" onClick={onContinue} type="button">Lancer le tirage</button>
      </div>
    </main>
  )
}
