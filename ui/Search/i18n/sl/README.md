# Komponenta za iskanje v globalnem ukaznem panelu

Okroglo iskalno gumba iz zamegljenega stekla s pojavnim filterjskim panelom; podpira bližnjici `/` in `Cmd+K`, samodejno osveževanje iskalnega vira brez ponovnega nalaganja ob preklopu jezika, tipkovnično gibanje gor/dol ter prilagodljivo postavitev mobilne programske tipkovnice.

## Ključne točke za integracijo

Odprite ploščo in začnite tipkati. Komponenta hkrati naloži modul za seznam iskanja in podatke; med čakanjem prikaže `Load`, po neuspehu pa je mogoče ponoviti. Ob izbiri rezultata funkcija `onPick(item)` prejme celoten vnos, aplikacija pa odloči, kako navigirati. Če želite ploščo odpreti le enkrat, pokličite `searchOpen` in shranite funkcijo za zapiranje, ki jo vrne.

## Primer uporabe

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Če podatki izvirajo iz slovarja komponente, jih lahko neposredno inicializirate v povratni funkciji slovarja. Ob spremembi jezika znova pokličite `init`; že odprta plošča bo rezultate osvežila z novim seznamom in ohranila iskalni niz.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Ob zapiranju strani najprej pokličite `un_i18n()`, da prekinete zunanje naročnine, nato pa `unmount()`, da zaprete ploščo in sprostite bližnjice.

## Parametri in izvozi

- Pokličite `Search(dom, pop_dom, onPick?)`, da namestite gumb za iskanje in bližnjice; vrne `[init, unmount]`. Z `init(sourceGet)` nastavite ali zamenjate funkcijo za nalaganje.
- Imenovan izvoz `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: neposredno odpre iskalno ploščo in vrne funkcijo za zapiranje
- `sourceGet(lang, signal)` sprejme kodo jezika in neobvezni signal za preklic, vrne pa polje vnosov ali Promise, ki se razreši v to polje. Vsak vnos je `[name, brief, href?]` oziroma ime, kratek opis in neobvezna povezava. Če rezultatov ni, se vrne `[]`. Ob preklopu jezika, zamenjavi vira ali zaprtju plošče se stari signal prekine, zamujeni rezultati pa ne nadomestijo novega seznama.
- `onPick(item)` sprejme izbrani celoten vnos, vračanja ni potrebno. Komponenta ploščo zapre takoj po klicu funkcije.
