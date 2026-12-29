import { expect, test } from 'bun:test'
import { setImmediate as tick } from 'node:timers/promises'
import fakeClock from './helper/clock.js'
import demoAccounts, { KEY } from '../ui/Auth/demo/account_li.js'
import {
  CURRENT,
  NOT_REGISTERED,
  SIGNIN,
  EXITED,
  PHONE,
  EMAIL,
  SMS,
  REJECTED
} from '../ui/user/_.js'
import geometry from '../ui/ImgCrop/geometry.js'
import { sessionNew } from '../ui/user/_.js'
import { bc } from '../ui/rx/_.js'

test('auth singleton exposes reactive USER_ID, USER, USER_LI and plugin use/cleanup', async () => {
  const auth = await import('../ui/user/_.js?' + crypto.randomUUID()),
    rows = [
      [1, 'Mira', CURRENT, EMAIL],
      [2, 'Kai', SIGNIN, EMAIL]
    ],
    seen_plug = [],
    off_plug = auth.onPlugin((li) => seen_plug.push(li.length)),
    off_init = auth.init(() => rows),
    off_watch = auth.onAuth(() => {})
  await tick()
  expect(auth.USER_ID).toBe(1)
  expect(auth.USER).toEqual(rows[0])
  expect(auth.USER_LI).toEqual(rows)
  const p1 = [EMAIL, auth.PLUG_CHANNEL, 'AuthEmail'],
    p1_next = [EMAIL, auth.PLUG_CHANNEL, 'AuthEmailNext'],
    p2 = [PHONE, auth.PLUG_CHANNEL, 'AuthPhone'],
    off1 = auth.use(p1),
    off2 = auth.use(p2)
  expect(auth.pluginLi()).toEqual([p1, p2])
  const off1_next = auth.use(p1_next)
  expect(auth.pluginLi()).toEqual([p2, p1_next])
  off1()
  expect(auth.pluginLi()).toEqual([p2, p1_next])
  off1_next()
  off2()
  expect(auth.pluginLi()).toEqual([])
  expect(seen_plug).toEqual([0, 1, 2, 2, 1, 0])
  off_plug()
  off_watch()
  off_init()
  expect(auth.USER_ID).toBe(0)
  expect(auth.USER).toBeNull()
  expect(auth.USER_LI).toEqual([])
})

test('reinitializing invalidates pending reads, including a repeated loader', async () => {
  const [init, watch] = sessionNew(),
    gate = Promise.withResolvers(),
    seen = []
  const first = init(() => gate.promise),
    stop = watch((uid) => seen.push(uid)),
    load = () => [[2, 'Kai', CURRENT, EMAIL]],
    stale = init(load),
    off = init(load)
  first()
  stale()
  gate.resolve([[1, 'late', CURRENT, EMAIL]])
  await tick()
  expect(seen).toEqual([2])
  off()
  stop()
})

test('auth shares reads and replays the latest account until the last subscription ends', async () => {
  const [init, onAuth, authRefresh] = sessionNew(),
    reads = [],
    first = [],
    second = [],
    rows = [
      [1, 'Mira', SIGNIN, EMAIL],
      [2, 'Kai', CURRENT, EMAIL]
    ],
    fetch = () => {
      const gate = Promise.withResolvers()
      reads.push(gate)
      return gate.promise
    },
    prev = init(fetch),
    drop = init(fetch)
  prev()
  const a = onAuth((uid) => first.push(uid)),
    b = onAuth((uid) => second.push(uid))
  expect(reads.length).toBe(1)
  const newer = authRefresh()
  reads[1].resolve(rows)
  await newer
  reads[0].resolve([])
  await tick()
  expect(first).toEqual([2])
  expect(second).toEqual([2])
  const late = [],
    c = onAuth((uid, list) => late.push([uid, list]))
  expect(late).toEqual([[2, rows]])
  expect(reads.length).toBe(2)
  a()
  a()
  c()
  const last = authRefresh()
  b()
  reads[2].resolve([])
  await last
  expect(second).toEqual([2])
  drop()
  const un = onAuth((...args) => late.push(args))
  expect(late).toHaveLength(1)
  init(() => [])
  await tick()
  expect(late[1]).toEqual([0, []])
  un()
})

