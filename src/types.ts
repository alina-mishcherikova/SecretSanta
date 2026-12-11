export type Guest = { id: string; name: string; art: string }
export type Pair = { giver: Guest; receiver: Guest }

export type Screen =
  | 'home'
  | 'guests-error'
  | 'guests-ready'
  | 'draw'
  | 'draw-after-one'
  | 'organizer-code'
  | 'summary'
  | 'envelope'
  | 'holiday'
  | 'organizer-access'
  | 'restart-confirmation'
