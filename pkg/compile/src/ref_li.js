import { analyze } from 'eslint-scope'

// Use identifier identity so a local shadow never matches an imported binding.
export const importRefs = (program, imported) => {
  const refs = new Map()
  if (!imported.size) return refs
  const scope = analyze(program, {
    sourceType: 'module',
    ecmaVersion: 2025
  }).acquire(program, true)
  for (const [name, value] of imported) {
    for (const { identifier } of scope.set.get(name).references)
      refs.set(identifier, value)
  }
  return refs
}
