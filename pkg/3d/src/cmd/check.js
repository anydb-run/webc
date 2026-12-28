import { resolve } from 'node:path'
import { browserList } from '../driver/_.js'
import pack from '../pack.js'
import stage from '../stage.js'

const checkOne = async (item_li, browser, session) =>
  stage(
    browser,
    'window.__ready=true',
    async (evalAsync) => {
      return evalAsync(`(async () => {
      const adapter = await navigator.gpu?.requestAdapter()
      if (!adapter) throw new Error('WebGPU adapter unavailable')
      const device = await adapter.requestDevice()
      const items = ${JSON.stringify(item_li)}
      const out = []
      for (const [name, expanded, packed] of items) {
        const row = { browser: ${JSON.stringify(browser)}, file: name, expanded_len: expanded.length, packed_len: packed.length, errors: [] }
        for (const [mode, code] of [['dev', expanded], ['packed', packed]]) {
          const mod = device.createShaderModule({ code })
          const info = await mod.getCompilationInfo()
          for (const msg of info.messages) {
            if (msg.type === 'error' || msg.type === 'warning') {
              row.errors.push({ mode, type: msg.type, line: msg.lineNum, col: msg.linePos, message: msg.message })
            }
          }
        }
        out.push(row)
      }
      device.destroy()
      return out
    })()`)
    },
    session
  )

// Compile both expanded and packed WGSL modules in Chrome and/or Safari WebGPU.
export default async (file_li, opt = {}) => {
  const item_li = [],
    browser_li = browserList(opt.browser, 'chrome')
  for (const file of file_li) {
    const full = resolve(file),
      { default: source } = await import(full)
    item_li.push([file, source, pack(source)])
  }
  const out_li = []
  for (const browser of browser_li) {
    out_li.push(...(await checkOne(item_li, browser, opt.session)))
  }
  return out_li
}
