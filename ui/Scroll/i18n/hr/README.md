# Lagani virtualni overlay kontejner za trake pomicanja

Skriva izvorne trake za pomicanje i iscrtava plutajuće klizače za povlačenje na obje osi.

## Ključne točke integracije

Prvo hostu ostavite visinu ili širinu koja omogućuje pomicanje, zatim podsadržaj vežite na vraćeni `inner`. Nakon asinkronog umetanja ili brisanja sadržaja te prijelaza iz skrivenog u vidljivo stanje, pozovite `sync()` za ažuriranje trake za pomicanje. Pri uklanjanju prvo očistite podsadržaj, zatim pozovite `unmount()`.

## Primjeri uporabe

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri i povratne vrijednosti

- `dom`: vanjski host čvor s fiksiranom visinom ili širinom
- `axis`: smjer pomicanja, `'v'` (vertikalno) ili `'h'` (horizontalno)
- `cls` je dodatna klasa stilova. Za vertikalne popise promjenjive visine, poput padajućih izbornika, upotrijebite `Scroll(container, 'v', 'Fit')` i na korijenskom čvoru komponente za pomicanje `.Scroll.V.Fit` postavite `max-height`. Kad je sadržaja malo, visina se smanjuje prema njemu; kad ga prekorači, automatski se oslobađa prostor za traku za pomicanje.
- Vraća `[inner, sync, unmount]`：kontejner sadržaja, funkcija za preračunavanje dimenzija i funkcija za uništavanje
- Ako trebate pratiti pomicanje, pozicioniranje ili ponovno postavljanje, upotrijebite imenovanu izvoznu funkciju `scrollView(inner)` kako biste dobili stvarni čvor za pomicanje.
