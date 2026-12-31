// Debounce repeated calls (e.g. search input) and expose cancel for teardown.
export default (fn, wait = 120) => {
  let timer
  const cancel = () => {
      if (timer === undefined) return
      clearTimeout(timer)
      timer = undefined
    },
    run = (...arg_li) => {
      cancel()
      timer = setTimeout(() => {
        timer = undefined
        fn(...arg_li)
      }, wait)
    }
  return [run, cancel]
}
