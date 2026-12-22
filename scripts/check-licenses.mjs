import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const simple = new Set(['MIT', 'Apache-2.0', 'BSD-2-Clause', 'BSD-3-Clause', 'ISC', '0BSD', 'CC0-1.0', 'Unlicense', 'OFL-1.1'])
// Reviewed combinations are tied to a package AND version. Never accept an arbitrary OR/AND list.
const reviewed = new Map([
  ['jszip@3.10.1', '(MIT OR GPL-3.0-or-later)'],
  ['type-fest@4.41.0', '(MIT OR CC0-1.0)'],
  ['pako@1.0.11', '(MIT AND Zlib)'],
  ['sax@1.6.1', 'BlueOak-1.0.0'],
])

export function checkProduction(lock, installed) {
  if (lock?.lockfileVersion !== 3 || !lock.packages?.['']) throw new Error('Expected npm lockfile v3')
  let count = 0
  for (const [location, entry] of Object.entries(lock.packages)) {
    if (entry.dev === true) continue
    if (entry.link) {
      if (!['client', 'packages/shared', 'server'].includes(entry.resolved) ||
        !lock.packages[entry.resolved] || lock.packages[entry.resolved].dev) throw new Error(`Review workspace link ${location}`)
      continue // target checked separately
    }
    if (location && !/^(?:[A-Za-z0-9@_-][A-Za-z0-9@._-]*\/)*[A-Za-z0-9@_-][A-Za-z0-9@._-]*$/.test(location)) {
      throw new Error('Unexpected package location')
    }
    const name = location.split('node_modules/').at(-1)
    const id = `${name}@${entry.version}`
    const license = entry.license
    if (!entry.version || !license || (!simple.has(license) && reviewed.get(id) !== license)) {
      throw new Error(`Review license for ${id} (${license ?? 'missing'})`)
    }
    if (!location.includes('node_modules/')) continue
    const manifest = installed(location)
    if (!manifest && entry.optional) continue
    if (!manifest || manifest.name !== name || manifest.version !== entry.version || manifest.license !== license) {
      throw new Error(`Manifest mismatch at ${location}`)
    }
    count++
  }
  if (!count) throw new Error('No installed production packages checked')
  return count
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'))
  const count = checkProduction(lock, location => {
    try { return JSON.parse(readFileSync(join(location, 'package.json'), 'utf8')) }
    catch (error) { if (error.code !== 'ENOENT') throw error }
  })
  console.log(`Checked production licenses in lockfile and ${count} installed manifests.`)
}
