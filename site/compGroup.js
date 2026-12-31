import { CK_JS, CK_STYLE, CK_UI } from '@webc.site/site/proto.js'

// Keep related controls together while retaining the scanner's defaults for new modules.
const GROUP_LI = [
    [
      'cat_style',
      ['Lg', 'Bg', 'Btn', 'Badge', 'DocGrid', 'DocRail', 'Hero', 'Load']
    ],
    [
      'cat_nav',
      [
        'Nav',
        'NavMenu',
        'Menu',
        'Side',
        'Back',
        'Scroll',
        'VirtualList',
        'Search',
        'I18n',
        'LinkMenu'
      ]
    ],
    ['cat_tab', ['TabBase', 'Tab', 'TabLine', 'CmdTab']],
    [
      'cat_form',
      [
        'Input',
        'InputPassword',
        'InputPhone',
        'InputCode',
        'InputDate',
        'Switch'
      ]
    ],
    ['cat_select', ['Select', 'SelectSearch', 'SelectCountry', 'TagFilter']],
    ['cat_edit', ['InlineEdit', 'EditRow', 'ManageList']],
    ['cat_drop', ['DropMenu', 'DropChoice', 'DropGrid', 'DropBar']],
    [
      'cat_feedback',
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
    [
      'cat_doc',
      ['H1', 'O', 'Card', 'Timeline', 'Toc', 'Md', 'Code', 'Copy', 'Highlight']
    ],
    [
      'cat_auth',
      [
        'Auth',
        'AuthAccount',
        'AuthMail',
        'AuthSms',
        'AuthOauth',
        'UserConf',
        'Avatar',
        'ImgCrop',
        'Captcha'
      ]
    ],
    ['cat_net', ['net', 'router', 'link']],
    ['cat_3d', ['Stage3d', 'Logo3d', 'Word3d', 'Text3d', 'Dim3d', 'Captcha3d']],
    ['cat_ui', []],
    [
      'cat_js',
      [
        'dom',
        'ease',
        'wgpu',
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
        'idb',
        '$i18n',
        'user',
        'country',
        'scan',
        'markdown',
        'math',
        'mermaid',
        'textSegment',
        'textFit'
      ]
    ]
  ],
  KIND_CAT = []

KIND_CAT[CK_STYLE] = 'cat_style'
KIND_CAT[CK_UI] = 'cat_ui'
KIND_CAT[CK_JS] = 'cat_js'

export default (comp_li, side_li, doc_comp_li) => {
  const info_map = new Map(
      side_li.map(([name, brief, draft]) => [name, [brief, draft]])
    ),
    pending = new Map(comp_li),
    group_map = new Map(),
    add = (cat, name) => {
      if (!pending.delete(name)) return
      const [brief = '', draft = 0] = info_map.get(name) || []
      group_map.get(cat).push(draft ? [name, brief, 1] : [name, brief])
    }

  for (const [cat, name_li] of GROUP_LI) {
    group_map.set(cat, [])
    for (const name of name_li) {
      add(cat, name)
      add(cat, name + '.api')
    }
  }
  for (const name of doc_comp_li) add('cat_doc', name)
  for (const [name, kind] of pending) add(KIND_CAT[kind], name)
  return [...group_map].filter(([, item_li]) => item_li.length)
}
