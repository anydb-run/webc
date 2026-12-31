import { expect, test } from 'bun:test'
import waitFor from './helper/waitFor.js'
import hitOf from '../ui/Search/hit.js'
import excerpt from '../ui/Search/excerpt.js'
import { rowAppend, PREVIEW, STEP, LINE, MORE, FOLD } from '../ui/Search/row.js'
import {
  queryParse,
  lineMatch,
  PHRASE,
  SAME_LINE,
  PARTIAL,
  MISS
} from '../ui/Highlight/query.js'
import createFullSearch from '../ui/Search/full.js'

test('unavailable highlighter is safe without a document', async () => {
  const { highlightSet, highlightClear } = await import('../ui/Highlight/_.js')
  expect(highlightSet(null, '.')).toBe(0)
  highlightClear()
})

test('manifest failure reports once and closing during startup suppresses late callbacks', async () => {
  const errors = [],
    progress = [],
    gate = Promise.withResolvers(),
    start = (getManifest) =>
      createFullSearch('en', getManifest, {
        onError: (err) => errors.push(err.message),
        onProgress: (v) => progress.push(v)
      }),
    failure = start(async () => {
      throw Error('offline')
    })
  await failure.start()
  failure.close()
  const late = start(() => gate.promise),
    ready = late.start()
  late.close()
  gate.resolve([])
  await ready
  expect(errors).toEqual(['offline'])
  expect(progress).toEqual([0, 1, 0])
})

// Simulate the inert template for a single text node. Browser tests cover HTML.
const textDom = () => {
  const { document, Node } = globalThis
  globalThis.Node = { TEXT_NODE: 3 }
  globalThis.document = {
    createElement: () => ({
      set innerHTML(value) {
        this.content = { childNodes: [{ nodeType: 3, nodeValue: value }] }
      }
    })
  }
  return () => {
    globalThis.document = document
    globalThis.Node = Node
  }
}

test('matches contiguous literal text, paths, single CJK characters and punctuation', async () => {
  const restore = textDom(),
    html = '搜索 SOA_MName a.b[0]* Vec<T> blue   sky',
    item_li = [['doc/api', 'Guide', html]]
  let hit_li
  const session = createFullSearch('zh', async () => [item_li, []], {
    onReset: (li) => {
      hit_li = li
    }
  })
  try {
    await session.start()
    for (const query of ['搜', 'mna', '.b[0]*', 'vec<t>', ' blue   SKY ']) {
      session.search(query)
      expect(hit_li.flatMap(({ hit_li }) => hit_li.map(excerpt))).toEqual([
        html
      ])
    }
    for (const query of ['API', 'GUIDE']) {
      session.search(query)
      expect(hit_li.map(({ out }) => out)).toEqual(['doc/api'])
    }
    for (const query of ['"blue sky"', '"a.b.*"', '', 'missing', 'soa -vec']) {
      session.search(query)
      expect(hit_li).toEqual([])
    }
  } finally {
    session.close()
    restore()
  }
})

test('local results rank once, complete downloads append in arrival order, and a new query reranks', async () => {
  const restore = textDom(),
    slow = Promise.withResolvers(),
    fast = Promise.withResolvers(),
    progress_li = [],
    event_li = [],
    local = [
      ['weak', 'Other', 'red'],
      ['best', 'Red Blue', 'blue']
    ],
    started = [],
    pending = [
      [
        'slow',
        'Red Blue',
        () => {
          started.push(event_li.length)
          return slow.promise
        }
      ],
      ['fast', 'Other', () => fast.promise]
    ],
    paths = (li) => li.map(({ out }) => out),
    session = createFullSearch('en', async () => [local, pending], {
      onProgress: (ratio) => progress_li.push(ratio),
      onReset: (li) => event_li.push(['reset', ...paths(li)]),
      onAppend: (li) => event_li.push(['append', ...paths(li)])
    })
  try {
    session.search('red blue')
    const task = session.start()
    await waitFor(() => event_li.length, 'cache snapshot')
    expect(event_li).toEqual([['reset', 'best', 'weak']])
    expect(started).toEqual([1])
    fast.resolve('blue')
    await waitFor(() => event_li.length === 2, 'first download')
    session.search(' RED BLUE ')
    slow.resolve('red blue')
    await task
    expect(event_li).toEqual([
      ['reset', 'best', 'weak'],
      ['append', 'fast'],
      ['append', 'slow']
    ])
    expect(progress_li).toEqual([0, 0.5, 0.75, 1])
    session.search('blue')
    expect(event_li.at(-1)).toEqual(['reset', 'best', 'slow', 'fast'])
  } finally {
    session.close()
    restore()
  }
})

test('changing input discards the pending batch and late bodies use the current query', async () => {
  const restore = textDom(),
    gate = Promise.withResolvers(),
    events = [],
    pending = [
      ['old', 'A', async () => 'first'],
      ['late', 'B', () => gate.promise]
    ],
    session = createFullSearch('en', async () => [[], pending], {
      onProgress: (ratio) => {
        if (ratio === 0.5) session.search('second')
      },
      onReset: (li, pattern) => events.push([pattern.text, li.length]),
      onAppend: (li) => events.push(li.map(({ out }) => out))
    })
  try {
    session.search('first')
    const job = session.start()
    await waitFor(() => events.length === 2, 'query change')
    gate.resolve('second')
    await job
    expect(events).toEqual([['first', 0], ['second', 0], ['late']])
  } finally {
    session.close()
    restore()
  }
})

