import { $clear, $un } from '@webc.site/ui/dom/_.js'
import cachedLoad from '@webc.site/ui/rx/cache.js'
import default_helper_li from '../helper.js'
import { P_VIEW } from '../proto.js'

// Bind initial SSR hydration and subsequent client-side view swaps on the main container
export default (main, viewLoad, go, helper_li = default_helper_li) => {
  let view_id, patch, sync, unmount, snapshot
  // Share module loads across hydration and navigation, never mounted state.
  const cache = new Map(),
    load = (page_li) => cachedLoad(cache, page_li[P_VIEW], viewLoad),
    initial = async (page_li, ctx_li) => {
      const [, mount] = await load(page_li)
      // A faster client navigation may have replaced the server markup.
      if (view_id !== undefined) return
      const [, un, capture] = mount(main, page_li, null, ctx_li, go)
      // The first template patch replaces SSR nodes even within the same view.
      view_id = page_li[P_VIEW]
      snapshot = capture
      unmount = un
    },
    swap = ([tpl, mount], page_li, side_li, ctx_li) => {
      const same = view_id === page_li[P_VIEW]
      if (same && patch) {
        patch(page_li, side_li, ctx_li, helper_li)
        sync(page_li, side_li, ctx_li)
        return
      }
      const state = same ? snapshot?.() : undefined
      snapshot = undefined
      unmount?.()
      $clear(main)
      const [frag, , domPatch, domUn] = tpl(page_li, side_li, ctx_li, helper_li)
      main.append(frag)
      const [mountSync, mountUn] = mount(
        main,
        page_li,
        side_li,
        ctx_li,
        go,
        state
      )
      view_id = page_li[P_VIEW]
      patch = domPatch
      sync = mountSync
      unmount = $un([domUn, mountUn])
    }
  return [initial, load, swap]
}
