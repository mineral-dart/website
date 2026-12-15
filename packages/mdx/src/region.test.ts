import { describe, expect, it } from 'vitest'
import { extractRegion } from './region'

describe('extractRegion', () => {
  const dart = [
    "import 'a.dart';",
    '',
    '// #region first',
    'final a = 1;',
    '// #endregion',
    '',
    '// #region second',
    'final b = 2;',
    '// #endregion',
  ].join('\n')

  it('returns only the lines of the named region', () => {
    expect(extractRegion(dart, 'first')).toBe('final a = 1;')
    expect(extractRegion(dart, 'second')).toBe('final b = 2;')
  })

  it('removes the common indentation of a nested region', () => {
    const source = [
      'void f() {',
      '  // #region body',
      '  client',
      '    ..a()',
      '    ..b();',
      '  // #endregion',
      '}',
    ].join('\n')
    expect(extractRegion(source, 'body')).toBe('client\n  ..a()\n  ..b();')
  })

  it('keeps blank lines inside the region', () => {
    const source = '// #region r\nline1\n\nline2\n// #endregion'
    expect(extractRegion(source, 'r')).toBe('line1\n\nline2')
  })

  it('strips marker lines when no name is given', () => {
    expect(extractRegion(dart)).toBe(
      "import 'a.dart';\n\nfinal a = 1;\n\nfinal b = 2;",
    )
  })

  it('treats regex characters in the name literally', () => {
    const source = '// #region a.b\nx\n// #endregion\n// #region aXb\ny\n// #endregion'
    expect(extractRegion(source, 'a.b')).toBe('x')
    expect(extractRegion('// #region (\nx\n// #endregion', '(')).toBe('x')
    expect(() => extractRegion('// #region aXb\ny\n// #endregion', 'a.b')).toThrow()
  })

  it('returns the whole file when there is no marker', () => {
    expect(extractRegion('a: 1\nb: 2\n')).toBe('a: 1\nb: 2')
  })

  it('throws when a named region is missing', () => {
    expect(() => extractRegion(dart, 'nope')).toThrow('Region "nope" not found')
  })

  it('throws when a named region is never closed', () => {
    expect(() => extractRegion('// #region open\nx', 'open')).toThrow('Region "open" not found')
  })

  it('returns the whole file when no name is given and no marker exists', () => {
    expect(extractRegion('plain')).toBe('plain')
  })

  it('understands YAML hash markers', () => {
    const yaml = '# #region cfg\nkey: value\nlist:\n  - a\n# #endregion\n'
    expect(extractRegion(yaml, 'cfg')).toBe('key: value\nlist:\n  - a')
  })

  it('drops trailing blank lines before the end marker', () => {
    const source = 'void f() {\n  // #region r\n  a();\n\n  // #endregion\n}'
    expect(extractRegion(source, 'r')).toBe('a();')
  })

  it('drops leading blank lines of a whole file', () => {
    expect(extractRegion('\n\nimport x;\n\nvoid f() {}\n')).toBe('import x;\n\nvoid f() {}')
  })
})
