import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { makePairs, artwork } from './data'
import type { Guest, Pair, Screen } from './types'
import HomeScreen from './screens/HomeScreen'
import GuestErrorScreen from './screens/GuestErrorScreen'
import GuestReadyScreen from './screens/GuestReadyScreen'
import DrawScreen from './screens/DrawScreen'
import DrawAfterOneScreen from './screens/DrawAfterOneScreen'
import OrganizerCodeScreen from './screens/OrganizerCodeScreen'
import SummaryScreen from './screens/SummaryScreen'
import EnvelopeScreen from './screens/EnvelopeScreen'
import OrganizerAccessScreen from './screens/OrganizerAccessScreen'
import RestartConfirmationScreen from './screens/RestartConfirmationScreen'
import HolidayScreen from './screens/HolidayScreen'
import './styles/index.scss'

/** Dev only: `?demo` (or `?demo=Ana,Bo,Cy`) opens the draw with sample guests, to preview the envelope flow quickly. */
const demoParam = import.meta.env.DEV ? new URLSearchParams(location.search).get('demo') : null
const demoGuests: Guest[] = demoParam === null ? [] : (demoParam || 'Olena,Marc,Sofia,Taras').split(',').slice(0, artwork.length)
  .map((name, index) => ({ id: `demo-${index}`, name, art: artwork[index] }))

function App() {
  const [screen, setScreen] = useState<Screen>(demoGuests.length ? 'draw' : 'home')
  const [guests, setGuests] = useState<Guest[]>(demoGuests)
  const [pairs, setPairs] = useState<Pair[]>(() => makePairs(demoGuests))
  const [openedIds, setOpenedIds] = useState<string[]>([])
  const [activeGiverId, setActiveGiverId] = useState('')
  const [organizerCode, setOrganizerCode] = useState('')
  const reduceMotion = useReducedMotion()

  function addGuest(name: string) {
    if (guests.length >= artwork.length) return false
    if (guests.some((guest) => guest.name.toLocaleLowerCase() === name.toLocaleLowerCase())) return false
    const art = artwork.find((image) => !guests.some((guest) => guest.art === image))
    if (!art) return false
    setGuests((current) => [...current, {
      id: `${Date.now()}-${current.length}`,
      name,
      art,
    }])
    return true
  }

  function removeGuest(id: string) {
    const remaining = guests.filter((guest) => guest.id !== id)
    setGuests(remaining)
    if (remaining.length < 3) setScreen('guests-error')
  }

  function startDraw(code: string) {
    setOrganizerCode(code)
    setPairs(makePairs(guests))
    setOpenedIds([])
    setScreen('draw')
  }

  function chooseGuest(guest: Guest) {
    if (openedIds.includes(guest.id)) return
    setActiveGiverId(guest.id)
    setScreen('envelope')
  }

  function finishEnvelope() {
    setOpenedIds((current) => current.includes(activeGiverId) ? current : [...current, activeGiverId])
    setScreen(openedIds.length + (openedIds.includes(activeGiverId) ? 0 : 1) >= guests.length ? 'holiday' : 'draw-after-one')
  }

  function restartDraw() {
    setPairs(makePairs(guests))
    setOpenedIds([])
    setScreen('draw')
  }

  function finishSession() {
    setGuests([])
    setPairs([])
    setOpenedIds([])
    setOrganizerCode('')
    setScreen('home')
  }

  const activeGiver = guests.find((guest) => guest.id === activeGiverId) ?? guests[0]
  const activePair = pairs.find((pair) => pair.giver.id === activeGiver?.id) ?? pairs[0]

  let content
  if (screen === 'home') content = <HomeScreen onStart={() => setScreen('guests-error')} />

  else if (screen === 'guests-error') {
    content = guests.length >= 3
      ? <GuestReadyScreen guests={guests} onAdd={addGuest} onRemove={removeGuest} onBack={() => setScreen('home')} onContinue={() => setScreen('organizer-code')} />
      : <GuestErrorScreen guests={guests} onAdd={addGuest} onRemove={removeGuest} onBack={() => setScreen('home')} />
  }

  else if (screen === 'guests-ready') content = <GuestReadyScreen guests={guests} onAdd={addGuest} onRemove={removeGuest} onBack={() => setScreen('home')} onContinue={() => setScreen('organizer-code')} />

  else if (screen === 'organizer-code') content = <OrganizerCodeScreen onBack={() => setScreen(guests.length >= 3 ? 'guests-ready' : 'guests-error')} onContinue={startDraw} />

  if (screen === 'draw' || screen === 'draw-after-one') {
    const props = {
      guests,
      openedIds,
      onPick: chooseGuest,
      onOrganizer: () => setScreen('organizer-access'),
      onBack: () => setScreen('organizer-code'),
    }
    content = screen === 'draw-after-one'
      ? <DrawAfterOneScreen {...props} />
      : <DrawScreen {...props} step={openedIds.length} />
  }

  else if (screen === 'envelope' && activeGiver && activePair) {
    content = <EnvelopeScreen giver={activeGiver} pair={activePair} onClose={() => setScreen(openedIds.length ? 'draw-after-one' : 'draw')} onDone={finishEnvelope} />
  }

  else if (screen === 'organizer-access') {
    content = <OrganizerAccessScreen guests={guests} openedIds={openedIds} onCancel={() => setScreen(openedIds.length ? 'draw-after-one' : 'draw')} onUnlock={(code) => {
      if (code !== organizerCode) return false
      setScreen('summary')
      return true
    }} />
  }

  else if (screen === 'summary') content = <SummaryScreen pairs={pairs} onNewDraw={() => setScreen('restart-confirmation')} onBack={() => setScreen('draw-after-one')} onHome={finishSession} />

  else if (screen === 'restart-confirmation') content = <RestartConfirmationScreen pairs={pairs} onCancel={() => setScreen('summary')} onConfirm={restartDraw} />

  else if (screen === 'holiday') content = <HolidayScreen onSummary={() => setScreen('organizer-access')} onHome={finishSession} />

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={screen}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: reduceMotion ? .15 : .34, ease: [0.16, 1, 0.3, 1] } }}
        exit={{ opacity: 0, transition: { duration: reduceMotion ? .1 : .14, ease: 'easeIn' } }}
        style={{ width: '100%', minHeight: '100dvh' }}
      >        {content ?? <HomeScreen onStart={() => setScreen('guests-error')} />}
      </motion.div>
    </AnimatePresence>
  )
}

export default App
