# Automatska prilagodba veličine teksta

Mjeri se izvanzaslonskim canvasom i dinamičkim programiranjem prijeloma retka; uz nulti DOM reflow automatski se izračunava najizbalaniranija veličina teksta prilagođena širini spremnika.

## Ključne točke integracije

Zadano se izvozi `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Vraća `[sync, stop]`. Ako se preda `prop`, piše u navedenu CSS varijablu (npr. `'--hero-size'`); ako se izostavi, piše izravno u `fontSize`.

Komponenta se odmah preračuna jednom pri montaži i ponovno koristi `watchLayout` iz `dom/resize.js` koji istovremeno nadzire `ResizeObserver`, `document.fonts.ready` i `loadingdone`; nakon promjene teksta ili jezika poziva se `sync()` za osvježavanje. Ako je sadržaj prazan ili širina kontejnera iznosi `0`, osvježavanje se preskače. Pozivom `stop()` prekida se nadzor i brišu se upisani inline stilovi ili varijable.

Ulazna točka za čisti algoritam `ui/textFit/fit.js` ne ovisi o DOM-u i može se uvoziti zasebno te ponovno koristiti tijekom testiranja ili izgradnje.

## Primjer korištenja

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Ručno pokrenite nakon promjene sadržaja
sync()
// Isčišćavanje pri odmontiranju
stop()
```

## Parametri i povratne vrijednosti

- `el`: tekstualni element za koji se automatski prilagđuje veličina fonta
- `min_size = 16`: minimalna veličina fonta (px)
- `max_size = 26`: maksimalna veličina fonta (px)
- `prop = ''`: naziv ciljane CSS varijable; ako je prazno, piše se u `el.style.fontSize`
- `max_lines = 4`: dopušteni maksimalan broj retaka
- Vraća `[sync, stop]`: funkcija za ručno ponovno izračunavanje i idempotentna funkcija za isčišćavanje
