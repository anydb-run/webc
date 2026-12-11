import './_.styl'
import { $add, $div, $rm, $un } from '../../dom/_.js'
import { $i18n } from '@webc.site/i18n'
import CmdTab from '../_.js'

// Demo combining Tab + Select + Code + store for CDN vs local CLI package switching
export default (dom) => {
  const wrap = $div('CmdTabDemo'),
    [setLabels, , un_cmd] = CmdTab(
      wrap,
      [
        [
          'online',
          '',
          [
            ['cdn.jsdmirror.com', 'cdn.jsdmirror.com'],
            ['cdn.jsdelivr.net', 'cdn.jsdelivr.net']
          ],
          (host) =>
            "import Box from 'https://" + host + "/npm/@webc.site/ui/Box.js'",
          'js'
        ],
        [
          'local',
          '',
          [
            ['bun', 'bun'],
            ['npx', 'npx'],
            ['deno', 'deno']
          ],
          (pm) =>
            pm === 'deno'
              ? 'deno run -A npm:@webc.site/cli add Box'
              : (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
          'sh'
        ]
      ],
      'online'
    ),
    un_i18n = $i18n((online, local) => setLabels([online, local]))

  $add(dom, wrap)
  return $un([un_i18n, un_cmd], () => $rm(dom, wrap))
}
