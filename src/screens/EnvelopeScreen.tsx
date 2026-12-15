import { X } from 'lucide-react'
import { motion, useAnimate, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import ActionButton from '../components/ActionButton'
import Background from '../components/Background'
import type { Guest, Pair } from '../types'

type Props = { giver: Guest; pair: Pair; onClose: () => void; onDone: () => void }
type Phase = 'closed' | 'opening' | 'revealed'

const expoOut = [0.16, 1, 0.3, 1] as const
const easeIn = [0.5, 0, 0.75, 0] as const
const settle = [0.22, 1, 0.36, 1] as const

/** Mono glyphs are ~0.6em wide: shrink long names so they always fit on one line. */
function nameSize(name: string) {
  return `min(46px, ${Math.round(84 / Math.max(name.length, 5) / 0.62 * 10) / 10}cqw)`
}

export default function EnvelopeScreen({ giver, pair, onClose, onDone }: Props) {
  const [scope, animate] = useAnimate()
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('closed')
  const flapAngle = useMotionValue(0)
  // Past edge-on, the open flap must sit behind the letter rising out of the pocket.
  const flapLayer = useTransform(flapAngle, (angle) => angle > 90 ? 1 : 5)
  const letterRef = useRef<HTMLDivElement>(null)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    return () => { alive.current = false }
  }, [])

  async function open() {
    if (phase !== 'closed') return
    setPhase('opening')
    const letter = letterRef.current
    const screen = scope.current as HTMLElement | null
    if (!letter || !screen) return

    if (reduceMotion) {
      // No travel: the envelope fades out while the open letter fades in where it lands, in one crossfade.
      letter.style.opacity = '0'
      letter.style.zIndex = '4'
      animate(letter, { y: finalOffset(letter, screen, 0, 1) }, { duration: 0 })
      animate('.letter-name', { '--reveal': 1 }, { duration: 0 })
      await animate([
        ['.screen-intro', { opacity: 0 }, { duration: .3, at: 0 }],
        ['.envelope-part', { opacity: 0 }, { duration: .3, ease: 'easeIn', at: 0 }],
        [letter, { opacity: 1 }, { duration: .3, ease: 'easeOut', at: 0 }],
        ['.letter-art', { opacity: 1 }, { duration: .3, ease: 'easeOut', at: 0 }],
        ['.envelope-after', { opacity: 1 }, { duration: .3, ease: 'easeOut', at: 0 }],
      ])
      if (alive.current) setPhase('revealed')
      return
    }

    // Hand the hover/press lift over to the animated hinge, so the flap keeps moving instead of
    // easing back to flat while the opening starts.
    const tilt = screen.querySelector<HTMLElement>('.envelope-flap-tilt')
    if (tilt) {
      const m = new DOMMatrix(getComputedStyle(tilt).transform)
      tilt.style.transition = 'none'
      tilt.style.transform = 'none'
      flapAngle.set(Math.atan2(m.m23, m.m22) * 180 / Math.PI)
    }

    const rise = letter.offsetTop + letter.offsetHeight * .92
    const drop = (letter.offsetParent as HTMLElement | null)?.offsetHeight ?? 200
    const scale = 1.1
    // The letter is pulled straight to where it will be read; the envelope slides away under it,
    // so relative to the pocket the letter still travels `rise`.
    const landing = finalOffset(letter, screen, 0, scale)
    const under = landing + rise
    const timers = [
      // Once clear of the pocket, the letter has to pass in front of it.
      window.setTimeout(() => { letter.style.zIndex = '4' }, 1120),
      window.setTimeout(() => { if (alive.current) setPhase('revealed') }, 1950),
    ]

    await animate([
      // 1. The flap starts lifting at once; the intro steps aside and the envelope dips under the finger.
      [flapAngle, 180, { duration: .8, ease: [0.33, 0, 0.2, 1], at: .02 }],
      ['.screen-intro', { opacity: 0, y: -10 }, { duration: .3, ease: 'easeOut', at: 0 }],
      ['.envelope-part', { y: [0, 4, 0] }, { duration: .4, times: [0, .3, 1], ease: ['easeOut', expoOut], at: 0 }],
      // 2. The letter is drawn out of the pocket while the envelope is lowered.
      [letter, { y: landing }, { duration: .7, ease: settle, at: .42 }],
      ['.envelope-part', { y: under }, { duration: .7, ease: settle, at: .42 }],
      // 3. The envelope falls away; the letter comes forward in place.
      ['.envelope-part', { y: under + drop * 1.3, opacity: 0, filter: 'blur(4px)' }, { duration: .36, ease: easeIn, at: 1.12 }],
      [letter, { scale }, { duration: .5, ease: expoOut, at: 1.15 }],
      // 4. The name is stitched in, the recipient's patch blooms above it.
      ['.letter-name', { '--reveal': [0, 1], filter: ['blur(5px)', 'blur(0px)'] }, { duration: .7, ease: [0.65, 0, 0.35, 1], at: 1.3 }],
      ['.letter-art', { opacity: [0, 1], scale: [.82, 1], rotate: [-6, 0], filter: ['blur(10px)', 'blur(0px)'] }, { duration: .7, ease: expoOut, at: 1.75 }],
      ['.envelope-after', { opacity: [0, 1], y: [12, 0] }, { duration: .45, ease: expoOut, at: 1.95 }],
    ])
    timers.forEach(window.clearTimeout)
    letter.style.zIndex = '4'
    if (alive.current) setPhase('revealed')
  }

  const revealed = phase === 'revealed'

  return (
    <main ref={scope} className="screen envelope-screen" data-phase={phase}>
      <Background />
      <button className="screen-header envelope-close" onClick={revealed ? onDone : onClose} type="button" disabled={phase === 'opening'}>
        <X size={20} aria-hidden="true" /><span>Fermer</span>
      </button>
      <header className="screen-intro">
        <h1>Enveloppe pour {giver.name}</h1>
        <p>Touche l’enveloppe pour l’ouvrir</p>
      </header>

      <motion.div
        className="envelope-stage"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 48, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: reduceMotion ? .2 : .7, ease: expoOut, delay: reduceMotion ? 0 : .08 }}
      >
        <button className="envelope-hit" onClick={open} type="button" disabled={phase !== 'closed'} aria-label={`Ouvrir l’enveloppe de ${giver.name}`} />
        <img className="envelope-part envelope-back" src={`${import.meta.env.BASE_URL}images/envelope/back.webp`} alt="" />
        <motion.span className="envelope-part envelope-flap-hinge" style={{ rotateX: flapAngle, zIndex: flapLayer }}>
          <span className="envelope-flap-tilt">
            <img className="envelope-flap envelope-flap--closed" src={`${import.meta.env.BASE_URL}images/envelope/flap-closed.webp`} alt="" />
            <img className="envelope-flap envelope-flap--open" src={`${import.meta.env.BASE_URL}images/envelope/flap-open.webp`} alt="" />
          </span>
        </motion.span>
        <div className="letter" ref={letterRef} aria-hidden="true">
          <img className="letter-art" src={pair.receiver.art} alt="" />
          <div className="letter-paper">
            <img className="stitch-line" src={`${import.meta.env.BASE_URL}images/stitch.svg`} alt="" />
            <p>Tu offres un cadeau à</p>
            <strong className="letter-name" style={{ fontSize: nameSize(pair.receiver.name) } as CSSProperties}>{pair.receiver.name}</strong>
            <img className="stitch-line" src={`${import.meta.env.BASE_URL}images/stitch.svg`} alt="" />
          </div>
        </div>
        <img className="envelope-part envelope-front" src={`${import.meta.env.BASE_URL}images/envelope/front.webp`} alt="" />
      </motion.div>

      <footer className="screen-bottom envelope-footer">
        <p className="bottom-note envelope-hint">Personne ne regarde ? Alors vas-y.</p>
        <div className="envelope-after" inert={!revealed}>
          <ActionButton onClick={onDone}>C’est noté</ActionButton>
          <p>Chut… garde-le secret, puis passe le téléphone.</p>
        </div>
      </footer>
      <p className="sr-only" aria-live="polite">{revealed ? `${giver.name} offre un cadeau à ${pair.receiver.name}` : ''}</p>
    </main>
  )
}

/** Vertical offset that parks the letter's centre a little above the middle of the screen. */
function finalOffset(letter: HTMLElement, screen: HTMLElement, currentY: number, scale: number) {
  const box = letter.getBoundingClientRect()
  const screenBox = screen.getBoundingClientRect()
  const art = letter.querySelector<HTMLElement>('.letter-art')
  const artLift = art ? art.offsetHeight * .4 * scale : 0
  const target = screenBox.top + screenBox.height * .45 + artLift
  const baseCenter = box.top - currentY + box.height / 2
  return target - baseCenter
}
