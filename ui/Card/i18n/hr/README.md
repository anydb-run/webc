# Besprijekorne kartice i popisi od matiranog stakla

Poluprozirne kartice za poveznice i akcije sa staklenim izgledom te prilagodljivi mrežasti popisi; pri prelijetanju mišem s desne strane pojavljuje se tanka strelica, a podržano je i istaknuto stanje aktivacije.

## Ključne točke integracije

Pozovite `Card(dom)` za montiranje, a zatim `init(item_li, index?)` za prikaz običnih poveznica – preglednik je zadužen za prijelaz. Nakon što se proslijedi `onPick(item, index)`, klikom se najprije mijenja odabrani stavak, a zatim se izvorni stavak i indeks predaju povratnoj funkciji koju aplikacija koristi za navigaciju. Upotrijebite `setActive(-1)` za uklanjanje isticanja, a pri napuštanju stranice pozovite `unmount()`.

## Primjer uporabe

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponenta za kopiranje jednim klikom', '/Copy']], 0)
```

## Parametri i izvozi

- `Card(dom, onPick?)` vraća `[init, setActive, unmount]`. Svaki stavak ima oblik `[name, brief, href?]`. Kada se kod `init` izostavi indeks, zadržava se još važeće odabrano mjesto.
- Imenovani izvoz `cardOne(dom, name, brief, href, onTap)`: montira jednu karticu i vraća `unmount()`
- `.Card > .Name` koristi vodoravni flex raspored s mogućnošću prelamanja, omogućujući paralelno prikazivanje oznaka stanja pored naslova
- `.Card.Draft`: varijanta nacrta, koristi isprekidani ambrani tanak okvir i svijetlu toplu staklenu podlogu za razlikovanje nepobjavljenih stavki u razvojnom načinu rada
