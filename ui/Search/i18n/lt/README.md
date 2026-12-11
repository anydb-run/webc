# Visuotinių komandų skydelio paieškos komponentas

Apskritas matinio stiklo paieškos mygtukas su iššokančiu filtravimo skydeliu, palaikantis `/` ir `Cmd+K` spartuosius klavišus, automatiškai be perkelio atnaujindamas paieškos duomenų šaltinį keičiant kalbą, pasirinkimą klaviatūros „virš" ir „žemyn" rodyklėmis bei adaptinį mobiliųjų įrenginių programinės klaviatūros išdėstymą.

## Naudojimo pavyzdys

```js
// Pirmasis būdas: perduoti (lang) => sąrašo įkėlėją, keičiant kalbą duomenys automatiškai atnaujinami be perkelio
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Antrasis būdas: kartu su $i18n aktyviai siųsti naujausią sąrašą (poveikis įsigalioja iškart, kol skydelis atidarytas)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametrai ir eksportas

- Numatytasis eksportas `Search(dom, source, pop_dom, onPick)`: prijungia paieškos mygtuką ir pasaulinius spartuosius klavišus, grąžina `[setList, unmount]`
- Vardintas eksportas `searchOpen(pop_dom, source, onPick, onClose)`: tiesiogiai atidaro paieškos skydelį ir grąžina uždarymo funkciją
- `source`: palaiko `[name, brief, href?]` sąrašų masyvą arba dinaminio įkėlimo funkciją `(lang) => list | Promise<list>`
