# Samodejno prilagajanje velikosti pisave

Z uporabo izvenzasloni kanv in dinamičnega programiranja za prelom vrstic samodejno izračuna najbolj uravnoteženo velikost pisave, ki se prileže širini posode, brez ponovnega izrisovanja DOM.

## Ključne točke integracije

Privzeto izvozi `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Vrne `[sync, stop]`. Ko je podan `prop`, se zapiše v določeno CSS spremenljivko (npr. `'--hero-size'`); če ni podan, se neposredno zapiše v `fontSize`.

Komponenta ob pritrjevanju takoj izvede en izračun in ponovno uporabi `watchLayout` iz `dom/resize.js`, hkrati pa opazuje `ResizeObserver`, `document.fonts.ready` in `loadingdone`; po spremembi besedila ali jezika se klice `sync()` za osvežitev. Če je vsebina prazna ali je širina posode `0`, se posodobitev preskoči. Klic `stop()` prekine opazovanje in odstrani zapišane vgrajene sloge ali spremenljivke.

Vstopna točka čistega algoritma `ui/textFit/fit.js` ne zahteva DOM in jo lahko ločeno uvozite ter znova uporabite med testiranjem ali ob gradnji.

## Primer uporabe

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Ročno sproži po spremembi besedila
sync()
// Čiščenje ob odmontiranju
stop()
```

## Parametri in vrnjene vrednosti

- `el`: besedilni element, za katerega je treba samodejno prilagoditi velikost pisave
- `min_size = 16`: najmanjša velikost pisave (px)
- `max_size = 26`: največja velikost pisave (px)
- `prop = ''`: ime ciljne CSS spremenljivke; če je prazno, se zapiše v `el.style.fontSize`
- `max_lines = 4`: dovoljeno največje število vrstic
- Vrne `[sync, stop]`: funkcija za ročni preizračun in idempotentna funkcija za čiščenje
