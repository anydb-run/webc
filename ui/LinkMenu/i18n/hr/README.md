# Gornji izbornik vanjskih poveznica

U jedan gumb možete smjestiti platformu za pohranu koda, društvene profile ili druge vanjske poveznice. Svaka se poveznica otvara u novoj kartici, a adresu možete kopirati i iz izbornika desnom tipkom miša.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` prikazuje poveznice u redoslijedu u kojem su proslijeđene. Svaki stavak ima oblik `[ključ, adresa]`. Proslijedite pouzdane HTTP ili HTTPS adrese.
- Prazan popis ne prikazuje gumb. Ako postoji samo jedan stavak, klik na ikonu izravno otvara poveznicu. Ako ih ima više, kliknite gumb ili tipkama sa strelicama gore-dolje otvorite izbornik, zatim strelicama odaberite stavku i pritisnite Enter za otvaranje. Pritisnite Esc za zatvaranje izbornika i vraćanje fokusa na gumb.
- `github` i `atomgit` imaju vlastite ikone i nazive platformi. Za ostale ključeve zadan se prikazuju ikona lanca i naziv ključa. Naziv ključa ujedno je i CSS klasa poveznice, pa se putem `:is(.LinkMenu.bsky, .LinkMenu .bsky)` može postaviti `--link-icon: url('./svg/bsky.svg')`.
- U povratnom pozivu `$i18n` možete pozvati `init(naziv izbornika, popis naziva poveznica)` kako biste ažurirali nazive u izvornom redoslijedu i zadržali fokus. Ako se popis naziva izostavi, upotrijebit će se zadani nazivi. Za jednu poveznicu kao naziv gumba upotrijebit će se prvi stavak popisa.
- `unmount()` zatvara izbornik, uklanja čvor i slušatelje. Može se pozivati više puta.
