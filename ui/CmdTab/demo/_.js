import './_.styl'
import { $add, $div, $rm } from '@webc.site/web'
import CmdTab from '../_.js'

// Demo combining Tab + Select + Code + store for CDN vs local CLI package switching
export default (dom) => {
  const wrap = $div('CmdTabDemo'),
    [, , un_cmd] = CmdTab(
      wrap,
      [
        [
          'online',
          '在线',
          ['cdn.jsdmirror.com', 'cdn.jsdelivr.net'],
          (host) =>
            "import Box from 'https://" + host + "/npm/@webc.site/ui/Box.js'",
          'js'
        ],
        [
          'local',
          '本地',
          ['bun', 'npx', 'deno'],
          (pm) =>
            pm === 'deno'
              ? 'deno run -A npm:@webc.site/cli add Box'
              : (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
          'sh'
        ]
      ],
      'online'
    )

  $add(dom, wrap)
  return () => {
    un_cmd()
    $rm(dom, wrap)
  }
}
