import { localRead, networkRead } from './source.js'
import hitOf, { rankCompare } from './hit.js'
import { queryParse } from '../Highlight/query.js'

const FRAME_MS = 16

export default (
  lang,
  manifestLoad,
  { onProgress, onReset, onAppend, onInvalidate, onError = console.error } = {}
) => {
  const ac = new AbortController(),
    { signal } = ac
  let syncing,
    timer,
    pattern,
    doc_li,
    batch_li = []

  const batchTake = () => {
      clearTimeout(timer)
      timer = undefined
      const ready = batch_li
      batch_li = []
      return ready
    },
    reset = () => {
      batchTake()
      const group_li = []
      if (pattern) {
        for (const doc of doc_li) {
          const hit = hitOf(doc, pattern)
          if (hit) group_li.push(hit)
        }
        group_li.sort(rankCompare)
      }
      onReset?.(group_li, pattern)
    },
    search = (value) => {
      if (signal.aborted) return
      const next = queryParse(value, lang, pattern)
      if (next === pattern) return
      pattern = next.phrase ? next : undefined
      if (doc_li) reset()
    },
    flush = () => {
      const ready = batchTake()
      if (ready.length) onAppend?.(ready)
    },
    append = (doc) => {
      doc_li.push(doc)
      if (!pattern) return
      const hit = hitOf(doc, pattern)
      if (!hit) return
      batch_li.push(hit)
      if (timer === undefined) timer = setTimeout(flush, FRAME_MS)
    },
    sync = async () => {
      try {
        onProgress?.(0)
        const [local_li, pending_li, invalidated] = await manifestLoad(
          lang,
          signal
        )
        if (signal.aborted) return
        if (invalidated && onInvalidate) {
          if (invalidated.aborted) return onInvalidate(lang)
          invalidated.addEventListener('abort', () => onInvalidate(lang), {
            signal,
            once: true
          })
        }
        const total = local_li.length + pending_li.length,
          progress = (done) => {
            if (done < total) onProgress?.(done / total)
          },
          docs = await localRead(local_li, signal, progress)
        if (signal.aborted) return
        doc_li = docs
        if (pattern) reset()
        if (doc_li.length) progress(doc_li.length)
        await networkRead(
          pending_li,
          signal,
          (doc) => {
            append(doc)
            progress(doc_li.length)
          },
          onError
        )
      } catch (err) {
        if (!signal.aborted) onError(err)
      } finally {
        if (!signal.aborted) {
          flush()
          onProgress?.(1)
        }
      }
    },
    start = () => {
      if (!signal.aborted) return (syncing ??= sync())
    },
    close = () => {
      ac.abort()
      batchTake()
      doc_li = undefined
    }
  return { start, search, close }
}
