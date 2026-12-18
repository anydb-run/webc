import {
  CK_JS,
  CK_STYLE,
  CK_UI,
  T_CAT_AUTH,
  T_CAT_DOC,
  T_CAT_DROP,
  T_CAT_EDIT,
  T_CAT_FEEDBACK,
  T_CAT_FORM,
  T_CAT_JS,
  T_CAT_NAV,
  T_CAT_NET,
  T_CAT_SELECT,
  T_CAT_STYLE,
  T_CAT_TAB,
  T_CAT_UI
} from './proto.js'

// Keep related controls together while retaining the scanner's defaults for new modules.
const GROUP_LI = [
    [T_CAT_STYLE, ['Lg', 'Bg', 'Btn', 'Badge', 'DocGrid', 'DocRail', 'Load']],
    [
      T_CAT_NAV,
      [
        'Nav',
        'NavMenu',
        'Menu',
        'Side',
        'Back',
        'Scroll',
        'VirtualList',
        'Search',
        'I18n'
      ]
    ],
    [T_CAT_TAB, ['TabBase', 'Tab', 'TabLine', 'CmdTab']],
    [
      T_CAT_FORM,
      [
        'Input',
        'InputPassword',
        'InputPhone',
        'InputCode',
        'InputDate',
        'Switch'
      ]
    ],
    [T_CAT_SELECT, ['Select', 'SelectSearch', 'SelectCountry', 'TagFilter']],
    [T_CAT_EDIT, ['InlineEdit', 'EditRow', 'ManageList']],
    [T_CAT_DROP, ['DropMenu', 'DropChoice', 'DropGrid', 'DropBar']],
    [
      T_CAT_FEEDBACK,
      [
        'Box',
        'StepNav',
        'Confirm',
        'BoxMd',
        'Pop',
        'Toast',
        'Bar',
        'Countdown',
        'Http404'
      ]
    ],
    [T_CAT_DOC, ['H1', 'O', 'Card', 'Timeline', 'Toc', 'Md', 'Code', 'Copy']],
    [
      T_CAT_AUTH,
      [
        'Auth',
        'UserConf',
        'Avatar',
        'ImgCrop',
        'Captcha',
        'Auth.hix',
        'Captcha.hix'
      ]
    ],
    [T_CAT_NET, ['api', 'net', 'hix', 'router', 'link']],
    [T_CAT_UI, []],
    [
      T_CAT_JS,
      [
        'dom',
        'key',
        'outTap',
        'dropPanel',
        'scrollHide',
        'scrollSpy',
        'lazyMount',
        'preload',
        'rx',
        'store',
        'storeBind',
        '$i18n',
        'country',
        'scan',
        'markdown',
        'math'
      ]
    ]
  ],
  KIND_CAT = []

KIND_CAT[CK_STYLE] = T_CAT_STYLE
KIND_CAT[CK_UI] = T_CAT_UI
KIND_CAT[CK_JS] = T_CAT_JS

export default (comp_li, side_li, doc_comp_li) => {
  const brief_map = new Map(side_li),
    pending = new Map(comp_li),
    group_map = new Map(),
    add = (cat, name) => {
      if (!pending.delete(name)) return
      group_map.get(cat).push([name, brief_map.get(name) || ''])
    }

  for (const [cat, name_li] of GROUP_LI) {
    group_map.set(cat, [])
    for (const name of name_li) add(cat, name)
  }
  for (const name of doc_comp_li) add(T_CAT_DOC, name)
  for (const [name, kind] of pending) add(KIND_CAT[kind], name)
  return [...group_map].filter(([, item_li]) => item_li.length)
}
