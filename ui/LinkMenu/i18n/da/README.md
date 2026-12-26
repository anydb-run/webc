# Menu med eksterne links i topbar

Placer kodehostingplatforme, sociale mediekonti eller andre eksterne links i én og samme knap. Hvert link åbnes i en ny fane, og adressen kan også kopieres via browserens højreklikmenu.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` viser linkene i den angivne rækkefølge. Hvert element skal være `[nøgle, adresse]`. Angiv kun pålidelige HTTP- eller HTTPS-adresser.
- Hvis listen er tom, vises knappen ikke. Hvis der kun er ét element, åbnes linket direkte ved at klikke på ikonet. Ved flere elementer klikkes der på knappen eller der trykkes på op-/nedpiltaster for at udfolde menuen, derefter vælges med piltasterne, og der trykkes på Enter for at åbne. Tryk på Esc for at lukke menuen og flytte fokus tilbage til knappen.
- `github` og `atomgit` medfølger med integrerede ikoner og platformens navn. Andre nøgler viser som standard et kædeikon og nøglebetegnelsen. Nøglebetegnelsen er også CSS-klassenavnet for linket, så du kan angive `--link-icon: url('./svg/bsky.svg')` ved hjælp af `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Du kan kalde `init(menuNavn, listeOverLinknavne)` i `$i18n`-callbacken for at opdatere navnene i den oprindelige rækkefølge og bevare fokus. Hvis listen over navne udelades, bruges standardnavnene. Et enkelt link bruger det første element i listen som knapnavn.
- `unmount()` lukker menuen og fjerner node og lyttere. Funktionen kan kaldes gentagne gange.
