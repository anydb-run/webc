# Okrogli gumb za vračanje z matiranim steklom

Okrogli gumb za vračanje z matiranim steklom, ki ustreza specifikacijam globalnih orodnih gumbov in podpira preusmeritve prek povezav ter prilagojene povratne klice ob kliku.

## Ključne točke integracije

Če uporabljate le povezavo, posredujte `Back(dom, href)`. Pri integraciji z usmerjanjem pa posredujte še `onTap(event)`; komponenta bo preprečila privzeto preusmeritev povezave, odzivni klic pa bo odločil o cilju. Za čist gumb uporabite prazen naslov. Ob odstranitvi navigacije pokličite vrnjeno funkcijo za raznamestitev.

## Primer uporabe

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametri in vračane vrednosti

- `dom`: vozlišče gostitelj, v katerem se element namesti
- `href`: naslov povezave za preusmeritev, privzeto `'/'`; če se poda prazen niz, se element prikaže kot klikljiv gumb
- `onTap(e)`: neobvezen povratni klic ob kliku
- Vračana vrednost: funkcija `unmount()` za čiščenje, ki odstrani vozlišče ter sprosti naročnine na dogodke in jezik
