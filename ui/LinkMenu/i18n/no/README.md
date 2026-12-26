# Topplinjemeny for eksterne lenker

Legg kodehostingsplattformer, sosiale kontoer eller andre eksterne lenker i samme knapp. Hver lenke åpnes i en ny fane, og du kan også kopiere adressen via nettleserens høyreklikkmeny.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` viser lenkene i den angitte rekkefølgen. Hver post er `[nøkkelnavn, adresse]`. Angi pålitelige HTTP- eller HTTPS-adresser.
- En tom liste skjuler knappen. Hvis det er én post, klikker du på ikonet for å åpne lenken direkte. Ved flere poster klikker du på knappen eller bruker opp- og ned-piltastene for å utvide menyen, velger deretter et alternativ med piltastene, og trykker Enter for å åpne. Trykk Esc for å lukke og flytte fokus tilbake til knappen.
- `github` og `atomgit` har innebygd ikon og plattformnavn. Andre nøkler viser som standard et lenkeikon og nøkkelnavnet. Nøkkelnavnet er også CSS-klassen til lenken, og du kan angi `--link-icon: url('./svg/bsky.svg')` med `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Du kan kalle `init(meny-navn, liste over lenkenavn)` i `$i18n`-tilbakekallet for å oppdatere navnene i opprinnelig rekkefølge og bevare fokus. Hvis listen over navn utelates, brukes standardnavnene. Ved én lenke brukes den første posten i listen som knappnavn.
- `unmount()` lukker menyen, fjerner noder og lyttere, og kan kalles gjentatte ganger.
