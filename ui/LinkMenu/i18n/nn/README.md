# Meny for eksterne lenkjer i toppbjalka

Samle plattformer for kodehosing, sosiale kontoar eller andre eksterne lenkjer i éin knapp. Kvar lenkje opnar seg i ei ny fane, og du kan òg kopiere adressa via høgreklikkmenyen i nettlesaren.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` viser lenkjene i den rekkefølgja dei blir sende inn i. Kvar post er `[nøkkelnamn, adresse]`. Send berre inn pålitelege HTTP- eller HTTPS-adresser.
- Ei tom liste viser ikkje knappen. Er det berre éin lenkje, opnar ho seg direkte når du klikkar på ikonet. Er det fleire lenkjer, klikkar du på knappen eller trykkar opp- og nedpiltastane for å opne menyen, vel deretter med piltastane, og trykk Enter for å opne. Trykk Esc for å lukke menyen og flytte fokuset tilbake til knappen.
- `github` og `atomgit` har medfølgjande ikon og plattformnamn. For andre nøklar blir det som standard vist lenkjeikonet og nøkkelnamnet. Nøkkelnamnet er òg CSS-klassen til lenkja; du kan bruke `:is(.LinkMenu.bsky, .LinkMenu .bsky)` for å setje `--link-icon: url('./svg/bsky.svg')`.
- I `$i18n`-tilbakekallet kan du kalle `init(menyname, liste_over_lenkjename)` for å oppdatere namna i same rekkefølgje og halde på fokuset. Utlèt du namnlista, blir standardnamna brukte. Ved éin lenkje blir den første posten i lista brukt som knappnamn.
- `unmount()` lukkar menyen og fjernar noden og lyttarane. Funksjonen kan kallast fleire gonger.
