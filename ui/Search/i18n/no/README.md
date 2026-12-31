# Søkekomponent for globalt kommandopanel

En rund frosted glass-søkeknapp med uttrekkbart filterpanel, som støtter snarveiene `/` og `Cmd+K`, automatisk oppdatering av søkedatakilden uten sideoppdatering ved språkskifte, valg med piltastene opp/ned og adaptivt layout for mobilens virtuelle tastatur.

## Viktige punkter for integrering

Åpne panelet for å skrive. Komponenten laster både søkelistemodulen og dataene samtidig, viser `Load` mens den venter, og kan prøves på nytt ved feil. Når et resultat velges, mottar `onPick(item)` hele oppføringen, og applikasjonen avgjør hvordan navigeringen skal skje. Hvis du bare vil åpne panelet én gang, kaller du `searchOpen` og lagrer lukkefunksjonen den returnerer.

## Brukseksempel

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Hvis dataene kommer fra komponentens ordbok, kan du initialisere direkte i ordboktilbakesendingen. Når språket endres, kaller du `init` på nytt, og et allerede åpent panel oppdaterer resultatene med den nye listen og beholder søkeordet.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Når siden lukkes, kaller du først `un_i18n()` for å fjerne det eksterne abonnementet, deretter `unmount()` for å lukke panelet og frigjøre hurtigtastene.

## Parametere og eksport

- Kall `Search(dom, pop_dom, onPick?)` for å montere søkeknappen og hurtigtastene. Den returnerer `[init, unmount]`. Bruk `init(sourceGet)` til å angi eller bytte lastefunksjon.
- Navngitt eksport `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: Åpner søkepanelet direkte og returnerer lukkefunksjonen
- `sourceGet(lang, signal)` mottar en språkkode og et valgfritt avbrytningssignal, og returnerer en array med oppføringer eller en Promise som løses til en slik array. Hver oppføring er `[name, brief, href?]`, som henholdsvis er navn, kort beskrivelse og valgfri lenke. Returner `[]` når det ikke finnes resultater. Når språket byttes, datakilden endres eller panelet lukkes, avbrytes det gamle signalet, og forsinkede resultater overskriver ikke den nye listen.
- `onPick(item)` mottar den valgte, fullstendige oppføringen og trenger ingen returverdi. Panelet lukkes umiddelbart når komponenten kaller den.