test('quoted phrases, negative filters and CJK segmentation use the same literal rules', () => {
  const tierOf = (query, text) => {
    const [tier] = lineMatch(text.toLowerCase(), queryParse(query, 'zh'))
    return tier
  }
  expect(tierOf('Object Storage', 'object storage')).toBe(PHRASE)
  expect(tierOf('Object Storage', 'storage for objects')).toBe(SAME_LINE)
  expect(tierOf('Object Storage', 'storage')).toBe(PARTIAL)
  expect(tierOf('对象存储', '存储多个对象')).toBe(SAME_LINE)
  expect(tierOf('对象存储', '对象')).toBe(PARTIAL)
  expect(tierOf('"对象存储"', '对象')).toBe(MISS)
  expect(tierOf('“对象存储”', '对象存储层')).toBe(PHRASE)
  expect(tierOf('对象 -S3', 's3 对象')).toBe(MISS)
  expect(tierOf('对象 -"tmp file"', '对象 tmp')).toBe(PHRASE)
  expect(tierOf('对象 -"tmp file"', '对象 tmp file')).toBe(MISS)
  expect(tierOf('a.b[0]*', 'a.b[0]')).toBe(MISS)
  expect(tierOf('foo-bar', 'foo')).toBe(MISS)
  expect(tierOf('foo "bar baz"', 'foo bar')).toBe(MISS)
  expect(tierOf('"two words', 'two words')).toBe(PHRASE)
  expect(tierOf('-one', 'two')).toBe(MISS)
  expect(tierOf('""', 'two')).toBe(MISS)
})

test('rows count lines once, rank by tier and expand in bounded batches', async () => {
  const restore = textDom(),
    text = [
      'first first',
      'second',
      'second then first',
      'first second',
      ...Array(21).fill('second')
    ].join('\n'),
    item_li = [
      ['a', 'Only first', 'first'],
      ['b', 'Other', text],
      ['c', 'First second', 'third']
    ]
  let group_li
  const session = createFullSearch('en', async () => [item_li, []], {
    onReset: (items) => {
      group_li = items
    }
  })
  try {
    await session.start()
    session.search('first second')
    expect(group_li.flatMap(({ hit_li }) => hit_li)).toHaveLength(26)
    expect(group_li.map(({ out }) => out)).toEqual(['c', 'b', 'a'])
    const [, group] = group_li,
      shown = new Map(),
      rows = () => {
        const row_li = []
        rowAppend(row_li, [group], shown)
        return row_li
      }
    expect(
      rows()
        .filter(({ kind }) => kind === LINE)
        .map(({ hit }) => hit.line.index)
    ).toEqual([3, 2, 0])
    expect(rows().at(-1).kind).toBe(MORE)
    shown.set('b', PREVIEW + STEP)
    expect(
      rows()
        .slice(-2)
        .map(({ kind }) => kind)
    ).toEqual([MORE, FOLD])
    shown.set('b', PREVIEW + 2 * STEP)
    expect(rows().filter(({ kind }) => kind === LINE)).toHaveLength(25)
    expect(rows().at(-1).kind).toBe(FOLD)
    shown.clear()
    expect(rows()).toHaveLength(5)
  } finally {
    session.close()
    restore()
  }
})

test('snippets preserve section IDs and Unicode boundaries', () => {
  const text = 'İ'.repeat(80) + '😀'.repeat(40) + 'needle' + '😀'.repeat(60),
    line = {
      text,
      lower: text.toLowerCase(),
      slug: 'actual-id',
      heading: 'Section'
    },
    {
      hit_li: [hit]
    } = hitOf(
      { out: 'a', title: 'Doc', line_li: [line] },
      queryParse('needle', 'en')
    ),
    snippet = excerpt(hit)
  expect(hit.line.slug).toBe('actual-id')
  expect(snippet).toContain('needle')
  expect(snippet.isWellFormed()).toBe(true)
})

test('a failed page preserves title matches and closing ignores pending bodies', async () => {
  const restore = textDom(),
    gate = Promise.withResolvers(),
    errors = [],
    events = [],
    manifest = [
      [
        'doc/fail',
        'Needle',
        async () => {
          throw Error('offline')
        },
        'Guide'
      ],
      ['late', 'Later', () => gate.promise]
    ],
    session = createFullSearch('en', async () => [[], manifest], {
      onError: (err, out) => errors.push([err.message, out]),
      onAppend: (li) =>
        events.push(li.map(({ path, hit_li }) => [path, hit_li.length]))
    })
  try {
    session.search('needle')
    const task = session.start()
    await waitFor(() => events.length, 'failed body')
    expect(errors).toEqual([['offline', 'doc/fail']])
    expect(events.at(-1)).toEqual([['Guide', 0]])
    const before = events.length
    session.close()
    gate.resolve('needle')
    await task
    expect(events).toHaveLength(before)
  } finally {
    session.close()
    restore()
  }
})

test('a stale manifest cannot start downloads and a closed session does not restart', async () => {
  const version = new AbortController(),
    events = [],
    manifest = async () => [
      [],
      [['page', 'Title', async () => events.push('fetch')]],
      version.signal
    ],
    create = () =>
      createFullSearch('en', manifest, {
        onInvalidate: (lang) => events.push(lang)
      }),
    session = create(),
    job = session.start()
  session.close()
  version.abort()
  await job
  expect(events).toEqual([])
  const stale = create()
  await stale.start()
  stale.close()
  expect(events).toEqual(['en'])
})
