# Guide for writing and debugging demos

Hver komponent har et selvstendig, selvinngjort forhåndsvisningsopplegg under `ui/<Comp>/demo/`, uten noen backend-forutsetninger, noe som letter for uavhengig feilsøking og automatisert aksept testing i nettleseren.

## 1. Konvensjoner for demoskriving (`ui/<Comp>/demo/`)

- Inngangsfilen `demo/_.js` exporterer en ren funksjon `(dom) => unmount` som rydder opp i komponenten og eventabonnement ved avmontering.
- Demo-oppsettingstyper skrives i `demo/_.styl`; det er forbudt å skrive visningsformål som marginer, bakgrunn eller rammekanter tilbake i komponentens egen `_.styl`.
- Ikke skriv `@import '../_.styl'` eller krysskomponent `@import` i `demo/_.styl`; demo-komponenten og avhengige komponenter importeres via JS `import`.
- Bruk simulerte data for å vise sentrale tilstander og typiske interaksjoner, unngå repeterende og unødvendige elementer:
  - Ikke gjenta komponentnavn, lange beskrivelser eller språkbytteknappen «kinesisk / English» i demoen
  - Visningsnettstedets toppbjelke inneholder allerede [I18n](../../ui/I18n/); ved feilsøking av én komponent med `bun dev <Comp>` monterer [dev.js](../../pkg/cli/src/cmd/dev.js) automatisk en global språkbytter øverst til høyre
  - Modale dialogkomponenter (f.eks. [Box](../../ui/Box/)) utløses av klikk på en knapp; åpne dem ikke automatisk ved montering slik at de dekker hele siden

## 2. Lokale feilsøkingsskommandoer

- Start forhåndsvisning av hele bibliotekets visningsnettsted:

```sh
bun dev
```

- Start isolert forhåndsvisning av enkeltkomponenter (støtter HMR og varm oppdatering av oppføringer):

```sh
bun dev Copy
```

- Bruk `http://127.0.0.1:3000` i nettleseren (bruk `127.0.0.1` i stedet for `localhost`).
- Efter å ha lagt til eller fjernet en komponentmappe under `ui/`, må du omstarte `bun dev` slik at mappaindeksen scannes på nytt for alle komponenter.

## 3. Nettleserakseptkontroll

- Sjekk at konsolen og nettverksforespørelsene ikke viser 4xx/5xx-feil eller skriptunntak.
- Ingen horisontal scrollbar-overflow på skjemaversjon (`1280x800`) eller mobilversjon (`390x844`).
- Faner, nedtrekksmenyer, dialogåpning og lukking via Esc/overlay, kopieringstilbakemelding, søkefiltrering og tastaturnavigasjon fungerer alle som forventet.
- Kortlister, inndatafelt, kodebokser og ikonknapper har justerte kanter uten tekstkomprimering eller uønsket linjeskift.
