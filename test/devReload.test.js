import { expect, spyOn, test } from 'bun:test'
import devReload from '../pkg/site/src/devReload.js'
import fakeClock from './helper/clock.js'

test('edits across roots share a scan and the next batch waits for it', async () => {
  using clock = fakeClock()
  const first = Promise.withResolvers(),
    scan_li = [],
    batch_li = [],
    [schedule, close] = devReload(
      (config) => {
        scan_li.push(config)
        return scan_li.length === 1 ? first.promise : Promise.resolve(2)
      },
      (...batch) => batch_li.push(batch)
    )
  schedule('site.nt', false, true)
  schedule('Btn/_.styl', true, false)
  clock.advance(100)
  schedule('i18n/zh/_.nt', false, false)
  clock.advance(100)
  expect(scan_li).toEqual([true])
  first.resolve(1)
  await first.promise
  await Promise.resolve()
  close()
  expect(scan_li).toEqual([true, true])
  expect(batch_li).toEqual([
    [1, true, true],
    [2, false, false]
  ])
})

test('closing the dev server discards pending and late scans', async () => {
  using clock = fakeClock()
  const first = Promise.withResolvers(),
    event_li = [],
    [schedule, close] = devReload(
      () => {
        event_li.push('scan')
        return first.promise
      },
      () => event_li.push('publish')
    )
  schedule('view.js', false, false)
  clock.advance(100)
  schedule('index.md', false, false)
  close()
  first.resolve()
  await first.promise
  clock.advance(100)
  expect(event_li).toEqual(['scan'])
})

test('a failed config scan waits for the next edit and retains earlier changes', async () => {
  using clock = fakeClock()
  const log = spyOn(console, 'error').mockImplementation(() => {}),
    scan_li = [],
    batch_li = [],
    [schedule, close] = devReload(
      async (config) => {
        scan_li.push(config)
        if (scan_li.length === 1) throw Error('invalid config')
        return 2
      },
      (...batch) => batch_li.push(batch)
    )
  try {
    schedule('site.nt', false, true)
    clock.advance(100)
    await Promise.resolve()
    clock.advance(100)
    expect(log).toHaveBeenCalledTimes(1)
    expect(scan_li).toEqual([true])
    expect(batch_li).toEqual([])
    schedule('Btn/_.styl', true, false)
    clock.advance(100)
    await Promise.resolve()
    expect(scan_li).toEqual([true, true])
    expect(batch_li).toEqual([[2, true, true]])
  } finally {
    close()
    log.mockRestore()
  }
})
