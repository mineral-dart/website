export const PICKER_COMMANDS = ['say', 'suggest', 'soundboard'] as const

export interface PickerFrame {
  query: string
  visible: string[]
  selected: string | null
  reply: boolean
  delay: number
}

export type EventTone = 'ok' | 'accent' | 'warn' | 'bad'

export interface EventEntry {
  tone: EventTone
  tag: string
  name: string
}

export const EVENT_POOL: EventEntry[] = [
  { tone: 'ok', tag: 'ADD', name: 'OnMemberJoin' },
  { tone: 'accent', tag: 'MSG', name: 'OnMessage' },
  { tone: 'warn', tag: 'VOICE', name: 'OnVoiceJoin' },
  { tone: 'accent', tag: 'CLICK', name: 'FeedbackButton' },
  { tone: 'accent', tag: 'REACT', name: 'OnReactionAdd' },
  { tone: 'bad', tag: 'LEAVE', name: 'OnMemberLeave' },
  { tone: 'accent', tag: 'MSG', name: 'OnMessage' },
  { tone: 'ok', tag: 'CMD', name: 'SayCommand' },
]

const MESSAGE = 'Ship it on Friday.'
const MESSAGE_PREFIX = '/say message: '

function matching(query: string): string[] {
  const text = query.slice(1)
  const space = text.indexOf(' ')
  if (space < 0) return PICKER_COMMANDS.filter((name) => name.startsWith(text))
  return PICKER_COMMANDS.filter((name) => name === text.slice(0, space))
}

function typed(text: string, selected: string | null, speed: number, lastExtra: number): PickerFrame[] {
  return Array.from({ length: text.length }, (_, index) => {
    const query = text.slice(0, index + 1)
    const delay = index === text.length - 1 ? speed + lastExtra : speed
    return { query, visible: matching(query), selected, reply: false, delay }
  })
}

function cycle(query: string, names: string[]): PickerFrame[] {
  const delays = [500, 450, 450, 380, 500]
  return names.map((selected, index) => ({
    query,
    visible: matching(query),
    selected,
    reply: false,
    delay: delays[index],
  }))
}

export function pickerFrames(): PickerFrame[] {
  const message = Array.from({ length: MESSAGE.length }, (_, index) => {
    const isLast = index === MESSAGE.length - 1
    return {
      query: MESSAGE_PREFIX + MESSAGE.slice(0, index + 1),
      visible: ['say'],
      selected: 'say',
      reply: false,
      delay: isLast ? 705 : 55,
    }
  })

  return [
    { query: '', visible: [...PICKER_COMMANDS], selected: null, reply: false, delay: 700 },
    ...typed('/s', null, 160, 0),
    ...cycle('/s', ['say', 'suggest', 'soundboard', 'suggest', 'say']),
    ...typed('/sa', 'say', 160, 450),
    { query: MESSAGE_PREFIX, visible: ['say'], selected: 'say', reply: false, delay: 400 },
    ...message,
    { query: '', visible: [], selected: null, reply: true, delay: 2800 },
  ]
}
