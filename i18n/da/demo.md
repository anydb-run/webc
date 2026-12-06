# Retningslinjer for at skrive og debugge demos

Hver komponent har under `ui/<Comp>/demo/` en selvstændig, selvindholdende preview uden nogen backend-afhængigheder, hvilket letter uafhængig debugging og browserbaseret automatiseret godkendelse.

## 1. Konventioner for demo-udvikling (`ui/<Comp>/demo/`)

- Indgangsfilen `demo/_.js` eksporterer en ren funktion `(dom) => unmount`, der rydder op i komponenter og event-abonnementer ved unmount.
- Demo-layoutstilarter skrives i `demo/_.styl`. Det er forbudt at skrive visningsrelaterede afstande, baggrunde eller rammer tilbage i komponentens egen `_.styl`.
- Det er forbudt at skrive `@import '../_.styl'` eller tværkomponent-`@import` i `demo/_.styl`. Demo-komponenten og afhængige komponenter importeres via JS `import`.
- Brug simulerede data til at vise centrale tilstande og typiske interaktioner – undgå gentagende overflødige elementer:
  - Undgå at gentage komponentnavne, lange beskrivelser eller »Kinesisk / English«-sprogskifteknapper i demoen
  - Showcase-ets topbar integrerer allerede [I18n](../../ui/I18n/); ved debugging af en enkelt komponent med `bun dev <Comp>` monterer [dev.js](../../pkg/cli/src/cmd/dev.js) automatisk en global sprogskifter i øverste højre hjørne
  - Modal/pop-up-komponenter (f.eks. [Box](../../ui/Box/)) triggeres af knaptryk – de må ikke automatisk poppe op ved montering og dække hele siden

## 2. Lokale debugging-kommandoer

- Start preview af hele showcase-biblioteket:

```sh
bun dev
```

- Start isoleret preview af enkelt komponent (med HMR og hot-update af termer):

```sh
bun dev Copy
```

- I browseren bruges `http://127.0.0.1:3000` som standard (brug `127.0.0.1` i stedet for `localhost`).
- Efter at have tilføjet eller fjernet en komponentmappe under `ui/`, skal `bun dev` genstartes, så mappe-index-cache gen-scanner alle komponenter.

## 3. Browserbaseret godkendelses-checklist

- Konsol og netværksforespørgsler skal være frie for 4xx/5xx-fejl eller script-undtagelser.
- Ingen vandret scrollbar-overflydning hverken på desktop (`1280x800`) eller mobil (`390x844`).
- Faner, dropdown-valg, pop-up åbning og lukning via Esc/overlay, kopieringsfeedback, søgefiltrering og tastaturnavigation skal alle fungere korrekt.
- Kortlister, inputfelter, kodeblokke og ikonknapper har alignede kanter uden tekst-klemning eller uønsket linjeskift.
