import Background from '../components/Background'
import GuestEntry from '../components/GuestEntry'
import GuestEmptyState from '../components/GuestEmptyState'
import GuestRow from '../components/GuestRow'
import ScreenHeader from '../components/ScreenHeader'
import type { Guest } from '../types'

type Props = { guests: Guest[]; onAdd: (name: string) => boolean; onRemove: (id: string) => void; onBack: () => void }

export default function GuestErrorScreen({ guests, onAdd, onRemove, onBack }: Props) {
  return (
    <main className="screen flow-screen guests-screen">
      <Background />
      <ScreenHeader label="Étape 1/3" onBack={onBack} />
      <header className="screen-intro"><h1>Les invités</h1><p>Qui participe au Secret Santa ?</p></header>
      <GuestEntry onAdd={onAdd} maxReached={guests.length >= 9} />
      {guests.length === 0 ? <GuestEmptyState /> : (
        <div className="guest-list">
          {guests.map((guest, index) => <GuestRow key={guest.id} guest={guest} index={index} onRemove={onRemove} />)}
        </div>
      )}
      <div className="screen-bottom">
        <p className="bottom-note">{guests.length} invités · encore {Math.max(0, 3 - guests.length)} pour lancer</p>
        <button className="action-button" type="button" disabled> Lancer le tirage </button>
      </div>
    </main>
  )
}
