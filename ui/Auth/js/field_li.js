import skeleton from '../../Load/skeleton.js'
import { lazyGroup } from '../../lazyMount/_.js'
import { loadCached, loadDefault } from '../../preload/_.js'

const loadInput = /*#__PURE__*/ loadDefault(() => import('../../Input/_.js')),
  loadPwd = /*#__PURE__*/ loadDefault(() => import('../../InputPassword/_.js'))

export const loadCode = /*#__PURE__*/ loadCached(
    async () => (await import('../../InputCode/_.js')).init
  ),
  loginFields = (body, un_li, channel, code_only, tabs, mount) =>
    lazyGroup(
      body,
      un_li,
      [channel, code_only ? loadCode : loadPwd, tabs?.loadTab, tabs?.loadSub],
      ([ch, secret, tab, sub]) => {
        tabs?.mount(tab, sub)
        mount(ch, secret)
      },
      skeleton(2, 'SkeletonForm')
    ),
  actionFields = (body, un_li, channel, signup, mount) =>
    lazyGroup(
      body,
      un_li,
      [channel, signup && loadInput, loadPwd, loadCode],
      (fields) => mount(...fields),
      skeleton(signup ? 4 : 3, 'SkeletonForm')
    )
