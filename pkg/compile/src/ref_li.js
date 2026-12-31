// Match imported bindings by node identity, excluding local shadows.
export const importRefs = (file, imported) => {
  const refs = new Map()
  for (const [name, value] of imported) {
    for (const { node } of file.rootScope.find(name).references)
      refs.set(node, value)
  }
  return refs
}
