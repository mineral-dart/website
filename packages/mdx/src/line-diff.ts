export type DiffKind = 'same' | 'add' | 'remove'

export interface DiffLine {
  kind: DiffKind
  text: string
}

function splitLines(code: string): string[] {
  return code === '' ? [] : code.split('\n')
}

/** Line diff based on the longest common subsequence; removed lines come before their replacement. */
export function diffLines(before: string, after: string): DiffLine[] {
  const a = splitLines(before)
  const b = splitLines(after)
  const lcs = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))

  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1])
    }
  }

  const lines: DiffLine[] = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      lines.push({ kind: 'same', text: a[i] })
      i++
      j++
    } else if (j === b.length || (i < a.length && lcs[i + 1][j] >= lcs[i][j + 1])) {
      lines.push({ kind: 'remove', text: a[i] })
      i++
    } else {
      lines.push({ kind: 'add', text: b[j] })
      j++
    }
  }
  return lines
}

/** Merges both sides into one listing and returns the 1-based line numbers of the changed lines. */
export function mergeDiff(before: string, after: string): { code: string; marks: Map<number, 'add' | 'remove'> } {
  const lines = diffLines(before, after)
  const marks = new Map<number, 'add' | 'remove'>()
  lines.forEach((line, index) => {
    if (line.kind !== 'same') marks.set(index + 1, line.kind)
  })
  return { code: lines.map((line) => line.text).join('\n'), marks }
}
