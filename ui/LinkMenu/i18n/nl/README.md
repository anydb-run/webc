# Bovenste menu voor externe links

Plaats codehostingplatforms, socialemediaprofielen of andere externe links in één enkele knop. Elke link wordt in een nieuw tabblad geopend. U kunt het adres ook kopiëren via het rechtermuisknopmenu van de browser.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` toont de links in de opgegeven volgorde. Elk item heeft de vorm `[naam, adres]`. Geef alleen betrouwbare HTTP- of HTTPS-adressen op.
- Een lege lijst verbergt de knop. Als er slechts één link is, wordt deze direct geopend wanneer u op het pictogram klikt. Bij meerdere links opent u het menu door op de knop te klikken of de pijltjestoetsen omhoog en omlaag te gebruiken. Selecteer vervolgens een optie met de pijltjestoetsen en druk op Enter om deze te openen. Druk op Esc om het menu te sluiten en de focus terug te verplaatsen naar de knop.
- `github` en `atomgit` hebben standaard pictogrammen en platformnamen. Voor andere namen wordt standaard een kettingpictogram en de naam weergegeven. De naam is tevens de CSS-klasse van de link. U kunt `--link-icon: url('./svg/bsky.svg')` instellen met `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- U kunt `init(menunaam, lijst_met_linknamen)` aanroepen binnen de `$i18n`-callback om de namen in de oorspronkelijke volgorde bij te werken, terwijl de focus behouden blijft. Als de lijst met namen wordt weggelaten, worden de standaardnamen gebruikt. Bij een enkele link wordt het eerste item uit de lijst als knopnaam gebruikt.
- `unmount()` sluit het menu en verwijdert de knooppunten en event listeners. Deze functie kan herhaaldelijk worden aangeroepen.
