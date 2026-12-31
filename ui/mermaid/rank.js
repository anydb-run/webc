const UNSEEN = 0,
  ACTIVE = 1,
  DONE = 2,
  SWEEPS = 4

// Each frame resumes at the next successor. Only back edges leave the ranking graph.
export default (n, edge_li) => {
  const succ = Array.from({ length: n }, () => new Set()),
    pred = Array.from({ length: n }, () => []),
    state = new Uint8Array(n),
    finish_li = [],
    stack = [],
    enter = (u) => {
      state[u] = ACTIVE
      stack.push([u, succ[u].values()])
    }
  for (const { a, b } of edge_li) succ[a.idx].add(b.idx)
  for (let root = 0; root < n; ++root) {
    if (state[root] !== UNSEEN) continue
    enter(root)
    while (stack.length) {
      const [u, iter] = stack.at(-1),
        { value: v, done } = iter.next()
      if (done) {
        stack.pop()
        state[u] = DONE
        finish_li.push(u)
      } else if (state[v] === ACTIVE) succ[u].delete(v)
      else {
        pred[v].push(u)
        if (state[v] === UNSEEN) enter(v)
      }
    }
  }
  const rank = new Uint32Array(n),
    layer_li = []
  for (let i = finish_li.length - 1; i >= 0; --i) {
    const u = finish_li[i]
    for (const v of succ[u]) rank[v] = Math.max(rank[v], rank[u] + 1)
  }
  rank.forEach((r, i) => (layer_li[r] ??= []).push(i))
  if (layer_li.length === n) return layer_li
  const order = new Uint32Array(n),
    key = new Float64Array(n),
    compare = (a, b) => key[a] - key[b],
    sync = (row) =>
      row.forEach((id, pos) => {
        order[id] = pos
      }),
    sort = (row, nb) => {
      if (row.length < 2) return
      for (const id of row) {
        const list = nb[id],
          count = list.size ?? list.length
        let sum = 0
        for (const other of list) sum += order[other]
        key[id] = count ? sum / count : order[id]
      }
      row.sort(compare)
      sync(row)
    }
  layer_li.forEach(sync)
  for (let pass = 0; pass < SWEEPS; ++pass) {
    for (let r = 1; r < layer_li.length; ++r) sort(layer_li[r], pred)
    for (let r = layer_li.length - 2; r >= 0; --r) sort(layer_li[r], succ)
  }
  return layer_li
}
