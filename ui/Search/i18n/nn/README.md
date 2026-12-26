# Komponent for global søk i kommandopanelet

Rundt søkjeknapp i matt glas med eit oppslagande filterpanel, med støtta for snarvegane `/` og `Cmd+K`, automatisk oppdatering av søkjedatakilden utan sideoppfrisking ved språkskifte, val med piltastane opp/ned samt responsivt oppsett for programvaretastatur på mobil.

## Viktige punkt for integrering

Opne panelet for å kunne skrive inn. Komponentane lastar inn både søkelistemodulen og dataa samstundes. Mens dei lastast, vises `Load`, og ved feil kan du prøve på nytt. Når du vel eit resultat, får `onPick(item)` den fullstendige posten, og applikasjonen avgjer korleis navigeringa skal skje. Dersom du berre vil opne panelet éin gong, kallar du `searchOpen` og lagrar den lukkefunksjonen som blir returnert.

## Brukardøme

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Dersom dataa kjem frå komponentordboka, kan du initialisere dei direkte i ordboktilbakekallet. Når språket endrar seg, kallar du `init` på nytt. Panel som er opne vert oppdaterte med den nye lista, medan søkeordet vert bevart.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Når du lukkar sida, kallar du først `un_i18n()` for å fjerne det eksterne abonnementet, og deretter `unmount()` for å lukke panelet og frigjere snarvegen.

## Parametrar og eksport

- Kall `Search(dom, pop_dom, onPick?)` for å feste søkeknappen og snarvegen. Det returnerer `[init, unmount]`. Bruk `init(sourceGet)` til å angi eller bytte lastingsfunksjonen.
- Namngjeven eksport `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: Opnar søkepanelet direkte og returnerer lukkefunksjonen
- `sourceGet(lang, signal)` tek imot språkkoden og eit valfritt avbrotssignal og returnerer ei liste over postar eller eit Promise som blir løyst til ei slik liste. Kvar post er `[name, brief, href?]`, altså namn, kort omtale og valfri lenkje. Dersom det ikkje finst resultat, blir `[]` returnert. Når språket vert bytta, datakjelda vert bytta eller panelet vert lukka, blir det gamle signalet avbroten, og forseinka resultat vil ikkje overskrive den nye lista.
- `onPick(item)` tek imot den fullstendige posten som er vald, og treng ikkje returnere noko. Komponenten lukkar panelet straks etter at funksjonen vert kalla.
