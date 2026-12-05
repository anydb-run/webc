import { join } from 'node:path'
import { LynxWindow, app, clipboard } from '@lynx-js/lynxtron'

const BUNDLE_URL = process.env.WEBC_LYNX_URL || '',
  BUNDLE_FILE = join(import.meta.dirname, 'main.lynx.bundle'),
  RELOAD_PATH = '/_webc_reload',
  RETRY_MS = 1000,
  waitMs = (ms) => new Promise((r) => setTimeout(r, ms)),
  // Watch dev server SSE reload channel and refresh LynxWindow on rebuild
  reloadWatch = async (win, bundle_url, signal) => {
    const sse_url = new URL(RELOAD_PATH, bundle_url).toString()
    while (!signal.aborted) {
      try {
        const res = await fetch(sse_url, { signal })
        if (!res.body) {
          await waitMs(RETRY_MS)
          continue
        }
        const reader = res.body.getReader(),
          decoder = new TextDecoder()
        for (;;) {
          const { done, value } = await reader.read()
          if (done || signal.aborted) break
          if (decoder.decode(value).includes('data: reload')) {
            win.loadURL(bundle_url)
          }
        }
      } catch {
        if (signal.aborted) break
        await waitMs(RETRY_MS)
      }
    }
  },
  winCreate = () => {
    const win = new LynxWindow({ width: 960, height: 680 }),
      ctrl = new AbortController()
    win.on('-lynx-message', (_evt, channel, payload) => {
      if (channel === 'clipboard:write' && payload != null) {
        clipboard.writeText(String(payload))
      }
    })
    win.on('closed', () => ctrl.abort())
    if (BUNDLE_URL) {
      win.loadURL(BUNDLE_URL)
      reloadWatch(win, BUNDLE_URL, ctrl.signal)
    } else {
      win.loadFile(BUNDLE_FILE)
    }
  }

await app.whenReady()
winCreate()
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
