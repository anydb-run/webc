# Vahekaartide vahetamise komponent (toetab sujuvaid sissepoole painutatud nurki ja oleku püsivust)

Ristplatvormiline vahekaartide riba komponent, mis toetab puhtat navigeerimist, kohandatud vahekaartide renderdust ning sujuvaid konkavsete nurkadega vahekaartide vaateid sisupaneelidega.

## Kasutusnäide

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parameetrid ja tagastusväärtused

- `dom`：paigaldamise tugisõlm
- `item_li`: vahekaartide konfiguratsiooni massiiv `[[val, label, renderPanel?, labelRender?], ...]`, `label` on kindlalt stringi tüüpi, `labelRender(btn)` kasutatakse kohandatud sisu paigutamiseks nupu sisse
- `active_val`：vaikimisi valitud elemendi väärtus
- `onChange(val)`：valitud elemendi muutumise tagasiside
- `store_key`：valikuline `localStorage` salvestusklahv
- Tagastab `[setVal, setLabels, unmount]`: aktiivseks lülitamiseks mõeldud funktsioon, asukoha järgi vahekaartide teksti uuendav funktsioon `setLabels([label, ...])` ning puhastusfunktsioon
