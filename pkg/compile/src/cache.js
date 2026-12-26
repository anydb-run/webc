// Share in-flight async loads per key and evict rejected promises on settlement.
export default (cache, key, load) => {
  const pending = cache.get(key)
  if (pending) return pending
  const task = load(key)
  cache.set(key, task)
  task.catch(() => {
    if (cache.get(key) === task) cache.delete(key)
  })
  return task
}
