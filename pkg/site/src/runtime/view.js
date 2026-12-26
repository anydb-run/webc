import { $clear, $un } from '@webc.site/ui/dom/_.js'
import default_helper_li from '../helper.js'
import { P_VIEW } from '../proto.js'

// Bind initial SSR hydration and subsequent client-side view swaps on the main container
export default (main, viewLoad, go, helper_li = default_helper_li) => {
  let view_id, patch, sync, unmount
  const initial = async (page_li, ctx_li) => {
      const [, mount] = await viewLoad(page_li[P_VIEW])
      // A faster client navigation may have replaced the server markup.
      if (view_id !== undefined) return
      const [, un] = mount(main, page_li, null, ctx_li, go)
      unmount = un
    },
    swap = ([tpl, mount], page_li, side_li, ctx_li) => {
      if (view_id === page_li[P_VIEW]) {
        patch(page_li, side_li, ctx_li, helper_li)
        sync(page_li, side_li, ctx_li)
        return
      }
      unmount?.()
      $clear(main)
      const [frag, , domPatch, domUn] = tpl(page_li, side_li, ctx_li, helper_li)
      main.append(frag)
      const [mountSync, mountUn] = mount(main, page_li, side_li, ctx_li, go)
      view_id = page_li[P_VIEW]
      patch = domPatch
      sync = mountSync
      unmount = $un([domUn, mountUn])
    }
  return [initial, swap]
}
