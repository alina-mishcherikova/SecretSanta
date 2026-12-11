import DrawScreen from './DrawScreen'
import type { Guest } from '../types'

type Props = { guests: Guest[]; openedIds: string[]; onPick: (guest: Guest) => void; onOrganizer: () => void; onBack: () => void }

export default function DrawAfterOneScreen(props: Props) {
  return <DrawScreen {...props} step={props.openedIds.length} />
}
