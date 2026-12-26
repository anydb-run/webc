# Outomatiese lettergrootte-aanpassing

Gebruik offscreen-kanvasmeting en dinamiese beplanning vir lynbreuke om outomaties die gebalanseerde lettergrootte wat by die houerbreedte pas, te bereken onder die voorwaarde van nul DOM-omvorming.

## Integrasiemerkpunte

Standaard-eksport `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Geeur `[sync, stop]` terug. Wanneer `prop` oorgegee word, skryf dit na die gespesifiseerde CSS-variabel (bv. `'--hero-size'`); wanneer weggelating, skryf dit direk na `fontSize`.

Die komponent bereken dit een keer onmiddellik wanneer dit gemonteer word, en hergebruik `watchLayout` uit `dom/resize.js` om terselfdertyd `ResizeObserver`, `document.fonts.ready` en `loadingdone` dop te hou; nadat teks of taal gewissel is, word `sync()` aangeroep om dit te ververs. As die inhoud leeg is of die houer se breedte `0` is, word die opdatering oorgeslaan. Die aanroep van `stop()` verbreek die monitering en skoonmaak die geskrewe inlynstyle of veranderlikes.

Die suiwer algoritmiske ingang `ui/textFit/fit.js` hang nie van DOM af en kan onafhanklik geïmporteer en tydens toetse of boufasies hergebruik word.

## Gebruiksvoorbeeld

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Handmatig aktiveer nadat die teks verander het
sync()
// Skoonmaak by ontkoppel
stop()
```

## Parameters en terugkeerwaardes

- `el`: Die tektelemet wat outomatiese lettergrootte-aanpassing benodig
- `min_size = 16`: Minimum lettergrootte (px)
- `max_size = 26`: Maksimum lettergrootte (px)
- `prop = ''`: Doel CSS-variabelnaam; as leeg, word na `el.style.fontSize` geskryf
- `max_lines = 4`: Maksimum toegelate aantal reëls
- Geeur `[sync, stop]` terug: handmatige herberekeningfunksie en idempotente skoonmaakfunksie
