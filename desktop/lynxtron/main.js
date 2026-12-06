import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { LynxWindow, app, clipboard } from '@lynx-js/lynxtron'

const BUNDLE_URL = process.env.WEBC_LYNX_URL || '',
  BUNDLE_FILE = join(import.meta.dirname, 'main.lynx.bundle'),
  SHOT_PATH = process.env.WEBC_SHOT || '',
  SHOT_MS = Math.max(0, Number(process.env.WEBC_SHOT_MS) || 1200),
  RELOAD_PATH = '/_webc_reload',
  RETRY_MS = 1000,
  // Watch dev server SSE reload channel and refresh LynxWindow on rebuild
  reloadWatch = async (win, bundle_url, signal) => {
    const sse_url = new URL(RELOAD_PATH, bundle_url).toString()
    while (!signal.aborted) {
      try {
        const res = await fetch(sse_url, { signal })
        if (!res.body) {
          await sleep(RETRY_MS)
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
        await sleep(RETRY_MS)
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
      if (!SHOT_PATH) reloadWatch(win, BUNDLE_URL, ctrl.signal)
    } else {
      win.loadFile(BUNDLE_FILE)
    }
    if (SHOT_PATH) {
      shotCapture(win)
    }
  },
  // Capture rendered frame to WEBC_SHOT and exit cleanly for desktop visual checks
  shotCapture = async (win) => {
    try {
      await sleep(SHOT_MS)
      const img =
        (await win.capturePage?.()) ?? (await win.webContents?.capturePage?.())
      if (img?.toPNG) {
        mkdirSync(dirname(SHOT_PATH), { recursive: true })
        writeFileSync(SHOT_PATH, img.toPNG())
      }
    } finally {
      app.quit()
    }
  }

await app.whenReady()
winCreate()
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
