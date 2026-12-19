# Panel para sa Pagpapalit ng Command mula sa Mga Iba't Ibang Source

Panel ng composite command na nagpupugay ng `Tab`, `Select`, `Code`, at `store`. Sinusuportahan ang pag-embed ng mga dropdown option sa pamagat ng tab, real-time na pag-uugnay sa command output, at pagpapanatili ng mga lokal na preference.

## Mga pangunahing punto sa pag-integrate

Kailangang magbigay ang bawat tab ng `renderCmd(value)` na magbabalik ng command string na tumutugma sa kasalukuyang opsyon. Kung walang opsyon sa dropdown, magpasa ng walang-lamang na listahan. Ang tab at dropdown ay gumagamit ng magkakaibang storage key. Kapag nagbago ang mga external na parameter, tawagin ang `refresh()` para i-recompute ang command; kapag ina-unmount, tawagin ang `unmount()`.

## Mga Halimbawa ng Paggamit

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Online',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokal',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Mga Parameter at Return Value

- `dom`：host node kung saan i-mount
- `tab_li`: listahan ng tuple ng tab `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, kung saan ang `opt_li` ay listahan ng tuple na `[[value, label, meta?], ...]`
- `active_val`：default na active tab key value
- `store_key`：opsyonal na key name para sa pagpapanatili ng pagpili ng tab
- Magbabalik ng `[setLabels, refresh, unmount]`：dinamikong pag-update ng mga pamagat ng tab, pilit na pag-refresh ng nilalaman ng command, at unmount cleanup function
