import Background from '../components/Background'
import Dialog from '../components/Dialog'
import type { Pair } from '../types'

type Props = { pairs: Pair[]; onCancel: () => void; onConfirm: () => void }

export default function RestartConfirmationScreen({ pairs, onCancel, onConfirm }: Props) {
  return (
    <main className="screen flow-screen summary-screen">
      <Background />
      <header className="screen-intro"><h1>Récapitulatif</h1></header>
      <div className="pair-list">{pairs.map((pair) => <div className="pair-row" key={pair.giver.id}><span>{pair.giver.name}</span><b>→</b><span>{pair.receiver.name}</span></div>)}</div>
      <div className="screen-bottom"><button className="action-button" type="button">Masquer les duos</button><button className="text-action" onClick={onCancel} type="button">Nouveau tirage</button></div>
      <Dialog title="Recommencer le tirage ?" onClose={onCancel}>
        <h2>Recommencer le tirage ?</h2>
        <p>Les duos actuels seront effacés et chacun devra rouvrir une nouvelle enveloppe.</p>
        <button className="dialog-primary" onClick={onConfirm} type="button">Oui, recommencer</button>
        <button className="dialog-text-button" onClick={onCancel} type="button">Garder ce tirage</button>
      </Dialog>
    </main>
  )
}
