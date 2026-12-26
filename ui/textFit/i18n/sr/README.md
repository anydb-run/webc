# Аутоматско прилагођавање величине фонта

Мерење димензија помоћу скривеног платна и динамичко планирање прелома редова омогућавају аутоматско прорачунавање најбоље избалансироване величине фонта која се прилаги ширини контејнера, при нула DOM рефлоуа.

## Кључне тачке интеграције

Подразумевана излазна функција `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Повраћа `[sync, stop]`. Када се пренесе `prop`, уписује се наведена CSS променљива (нпр. `'--hero-size'`); када се изостави, уписује се директно `fontSize`.

Komponenta odmah proračunava jedan put pri montaži i ponovo koristi `watchLayout` iz `dom/resize.js` da bi istovremeno pratila `ResizeObserver`, `document.fonts.ready` i `loadingdone`; nakon promene teksta ili jezika poziva se `sync()` za osvežavanje. Ako je sadržaj prazan ili širina kontejnera `0`, ažuriranje se preskače. Pozivom `stop()` prekida se praćenje i brišu uneti inline stilovi ili varijable.

Чисто алгоритамски улаз `ui/textFit/fit.js` не зависи од DOM-а; може се увести засебно и користити у тестовима или фази изградње.

## Примери употребе

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Ручно покрените после промене текста
sync()
// Чишћење при уклањању
stop()
```

## Параметри и повратне вредности

- `el`: елемент текста за који се аутоматски прилагођава величина фонта
- `min_size = 16`: минимална величина фонта (px)
- `max_size = 26`: максимална величина фонта (px)
- `prop = ''`: име циљне CSS променљиве; ако је празно, уписује се у `el.style.fontSize`
- `max_lines = 4`: дозвољен максималан број редова
- Повраћа `[sync, stop]`: функција за ручно прорачунавање и идемпотентна функција за чишћење
