// Ignore back edges and propagate longest paths in reverse finish order.
export default (n, edge_li) => {
  const adj = Array.from({ length: n }, () => new Set()),
    pred = Array.from({ length: n }, () => []),
    succ = Array.from({ length: n }, () => []),
    state = new Uint8Array(n),
    finish_li = [],
    visit = (u) => {
      state[u] = 1
      for (const v of adj[u]) {
        if (state[v] === 1) continue
        succ[u].push(v)
        pred[v].push(u)
        if (!state[v]) visit(v)
      }
      state[u] = 2
      finish_li.push(u)
    }
  for (const { a, b } of edge_li) adj[a.idx].add(b.idx)
  for (let i = 0; i < n; ++i) if (!state[i]) visit(i)
  const rank = new Uint32Array(n),
    layer_li = [],
    order = new Uint32Array(n),
    key = new Float64Array(n),
    compare = (a, b) => key[a] - key[b],
    sync = (row) =>
      row.forEach((id, pos) => {
        order[id] = pos
      }),
    sort = (row, nb) => {
      if (row.length < 2) return
      for (const id of row) {
        const list = nb[id]
        let sum = 0
        for (const other of list) sum += order[other]
        key[id] = list.length ? sum / list.length : order[id]
      }
      row.sort(compare)
      sync(row)
    }
  for (let i = finish_li.length - 1; i >= 0; --i) {
    const u = finish_li[i]
    for (const v of succ[u]) rank[v] = Math.max(rank[v], rank[u] + 1)
  }
  rank.forEach((r, i) => (layer_li[r] ??= []).push(i))
  layer_li.forEach(sync)
  for (let pass = 0; pass < 4; ++pass) {
    for (let r = 1; r < layer_li.length; ++r) sort(layer_li[r], pred)
    for (let r = layer_li.length - 2; r >= 0; --r) sort(layer_li[r], succ)
  }
  return layer_li
}
