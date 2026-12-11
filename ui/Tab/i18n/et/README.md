# Vahekaartide vahetamise komponent (toetab sujuvaid sissepoole painutatud nurki ja oleku püsivust)

Ristplatvormiline vahekaardiriba komponent, mis toetab puhtat navigeerimiseks vahetamist, funktsionaalseid dünaamilisi vahekaarte ning sujuvate sissepoole painutatud nurkadega vahekaartide vaadet sisupaneelidega.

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
- `item_li`：sakkide seadistuse massiiv `[[val, label, renderPanel?], ...]`, kus `label` toetab teksti või funktsiooni
- `active_val`：vaikimisi valitud elemendi väärtus
- `onChange(val)`：valitud elemendi muutumise tagasiside
- `store_key`：valikuline `localStorage` salvestusklahv
- Tagastab `[setVal, setLabels, unmount]`: aktiivse lülitamise funktsioon, sildisteksti kohapealse uuendamise funktsioon ja puhastusfunktsioon
