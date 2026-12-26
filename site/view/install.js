import { COMP_LI, DEMO_MAP, PKG_NAME, PKG_VER } from '@webc.site/catalog'
import { $i18n } from '../../ui/$i18n/_.js'
import CmdTab from '../../ui/CmdTab/_.js'
import { $un } from '../../ui/dom/_.js'
import lazyMount from '../../ui/lazyMount/_.js'
import { CK_STYLE, COMP_NAME } from '@webc.site/site/proto.js'

const option = (value) => [value, value],
  HOST_LI = [
    'cdn.jsdmirror.com',
    'fastly.jsdelivr.net',
    'cdn.jsdelivr.net',
    'gcore.jsdelivr.net'
  ].map(option),
  PM_CMD = {
    bun: 'bun x @webc.site/cli add ',
    npx: 'npx @webc.site/cli add ',
    deno: 'deno run -A npm:@webc.site/cli add '
  },
  PM_LI = Object.keys(PM_CMD).map(option),
  importPrefix = (name, kind, has_export, has_default) => {
    if (kind === CK_STYLE || !has_export) return 'import '
    const binding = name.replaceAll('.', '_')
    return (has_default ? 'import ' : 'import * as ') + binding + ' from '
  }

export default (main, name) => {
  const [, kind, has_demo, has_export, has_default] = COMP_LI.find(
      (comp) => comp[COMP_NAME] === name
    ),
    prefix = importPrefix(name, kind, has_export, has_default),
    path = '/npm/' + PKG_NAME + '@' + PKG_VER + '/' + name + ".js'",
    onlineCmd = (host) => prefix + "'https://" + host + path,
    localCmd = (pm) =>
      PM_CMD[pm] + (name.includes('$') ? "'" + name + "'" : name),
    [setLabels, , un_cmd] = CmdTab(
      main.querySelector('#InstallMount'),
      [
        ['online', '', HOST_LI, onlineCmd, 'js', 'webc_cdn'],
        ['local', '', PM_LI, localCmd, 'sh', 'webc_pm']
      ],
      'online',
      'webc_use_tab'
    )

  let err_text = ''
  const un_li = [
    un_cmd,
    $i18n((online, local, load_err) => {
      err_text = load_err
      setLabels([online, local])
    })
  ]
  if (has_demo) {
    un_li.push(
      lazyMount(
        main.querySelector('#DemoMount'),
        DEMO_MAP[name],
        null,
        () => err_text
      )
    )
  }
  return $un(un_li)
}
