# Vlečna stranska vrstica, ki prilagaja položaj in višino zgornji navigaciji

Stranski vrstici dodajte `.DocRail`, da se prikaže ob glavni vsebini. Ob pomikanju strani stranska vrstica ostane pod navigacijo, ob preveliki vsebini pa jo je mogoče samostojno pomikati.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Za navigacijo po dokumentih, kazalo člankov in časovnico blogov uporabite seznam s pomikanjem [Scroll](https://webc.site/zh/ui/Scroll), pri čemer naslov in vrstica za filtriranje ostaneta na vrhu. Ko seznam preseže razpoložljivo višino, se lahko pomaknete ali pomaknete kazalec na območje drsnika, da vidite drsnik. Med preklopom med članki se trenutni element samodejno pomakne v vidno polje.
- `--nav-top` določa položaj pritrditve; privzeto je rezerviranih 82 px.
- `--rail-gap` določa spodnjo praznino; privzeto je rezerviranih 20 px. Največja višina se od `100dvh` zmanjša za ti dve razdalji.
- [Menu](https://webc.site/zh/ui/Menu) in [Timeline](https://webc.site/zh/ui/Timeline) že vključujeta slog stranske vrstice. Večstolpčno postavitev je mogoče uporabljati skupaj z [DocGrid](https://webc.site/zh/ui/DocGrid).
