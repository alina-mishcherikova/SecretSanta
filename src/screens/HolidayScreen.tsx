import { ArrowRight, House } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import Background from '../components/Background'

type Props = { onSummary: () => void; onHome: () => void }

export default function HolidayScreen({ onSummary, onHome }: Props) {
  const reduceMotion = useReducedMotion()

  return (
    <main className="screen holiday-screen">
      <Background home />
      <div className="holiday-artwork" aria-hidden="true">
        {['star.png', 'kalyna.png', 'ornament.png'].map((image, index) => <motion.img key={image} initial={reduceMotion ? false : { opacity: 0, scale: .88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : .5, delay: reduceMotion ? 0 : index * .09 }} src={`${import.meta.env.BASE_URL}images/${image}`} alt="" />)}
      </div>
      <img className="holiday-stitch" src={`${import.meta.env.BASE_URL}images/stitch.svg`} alt="" />
      <div className="holiday-copy">
        <p>Le tirage est terminé</p>
        <h1>Joyeuses<br />fêtes !</h1>
        <span>Tous les cadeaux ont trouvé leur destinataire. Que la magie reste secrète jusqu’au grand jour !</span>
      </div>
      <div className="screen-bottom holiday-actions">
        <button className="action-button" onClick={onSummary} type="button">Espace organisateur <ArrowRight size={20} /></button>
        <button className="text-action holiday-home" onClick={onHome} type="button"><House size={18} /> Retour à l’accueil</button>
      </div>
    </main>
  )
}
