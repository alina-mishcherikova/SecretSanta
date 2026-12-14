import { Delete, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import ActionButton from '../components/ActionButton'
import Background from '../components/Background'
import ScreenHeader from '../components/ScreenHeader'
import useKeypadKeys from '../hooks/useKeypadKeys'

type Props = { onBack: () => void; onContinue: (code: string) => void }

export default function OrganizerCodeScreen({ onBack, onContinue }: Props) {
  const [code, setCode] = useState('')
  const [visible, setVisible] = useState(false)
  function press(key: string) {
    setCode((current) => key === 'delete' ? current.slice(0, -1) : current.length < 4 ? current + key : current)
  }
  useKeypadKeys({ onKey: press, onSubmit: () => { if (code.length === 4) onContinue(code) } })
  return (
    <main className="screen flow-screen code-screen">
      <Background />
      <ScreenHeader label="Étape 2/3" onBack={onBack} />
      <header className="screen-intro"><h1>Ton code secret</h1><p>Tu organises le tirage : choisis 4 chiffres. Lui seul ouvrira le récapitulatif complet.</p></header>
      <div className="code-boxes">{[0, 1, 2, 3].map((index) => <span className={index === code.length ? 'is-current' : ''} key={index}>{code[index] ? (visible ? code[index] : '•') : ''}</span>)}</div>
      <button className="show-code" onClick={() => setVisible((value) => !value)} type="button">{visible ? <EyeOff size={19} /> : <Eye size={19} />} {visible ? 'Masquer le code' : 'Afficher le code'}</button>
      <p className="code-caption">Ne le montre à personne : tu en auras besoin à la fin.</p>
      <div className="numeric-keypad">{['1','2','3','4','5','6','7','8','9','0','delete'].map((key) => <button key={key} className={key === '0' ? 'key-zero' : key === 'delete' ? 'key-delete' : ''} onClick={() => press(key)} type="button">{key === 'delete' ? <Delete size={22} /> : key}</button>)}</div>
      <div className="screen-bottom"><ActionButton disabled={code.length !== 4} onClick={() => onContinue(code)}>Valider et lancer le tirage</ActionButton></div>
    </main>
  )
}