test('auth invalidates peers once without broadcasting account data or echoing reads', async () => {
  const name = crypto.randomUUID(),
    [post, listen, close] = bc(name),
    messages = [],
    [initA, , refreshA, broadcastA] = sessionNew(),
    [initB, onAuth, refreshB, broadcastB] = sessionNew(),
    events = [],
    seen = Promise.withResolvers(),
    initial = Promise.withResolvers(),
    first = Promise.withResolvers(),
    second = Promise.withResolvers(),
    cleanup = [
      close,
      listen((value) => {
        messages.push(value)
        if (messages.length === 1) first.resolve()
        if (messages.length === 2) second.resolve()
      })
    ]
  let uid = 1
  try {
    initA(() => [])
    const old = broadcastB(name)
    cleanup.push(broadcastA(name), broadcastB(name))
    old()
    initB(() => (uid ? [[uid, 'private', CURRENT, EMAIL]] : []))
    cleanup.push(
      onAuth((id) => {
        events.push(id)
        if (id === 1) initial.resolve()
        if (id === 2) seen.resolve()
      })
    )
    await initial.promise
    post('unrelated')
    uid = 2
    await refreshA()
    await Promise.all([seen.promise, first.promise])
    expect(messages).toHaveLength(1)
    expect(messages[0]).toBeNumber()
    expect(events).toEqual([1, 2])
    broadcastB(null)
    uid = 0
    await refreshA()
    await second.promise
    await tick()
    expect(events).toEqual([1, 2])
    await refreshB()
    expect(events).toEqual([1, 2, 0])
    expect(messages).toEqual([messages[0], messages[0]])
  } finally {
    for (const un of cleanup.reverse()) un()
  }
})

test('failed account reads report an error without publishing a logout', async () => {
  const [init, onAuth] = sessionNew(),
    seen = [],
    failure = new Error('offline'),
    failed = Promise.withResolvers(),
    un = onAuth((id) => seen.push(id), failed.resolve)
  init(async () => {
    throw failure
  })
  expect(await failed.promise).toBe(failure)
  expect(seen).toEqual([])
  init(() => [])
  await tick()
  expect(seen).toEqual([0])
  un()
})

test('demo users keep their numeric identity across login methods, tabs, removal and reauthorization', async () => {
  const prev = globalThis.localStorage,
    storage = new Map()
  globalThis.localStorage = {
    getItem: storage.get.bind(storage),
    setItem: storage.set.bind(storage)
  }
  try {
    const create = () => demoAccounts(() => 'Demo user'),
      [
        [read, switchAccount, signout, signoutAll, forget],
        methods,
        authorize,
        reset
      ] = create(),
      [[peerRead]] = create(),
      [password, sendSms, , , sms] = methods(PHONE),
      [email, sendEmail, , signup] = methods(EMAIL),
      wechat = [1042, '林夏']
    expect(sendSms).toBe(sendEmail)
    using clock = fakeClock()
    const pending = sendSms()
    clock.advance(650)
    expect(await pending).toBe(60)
    expect(email('mira@example.com', 'demo')).toEqual([1, 'Mira'])
    expect(read()[0]).toEqual([
      1,
      'Mira',
      CURRENT,
      EMAIL,
      'mira@example.com',
      'Sunset'
    ])
    expect(authorize(15, 0)).toEqual(wechat)
    expect(peerRead()[0]).toEqual([...wechat, CURRENT, 15, '', 'Forest'])
    expect(authorize(15, 1)).toBe(REJECTED)
    signout(1042)
    expect(switchAccount(1042)).toBe(REJECTED)
    expect(read()[0][2]).toBe(EXITED)
    expect(authorize(15, 1042)).toEqual(wechat)
    expect(switchAccount(1)).toEqual([1, 'Mira'])
    signoutAll()
    forget(1042)
    expect(read().some(([id]) => id === 1042)).toBe(false)
    expect(authorize(15, 0)).toEqual(wechat)
    expect(password('+8613800000000', 'demo')).toEqual([4, 'Noah'])
    expect(read()[0]).toEqual([4, 'Noah', CURRENT, PHONE, '+8613800000000'])
    expect(sms('+8613800000000', '123456')).toEqual([4, 'Noah'])
    expect(read().filter(([uid]) => uid === 4)).toEqual([
      [4, 'Noah', CURRENT, SMS, '+8613800000000']
    ])
    const [uid, name] = signup(
      'another@example.com',
      '林夏',
      'secret',
      '123456'
    )
    expect(peerRead()[0]).toEqual([uid, 'Demo user', CURRENT, EMAIL])
    expect(uid).not.toBe(1042)
    expect(name).toBe('林夏')
    expect(read().filter(([, label]) => label === name)).toHaveLength(2)
    expect(
      JSON.parse(storage.get(KEY)).flat().every(Number.isSafeInteger)
    ).toBe(true)
    reset()
    expect(read().map(([id]) => id)).toEqual([1, 2, 3])
  } finally {
    if (prev) globalThis.localStorage = prev
    else delete globalThis.localStorage
  }
})

