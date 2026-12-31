import { RT_OK } from '@webc.site/ui/router/_.js'
import {
  DOC_BODY,
  HOME_BODY,
  P_VIEW,
  UI_BODY,
  VIEW_HOME,
  VIEW_UI
} from '../proto.js'

// Only the rendered article participates in full-text search.
const bodyOf = (page) => {
  const view = page[P_VIEW]
  if (view === VIEW_HOME) return page[HOME_BODY]
  return page[view === VIEW_UI ? UI_BODY : DOC_BODY]
}

// Reading the local snapshot must never start a download.
export default (data, peek, load) => {
  const local_li = [],
    pending_li = []
  for (const [out, title, path, key = out] of data) {
    const page = peek(key)
    if (page) local_li.push([out, title, bodyOf(page), path])
    else {
      const fetchBody = async (signal) => {
        const [code, page] = await load(key, signal)
        if (code !== RT_OK) throw Error('Page unavailable')
        return bodyOf(page)
      }
      pending_li.push([out, title, fetchBody, path])
    }
  }
  return [local_li, pending_li]
}
