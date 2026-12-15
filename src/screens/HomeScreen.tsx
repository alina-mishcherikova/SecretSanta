import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import Background from '../components/Background'

const tiles = [
  'snowflake.png', 'mittens.png', 'moon.png', 'birds.png', 'kalyna.png', 'teapot.png', 'house.png', 'ornament.png', 'star.png',
]

type Props = { onStart: () => void }

export default function HomeScreen({ onStart }: Props) {
  const reduceMotion = useReducedMotion()

  return (
    <main className="screen home-screen">
      <Background home />
      <div className="home-screen__content">
        <div className="folk-collage" aria-label="Illustrations de Noël">
          {tiles.map((tile, index) => <motion.img key={tile} src={`${import.meta.env.BASE_URL}images/${tile}`} alt="" initial={reduceMotion ? false : { opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : .42, delay: reduceMotion ? 0 : index * .035, ease: 'easeOut' }} />)}
        </div>
        <img className="stitch-line" src={`${import.meta.env.BASE_URL}images/stitch.svg`} alt="" />
        <h1 className="home-title">Secret<br />Santa</h1>
        <p className="home-copy">Tirez au sort le nom d’une personne à qui vous offrirez un cadeau. Gardez son identité secrète jusqu’au jour J, où chacun découvrira son Secret Santa !</p>
      </div>
      <div className="screen-bottom home-screen__bottom">
        <button className="action-button" onClick={onStart} type="button">Organiser le tirage <ArrowRight size={20} /></button>
        <p>Pass &amp; Play · un seul téléphone pour tout le groupe</p>
      </div>
    </main>
  )
}
