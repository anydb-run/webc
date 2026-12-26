# Kelių šaltinių komandų perjungimo skydelis

Derinius, apimančius `Tab`, `Select`, `Code` ir `store`, rodymo skydelis, palaikantis išskleidžiamuosius pasirinkimus skirtukų antraštėse, realaus laiko komandų išvesties sinchronizavimą ir vietinių nustatymų išsaugojimą.

## Prieigos pagrindai

Kiekvienas skirtukas turi pateikti `renderCmd(value)`, kuris grąžina dabartiniam pasirinkimui atitinkančią komandos eilutę. Jei išskleidžiamojo langelio parinkčių nėra, perduodamas tuščias sąrašas. Skirtukams ir išskleidžiamiems langeliams naudojami atskiri saugojimo raktai. Pasikeitus išoriniams parametrams, iškviečiama `refresh()`, kad komandos būtų perskaičiuotos; pašalinant komponentą – `unmount()`.

## Naudojimo pavyzdys

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Prisijungta',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Vietinis',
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

## Parametrai ir grąžinamosios reikšmės

- `dom`: tvirtinimo šakos mazgas
- `tab_li`：skilties tūpių sąrašas `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, kur `opt_li` yra `[[value, label, meta?], ...]` tūpių sąrašas
- `active_val`: numatytojo aktyvaus skirtuko raktinė reikšmė
- `store_key`: neprivalomas pasirinkto skirtuko išsaugojimo raktas
- Grąžina `[setLabels, refresh, unmount]`: funkcijos, skirtos dinamiškai atnaujinti skirtukų antraštes, priverstinai atnaujinti komandų turinį ir išvalymą pašalinant komponentą