test('demo contacts share one login identity but have independent primary values', () => {
  const storage = new Map(),
    prev = globalThis.localStorage
  globalThis.localStorage = {
    getItem: storage.get.bind(storage),
    setItem: storage.set.bind(storage)
  }
  try {
    const [[read], methods, , reset, [load, rename, , email, phone, update]] =
        demoAccounts(() => 'Guest'),
      [emailSave, emailPromote, emailRemove] = email,
      [phoneSave, phonePromote] = phone,
      [login] = methods(EMAIL),
      [loginPhone] = methods(PHONE),
      code = '123456',
      first = 'mira@example.com',
      second = 'new@example.com',
      mobile = '+8613900000000'
    expect(emailSave(1, '', 'kai@example.com', code)).toBe(0)
    expect(emailSave(1, '', second, 'wrong')).toBe(0)
    expect(emailSave(1, '', second, code)).toBe(1)
    expect(emailRemove(1, first)).toBe(0)
    expect(emailPromote(1, second)).toBe(1)
    expect(phoneSave(1, '', '+8613500000000', code)).toBe(1)
    expect(phoneSave(1, '', mobile, code)).toBe(1)
    expect(phonePromote(1, mobile)).toBe(1)
    expect(load(1).slice(1, 3)).toEqual([
      [
        [first, false],
        [second, true]
      ],
      [
        ['+8613500000000', false],
        [mobile, true]
      ]
    ])
    expect(read()[0][4]).toBe(second)
    expect(emailRemove(1, first)).toBe(1)
    expect(login(first, 'demo')).toBe(NOT_REGISTERED)
    expect(rename(1, 'Sky')).toBe(1)
    expect(update(1, 'wrong', 'changed')).toBe(0)
    expect(update(1, 'demo', 'changed')).toBe(1)
    expect(login(second, 'changed')).toEqual([1, 'Sky'])
    expect(loginPhone(mobile, 'changed')).toEqual([1, 'Sky'])
    expect(read()[0][4]).toBe(mobile)
    expect(storage.get(KEY)).not.toContain('changed')
    reset()
    expect(login(first, 'demo')).toEqual([1, 'Mira'])
  } finally {
    if (prev) globalThis.localStorage = prev
    else delete globalThis.localStorage
  }
})

test('ImgCrop constrains the square to the full source and anchors the opposite corner', () => {
  const crop = geometry(800, 400, 100)
  expect(crop.frame()).toEqual([240, 40, 320])
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const resize = crop.corner(sx, sy)
      resize(-sx * 100, -sy * 100)
      expect(crop.frame()).toEqual([sx < 0 ? 340 : 240, sy < 0 ? 140 : 40, 220])
      resize(sx * 500, sy * 500)
      expect(crop.frame()).toEqual([sx < 0 ? 200 : 240, sy < 0 ? 0 : 40, 360])
      resize(0, 0)
    }
  }
  crop.scale(0.01)
  crop.place(-20, 600)
  expect(crop.frame()).toEqual([0, 300, 100])
  crop.scale(10)
  expect(crop.frame()).toEqual([0, 0, 400])
  expect(geometry(200, 500, 100).frame()).toEqual([20, 170, 160])
})

test('ImgCrop uses a fixed 2x minimum in source pixels, independent of image size', () => {
  expect(geometry(255, 400)).toBeNull()
  expect(geometry(400, 255)).toBeNull()
  expect(geometry(256, 512).frame()).toEqual([0, 128, 256])
  expect(geometry(300, 300).frame()).toEqual([22, 22, 256])
  for (const side of [512, 2048, 4096]) {
    const crop = geometry(side, side)
    crop.scale(0)
    expect(crop.frame()[2]).toBe(256)
    crop.scale(3)
    crop.corner(1, 1)(-side, -side)
    expect(crop.frame()[2]).toBe(256)
  }
  expect(geometry(319, 800, 320)).toBeNull()
  const custom = geometry(360, 720, 320)
  expect(custom.frame()).toEqual([20, 200, 320])
  custom.scale(0.01)
  expect(custom.frame()[2]).toBe(320)
})
