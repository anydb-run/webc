import documentParse from './document.js'

const CONCURRENCY = 3,
  SLICE_MS = 16,
  documentOf = (out, title, path, html) => ({
    out,
    title,
    path,
    line_li: html ? documentParse(html) : []
  })

// Publish the local snapshot atomically, even when parsing spans several frames.
export const localRead = async (local_li, signal, progress) => {
    const doc_li = []
    let start = performance.now()
    for (const [out, title, html, path] of local_li) {
      doc_li.push(documentOf(out, title, path, html))
      if (
        performance.now() - start >= SLICE_MS &&
        doc_li.length < local_li.length
      ) {
        progress(doc_li.length)
        await new Promise((resume) => setTimeout(resume, 0))
        signal.throwIfAborted()
        start = performance.now()
      }
    }
    return doc_li
  },
  networkRead = async (pending_li, signal, onDocument, onError) => {
    let cursor = 0
    const worker = async () => {
      while (!signal.aborted && cursor < pending_li.length) {
        const [out, title, load, path] = pending_li[cursor]
        ++cursor
        let html
        try {
          html = await load(signal)
        } catch (err) {
          if (signal.aborted) return
          onError(err, out)
        }
        if (signal.aborted) return
        // Failed pages can still match by title or path.
        onDocument(documentOf(out, title, path, html))
      }
    }
    await Promise.all(
      Array.from({ length: Math.min(CONCURRENCY, pending_li.length) }, worker)
    )
  }
