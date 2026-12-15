import type { Guest, Pair } from './types'

export const artwork = [
  `${import.meta.env.BASE_URL}images/star.png`,
  `${import.meta.env.BASE_URL}images/kalyna.png`,
  `${import.meta.env.BASE_URL}images/mittens.png`,
  `${import.meta.env.BASE_URL}images/birds.png`,
  `${import.meta.env.BASE_URL}images/teapot.png`,
  `${import.meta.env.BASE_URL}images/house.png`,
  `${import.meta.env.BASE_URL}images/snowflake.png`,
  `${import.meta.env.BASE_URL}images/moon.png`,
  `${import.meta.env.BASE_URL}images/ornament.png`,
]

export function makePairs(guests: Guest[]): Pair[] {
  if (guests.length < 2) return []
  const receivers = [...guests]
  for (let attempt = 0; attempt < 100; attempt += 1) {
    for (let i = receivers.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[receivers[i], receivers[j]] = [receivers[j], receivers[i]]
    }
    if (receivers.every((guest, index) => guest.id !== guests[index].id)) {
      return guests.map((giver, index) => ({ giver, receiver: receivers[index] }))
    }
  }
  return guests.map((giver, index) => ({
    giver,
    receiver: guests[(index + 1) % guests.length],
  }))
}
