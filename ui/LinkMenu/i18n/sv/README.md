# Övre menyrad för externa länkar

Placera plattformar för kodhantering, sociala mediekonton eller andra externa länkar i samma knapp. Varje länk öppnas i en ny flik, och du kan även kopiera adressen via webbläsarens högerklicksmeny.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` visar länkarna i den ordning de skickas in. Varje post är `[nyckelnamn, adress]`. Ange endast tillförlitliga HTTP- eller HTTPS-adresser.
- En tom lista visar ingen knapp. Om det bara finns en post öppnas länken direkt när du klickar på ikonen. Vid flera poster expanderar du menyn genom att klicka på knappen eller trycka på piltangenterna uppåt och nedåt, väljer sedan med piltangenterna och trycker på Enter för att öppna. Tryck på Esc för att fälla ihop menyn och flytta fokus tillbaka till knappen.
- `github` och `atomgit` har egna ikoner och plattformsnamn. För andra nycklar visas som standard en kedjeikon och nyckelnamnet. Nyckelnamnet är också länkens CSS-klassnamn, och du kan använda `:is(.LinkMenu.bsky, .LinkMenu .bsky)` för att ställa in `--link-icon: url('./svg/bsky.svg')`.
- Du kan anropa `init(menynamn, länknamnslista)` i `$i18n`-callbacken för att uppdatera namnen i ursprunglig ordning och behålla fokus. Om länknamnslistan utelämnas används standardnamn. För en enskild länk används den första posten i listan som knappnamn.
- `unmount()` fäller ihop menyn och tar bort noden och lyssnarna. Den kan anropas upprepade gånger.
