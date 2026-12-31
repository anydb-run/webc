import {
  CH_LOGIN_LI,
  OA_LIST,
  PLUG_CHANNEL,
  PLUG_OAUTH,
  P_KIND
} from './const.js'

// Shared draft tuple [get, set, clear] for channel plugins.
export const draftNew = (onClear) => {
    let draft = ''
    return [
      () => draft,
      (val) => {
        draft = val
      },
      () => {
        draft = ''
        onClear?.()
      }
    ]
  },
  // Return true if any login channel or OAuth plugin has active entries.
  canLogin = (plugin_li) =>
    plugin_li.some(
      (plug) =>
        (plug[P_KIND] === PLUG_CHANNEL && plug[CH_LOGIN_LI].length > 0) ||
        (plug[P_KIND] === PLUG_OAUTH && plug[OA_LIST].length > 0)
    )
