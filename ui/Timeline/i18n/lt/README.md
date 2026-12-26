# Metų grupių datų kortelių laiko juostos navigacija

Metų grupavimo datų kortelių sąrašas, skirtas tinklaraščio straipsnių sąrašui ir versijų žurnalo istorijai; darbalaukyje – prisitvirtinantis šoninis skydelis, o siauruose ekranuose (`<= 860px`) – paprastas viso puslapio pločio sąrašas. Palaikomas CSR atvaizdavimas ir SSG statinis hidratavimas.

## Prieigos pagrindai

Laikotarpio duomenų šaltinis yra grupių sąrašas. Gavus `onPick(href, name)`, perėjimą apdoroja programa. `init(title, group_li)` sinchroniškai atnaujina pavadinimą, metų grupes ir bendrą skaičių. `setActive(indexOrHref)` atskirai atnaujina dabartinį elementą. Statiniame puslapyje pakanka iškviesti `timelineHydrate(root)`, kad jis perimtų žymų filtravimą.

## Naudojimo pavyzdys

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Tinklaraštis', [
  ['2026', [['Variklio išleidimas', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Palaipsniui hidratuojamas statinis DOM (prijungiamas žymų išskleidžiamasis filtravimas)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrai ir eksportas

- `Timeline(dom, onPick = null, extraRender = null)` grąžina `[init, setActive, unmount]`.
- `init(title, group_li)` atnaujina pavadinimą, grupes ir skaičių. Kiekviena grupė yra `[metai, straipsnių sąrašas]`, o kiekvienas straipsnis – `[pavadinimas, data, nuoroda, ar pasirinktas, ISO data]`. Nuoroda pagal numatytuosius parametrus yra tuščias tekstas, pasirinkimas – `false`, o praleidus ISO datą naudojama rodoma datos tekstinė išraiška.
- `setActive(indexOrHref)` atnaujina dabartinį elementą pagal indeksą, pradedant nuo nulio, arba nuorodos adresą. Jei perduodamas `onPick(href, name)`, spustelėjus kortelę neįvyksta natūralus perėjimas, o suveikia grąžinamasis kvietimas; jam pasibaigus programos sprendžia, ar atlikti navigaciją.
- `extraRender(act)` pirmojo prijungimo metu gauna veiksmų srities mazgą; jame galima pridėti mygtukų arba komponentų ir grąžinti valymo funkciją.
- Vardu eksportuojama funkcija `timelineHydrate(root)`: SSR tiesiogiai išgeneruotą `.TagFilter` išskleidžiamąjį meniu hidratacija paverčia `ui/TagFilter`, pagal kortelės `data-tag` slėpia nesutampančias korteles ir tuščius metus bei grąžina atjungimo funkciją.
