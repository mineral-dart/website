// Copy of packages/ui/src/lib/gem.ts (the pixel gem of the logo). Importing
// @explainer/ui from here makes Node load its TS sources during SSR. Keep both in sync.
export const GEM: string[] = [
  '...hh....',
  '..haab...',
  '.haabbc..',
  '.habbbcc.',
  'haabbbccd',
  'habbbcccd',
  'aabbbccdd',
  'abbbcccdd',
  'abbccccdd',
  '.bbcccdd.',
  '.bcccdd..',
  '..ccdd...',
  '...cd....',
]

export const GEM_PALETTE: Record<string, string> = {
  h: '#E8FCFF',
  a: '#8BE6F7',
  b: '#38B4D4',
  c: '#0A82B4',
  d: '#05598C',
}
