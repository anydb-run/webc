# Vahekaartide vahetamise komponent (toetab sujuvaid sissepoole painutatud nurki ja oleku püsivust)

Ristplatvormiline vahekaartide riba komponent, mis toetab puhtat navigeerimist, kohandatud vahekaartide renderdust ning sujuvaid konkavsete nurkadega vahekaartide vaateid sisupaneelidega.

Kui on vaja ainult lühikest alljoonega sildiriba, kasutage [TabLine](https://webc.site/zh/ui/TabLine). Mõlemad kasutavad sama valitud olekut ja klaviatuurikäske. Vasak- ja parempiltnupud lülitavad tsükliliselt sildide vahel, `Home` ja `End` viivad esimesele või viimasele elemendile.

## Ühendamise põhipunktid

Iga element sisaldab vähemalt väärtust ja silti. Kohandatud sisu korral edastage ka `renderPanel(panel)` ja `labelRender(button)`. `setVal(value)` käivitab väärtuse muutumisel vaikimisi `onChange(value)`; ainult kasutajaliidese sünkroonimiseks kasutage `setVal(value, false)`. Eemaldamisel kutsuge `unmount()`.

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
- Kuues parameeter `lazy` on vaikimisi `false`. Kui edastada `true`, täidetakse iga paneeli puhul `renderPanel` alles esimesel valimisel; pärast teisele lülitamist ja tagasitulekut säilib juba sisestatud sisu. Asünkroonse laadimise korral võib paneeli tagasisidefunktsioon tagastada otse [lazyMount](../lazyMount/) puhastusfunktsiooni.
- Tagastab `[setVal, setLabels, unmount]`: aktiivseks lülitamiseks mõeldud funktsioon, asukoha järgi vahekaartide teksti uuendav funktsioon `setLabels([label, ...])` ning puhastusfunktsioon
