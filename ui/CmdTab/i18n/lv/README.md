# Daudzu avotu komandu pārslēgšanas panelis

Panelis, kas apvieno `Tab`, `Select`, `Code` un `store` komandas, atbalsta izvēles saraksta ievietošanu cilnes nosaukumā, komandu izvades sinhronizāciju reāllaikā un vietējo iestatījumu saglabāšanu.

## Pievienošanas pamatprincipi

Katram cilnei jānodrošina `renderCmd(value)`, kas atgriež pašreizējai opcijai atbilstošu komandu virkni. Ja nav nolaižamo opciju, jāpārsniedz tukšs saraksts. Cilnes un nolaižamie saraksti izmanto atsevišķas glabāšanas atslēgas. Pēc ārējo parametru izmaiņām izsauciet `refresh()`, lai no jauna aprēķinātu komandu, un atinstalācijas laikā — `unmount()`.

## Lietošanas piemērs

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Tīšsaistē',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokāli',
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

## Parametri un atgriežamās vērtības

- `dom`：piesaistes saimniekmezgls
- `tab_li`: cilņu kopa `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, kur `opt_li` ir kopa `[[value, label, meta?], ...]`
- `active_val`：noklusējuma aktivizētās cilnes atslēgvērtība
- `store_key`：nepieciešamības gadījuma cilnes izvēles saglabāšanas atslēga
- Atgriež `[setLabels, refresh, unmount]`：cilņu nosaukumu dinamiskai atjaunināšanai, komandu satura piespiedu atsvaidzei un atinstalēšanas tīrīšanai
