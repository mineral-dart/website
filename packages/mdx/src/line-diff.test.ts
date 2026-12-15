import { describe, expect, it } from 'vitest'
import { diffLines, mergeDiff } from './line-diff'

describe('diffLines', () => {
  it('marks every line as unchanged when both sides are equal', () => {
    expect(diffLines('a\nb', 'a\nb')).toEqual([
      { kind: 'same', text: 'a' },
      { kind: 'same', text: 'b' },
    ])
  })

  it('marks an inserted line as added', () => {
    expect(diffLines('a\n\nc', 'a\n\nb\nc')).toEqual([
      { kind: 'same', text: 'a' },
      { kind: 'same', text: '' },
      { kind: 'add', text: 'b' },
      { kind: 'same', text: 'c' },
    ])
  })

  it('marks a deleted line as removed', () => {
    expect(diffLines('a\nb\nc', 'a\nc')).toEqual([
      { kind: 'same', text: 'a' },
      { kind: 'remove', text: 'b' },
      { kind: 'same', text: 'c' },
    ])
  })

  it('puts removed lines before their replacement', () => {
    expect(diffLines('a\nold\nz', 'a\nnew1\nnew2\nz')).toEqual([
      { kind: 'same', text: 'a' },
      { kind: 'remove', text: 'old' },
      { kind: 'add', text: 'new1' },
      { kind: 'add', text: 'new2' },
      { kind: 'same', text: 'z' },
    ])
  })

  it('keeps the longest common subsequence unchanged', () => {
    const kinds = diffLines('x\na\nb\nc', 'a\nb\ny\nc').map((line) => line.kind)
    expect(kinds).toEqual(['remove', 'same', 'same', 'add', 'same'])
  })

  it('handles an empty before side', () => {
    expect(diffLines('', 'a')).toEqual([{ kind: 'add', text: 'a' }])
  })

  it('handles an empty after side', () => {
    expect(diffLines('a\nb', '')).toEqual([
      { kind: 'remove', text: 'a' },
      { kind: 'remove', text: 'b' },
    ])
  })

  it('returns nothing when both sides are empty', () => {
    expect(diffLines('', '')).toEqual([])
  })

  it('matches repeated lines once each', () => {
    expect(diffLines('a\nb\na', 'a')).toEqual([
      { kind: 'same', text: 'a' },
      { kind: 'remove', text: 'b' },
      { kind: 'remove', text: 'a' },
    ])
  })
})

describe('mergeDiff', () => {
  it('returns the merged code and the 1-based line numbers of each change', () => {
    const result = mergeDiff('a\nold\nz', 'a\nnew\nz')
    expect(result.code).toBe('a\nold\nnew\nz')
    expect(result.marks).toEqual(new Map([[2, 'remove'], [3, 'add']]))
  })

  it('marks only the new lines of a pure addition', () => {
    const result = mergeDiff('final client = build();\nawait client.init();', 'final client = build();\n\nclient.register(Ping.new);\nawait client.init();')
    expect(result.code).toBe('final client = build();\n\nclient.register(Ping.new);\nawait client.init();')
    expect(result.marks).toEqual(new Map([[2, 'add'], [3, 'add']]))
  })

  it('has no marks when nothing changed', () => {
    expect(mergeDiff('a', 'a')).toEqual({ code: 'a', marks: new Map() })
  })
})
