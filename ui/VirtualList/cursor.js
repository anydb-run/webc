import { cycleIndex, verticalStep } from '../key/_.js'
import VirtualList from './_.js'

// Keep the cursor in result coordinates even when its row scrolls out of view.
export default (view, list, estimate, render, mark, onPick, grid = false) => {
  let at, size, active, start
  const windowList = VirtualList(
      view,
      list,
      estimate,
      (from, to) => {
        start = from
        render(from, to, at, size)
        mark(active - start)
      },
      grid
    ),
    init = (itemAt, count, index = 0) => {
      at = itemAt
      size = count
      // Null starts without a selection. A missing match still defaults to the first row.
      active = size && index !== null ? Math.max(0, index) : -1
      windowList.init(size)
    },
    reveal = (block) => {
      windowList.reveal(active, block)
      mark(active - start)
    },
    pick = (local) => {
      if (size) onPick(at(start + local))
    },
    onKey = (event) => {
      if (event.isComposing || event.defaultPrevented) return
      if (event.key === 'Enter') {
        event.preventDefault()
        if (active >= 0) onPick(at(active))
        return
      }
      const delta = verticalStep(event)
      if (!size || !delta) return
      active = cycleIndex(active, delta, size)
      reveal()
    }
  return {
    init,
    reveal,
    revealAt: windowList.reveal,
    pick,
    onKey,
    unmount: windowList.unmount
  }
}
