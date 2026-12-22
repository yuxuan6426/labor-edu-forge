import { expect, it } from 'vitest'
import { checkProduction } from '../scripts/check-licenses.mjs'

it('matches installed production licenses and refuses broad or missing exceptions', () => {
  const entry = { name: 'sax', version: '1.6.1', license: 'BlueOak-1.0.0' }
  const lock = { lockfileVersion: 3, packages: {
    '': { version: '1', license: 'Apache-2.0' },
    'node_modules/sax': entry,
    'node_modules/test-only': { dev: true },
  } }
  expect(checkProduction(lock, () => entry)).toBe(1)
  expect(() => checkProduction(lock, () => undefined)).toThrow('Manifest mismatch')
  expect(() => checkProduction(lock, () => ({ ...entry, license: 'MIT' }))).toThrow('Manifest mismatch')
  for (const change of [{ version: '2.0.0' }, { license: '' }, { license: '(MIT AND Unknown)' }]) {
    const changed = { ...entry, ...change }
    expect(() => checkProduction({ ...lock, packages: { ...lock.packages, 'node_modules/sax': changed } }, () => changed)).toThrow('Review license')
  }
})
