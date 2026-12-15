export type SimLang = 'en' | 'fr'

export const COMMAND_NAMES = {
  en: { name: 'greet', description: 'Greet a member' },
  fr: { name: 'saluer', description: 'Saluer un membre' },
} as const

export const SIM_LABELS = {
  en: { used: 'used', commands: 'Commands' },
  fr: { used: 'a utilisé', commands: 'Commandes' },
} as const

export interface SimOption {
  name: string
  value?: string
}

export interface SimInput {
  text: string
  command?: string
  options?: SimOption[]
}

export interface SimPopup {
  head: string
  items: [string, string][]
  selected: number
}

export interface Frame {
  input: SimInput
  popup: SimPopup | null
  used: boolean
  reply: boolean
  recv: { member: boolean; tone: boolean; loc: boolean }
  hold: number
}

const MEMBERS: [string, string][] = [
  ['@John Doe', 'John Doe'],
  ['@ada_l', 'ada_l'],
  ['@linus', 'linus'],
]

const TONES: [string, string][] = [
  ['Hello', 'Hello'],
  ['Hey', 'Hey'],
]

export function simFrames(lang: SimLang): Frame[] {
  const { name, description } = COMMAND_NAMES[lang]
  const { commands } = SIM_LABELS[lang]
  const command = `/${name}`
  const none = { member: false, tone: false, loc: false }
  const base = { popup: null, used: false, reply: false, recv: none }
  const member = { name: 'member:', value: '@John Doe' }
  const memberPending = { name: 'member:' }
  const tonePending = { name: 'tone:' }
  const tone = { name: 'tone:', value: 'Hello' }

  return [
    { ...base, input: { text: '' }, hold: 900 },
    {
      ...base,
      input: { text: '/' },
      popup: { head: commands, items: [[command, description], ['/ping', 'Reply with pong'], ['/say', 'Repeat a message']], selected: 0 },
      hold: 700,
    },
    {
      ...base,
      input: { text: `/${name.slice(0, 2)}` },
      popup: { head: commands, items: [[command, description]], selected: 0 },
      hold: 650,
    },
    {
      ...base,
      input: { text: command, command, options: [memberPending] },
      popup: { head: 'member', items: MEMBERS, selected: -1 },
      hold: 500,
    },
    {
      ...base,
      input: { text: command, command, options: [memberPending] },
      popup: { head: 'member', items: MEMBERS, selected: 0 },
      hold: 500,
    },
    {
      ...base,
      input: { text: command, command, options: [member, tonePending] },
      popup: { head: 'tone', items: TONES, selected: -1 },
      recv: { ...none, member: true },
      hold: 500,
    },
    {
      ...base,
      input: { text: command, command, options: [member, tonePending] },
      popup: { head: 'tone', items: TONES, selected: 0 },
      recv: { ...none, member: true },
      hold: 500,
    },
    {
      ...base,
      input: { text: command, command, options: [member, tone] },
      recv: { ...none, member: true, tone: true },
      hold: 800,
    },
    {
      ...base,
      input: { text: '' },
      used: true,
      recv: { member: true, tone: true, loc: true },
      hold: 450,
    },
    {
      ...base,
      input: { text: '' },
      used: true,
      reply: true,
      recv: { member: true, tone: true, loc: true },
      hold: 3200,
    },
  ]
}
