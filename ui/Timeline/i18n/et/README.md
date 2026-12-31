# Aastate kaupa jaotatud kuupäevakaartide ajajoone navigatsioon

Blogipostituste loendi ja versiooniloogu jaoks mõeldud aastate kaupa grupeeritud kuupäevakaartide loend; lauaarvutil on see külgsamba külge kinnituv menüü, kitsamal ekraanil (`<= 860px`) lihtsustub lehe laiusega tavaliseks loendiks ning toetab CSR-renderdamist ja SSG-staatilist hüdratatsiooni.

## Ühenduspunktid

Ajaline joon kasutab andmeallikana rühmitatud loendit. Pärast `onPick(href, name)` edastamist käsitleb rakendus ümbersuunamist. `init(title, group_li)` uuendab sünkroonselt pealkirja, aastarühmitusi ja koguarvu. `setActive(indexOrHref)` uuendab eraldi aktiivset üksust. Staatilise lehe puhul tuleb vaid kutsuda `timelineHydrate(root)`, et see võtaks üle siltide filtreerimise.

## Kasutusnäide

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blogi', [
  ['2026', [['Mootori väljalase', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Järk-järguline staatilise DOM-i hüdratatsioon (paigaldab sildi allahelivaliku)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parameetrid ja eksport

- `Timeline(dom, onPick = null, extraRender = null)` tagastab `[init, setActive, unmount]`.
- `init(title, group_li)` uuendab pealkirja, rühmitusi ja arvu. Iga rühmitus on kujul `[aasta, artiklite loend]` ja iga artikkel kujul `[pealkiri, kuupäev, link, kas valitud, ISO kuupäev]`. Link on vaikimisi tühi string, valik vaikimisi false ning ISO kuupäeva puudumisel kasutatakse kuvatavat kuupäevateksti.
- `setActive(indexOrHref)` uuendab aktiivset üksust nullist alustava indeksi või lingi aadressi järgi. Kui on edastatud `onPick(href, name)`, takistab kaardi klõpsamine loomulikku ümbersuunamist ja kutsub tagasi funktsiooni; pärast tagasikutset otsustab rakendus navigeerimise.
- `extraRender(act)` võtab esimese kinnitamise ajal vastu tegevusala elemendi; sinna võib lisada nuppe või komponente ning tagastada puhastusfunktsiooni.
- Nimetatud eksport `timelineHydrate(root)`: hüdreerib SSR-i kaudu otse väljastatud `.TagFilter`-i rippmenüü `ui/TagFilter`-iks, peidab kaardite `data-tag` põhjal sobimatud kaardid ja tühjad aastad ning tagastab desinstallimise funktsiooni.
