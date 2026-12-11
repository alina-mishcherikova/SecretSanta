import { ArrowRight, House } from 'lucide-react'
import { useState } from 'react'
import Background from '../components/Background'
import ScreenHeader from '../components/ScreenHeader'
import type { Pair } from '../types'

type Props = { pairs: Pair[]; onNewDraw: () => void; onBack: () => void; onHome: () => void }

export default function SummaryScreen({ pairs, onNewDraw, onBack, onHome }: Props) {
  const [visible, setVisible] = useState(true)
  return (
    <main className="screen flow-screen summary-screen">
      <Background />
      <div className="summary-header">
        <ScreenHeader label="Espace organisateur" onBack={onBack} centered />
        <button className="summary-home" onClick={onHome} type="button"><House size={17} /> Accueil</button>
      </div>
      <header className="screen-intro"><h1>Récapitulatif</h1></header>
      <div className={`pair-list${visible ? '' : ' pair-list--hidden'}`}>
        {pairs.map((pair) => <div className="pair-row" key={pair.giver.id}>
          <div className="pair-person"><img src={pair.giver.art} alt="" /><span>{pair.giver.name}</span></div>
          <ArrowRight className="pair-arrow" size={20} />
          <div className="pair-person pair-person--receiver"><img src={pair.receiver.art} alt="" /><span>{visible ? pair.receiver.name : '••••••'}</span></div>
        </div>)}
      </div>
      <div className="screen-bottom summary-actions">
        <button className="action-button" onClick={() => setVisible((value) => !value)} type="button">{visible ? 'Masquer les duos' : 'Afficher les duos'}</button>
        <button className="text-action" onClick={onNewDraw} type="button">Nouveau tirage</button>
      </div>
    </main>
  )
}
