# Visuotinių komandų skydelio paieškos komponentas

Apvalus matinio stiklo paieškos mygtukas su iššokančiu filtravimo skydeliu, palaikantis `/` ir `Cmd+K` spartuosius klavišus, pasirinkimą klaviatūros rodyklėmis aukštyn ir žemyn bei išdėstymą, prisitaikantį prie mobiliojo įrenginio virtualiosios klaviatūros.

## Naudojimo pavyzdys

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Komponento kopijavimas vienu paspaudimu', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametrai ir eksportas

- Numatytasis eksportas `Search(dom, listGet, pop_dom, onPick)`: prijungia paieškos mygtuką ir visuotinius spartuosius klavišus, grąžina `unmount()`
- Vardinis eksportas `searchOpen(pop_dom, listGet, onPick, onClose)`: tiesiogiai atidaro paieškos skydelį ir grąžina uždarymo funkciją
- `listGet`: palaiko masyvą arba sinchroninę bei asinchroninę funkciją, grąžinančią `[name, brief, href?]` sąrašą
