import {
  CH_LOGIN_LI,
  CH_RESET,
  CH_SEND,
  CH_SIGNUP,
  CL_MODE,
  EMAIL,
  OA_LIST,
  PLUG_ACCOUNT,
  PLUG_CHANNEL,
  PLUG_OAUTH,
  P_ID,
  P_KIND,
  SIGNUP,
  canLogin as canLoginFn
} from '../../user/_.js'

const channelLi = (plugin_li) =>
  plugin_li.filter((plug) => plug[P_KIND] === PLUG_CHANNEL)

export const canLogin = canLoginFn,
  loginChannelLi = (plugin_li) =>
    channelLi(plugin_li).filter((plug) => plug[CH_LOGIN_LI].length > 0),
  actionChannelLi = (plugin_li, mode) =>
    channelLi(plugin_li).filter(
      (plug) =>
        plug[CH_SEND] &&
        (mode === SIGNUP
          ? Boolean(plug[CH_SIGNUP])
          : plug[CH_LOGIN_LI].some(([, code_only]) => !code_only) &&
            Boolean(plug[CH_RESET]))
    ),
  oauthLi = (plugin_li) =>
    plugin_li.filter(
      (plug) => plug[P_KIND] === PLUG_OAUTH && plug[OA_LIST].length > 0
    ),
  accountPlug = (plugin_li) =>
    plugin_li.find((plug) => plug[P_KIND] === PLUG_ACCOUNT) ?? null,
  needsTabs = (login_ch_li) =>
    login_ch_li.length > 1 ||
    (login_ch_li.length === 1 && login_ch_li[0][CH_LOGIN_LI].length > 1),
  modeFind = (plugin_li, mode) => {
    for (let i = 0; i < plugin_li.length; ++i) {
      const plug = plugin_li[i]
      if (plug[P_KIND] !== PLUG_CHANNEL) continue
      const entry = plug[CH_LOGIN_LI].find((item) => item[CL_MODE] === mode)
      if (entry) return [plug, entry]
    }
    return null
  },
  defaultLoginFind = (login_ch_li) => {
    if (!login_ch_li.length) return null
    const ch =
      login_ch_li.find((item) => item[P_ID] === EMAIL) ?? login_ch_li[0]
    return [ch, ch[CH_LOGIN_LI][0]]
  }
