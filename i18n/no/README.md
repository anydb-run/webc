# WebC · Webkomponent-rammeverk

Ultra-minimalistisk rammeverkfritt funksjonelt nettkomponentsystem og flerspråklig verktøykjede for statisk nettstedsbygging.

Hver modul lagres i egen katalog med kildekode, stiler, flerspråklige termbestander og forhåndsvisningsinngangspunkt. Kan bygges til native ESM-produkter med null npm-avhengigheter, som kan lastes ned og endres direkte eller importeres via online-URL.

Kompilatoren bruker [Yuku](https://www.npmjs.com/package/yuku) til å identifisere og omskrive `$i18n`-kall. Under utvikling hentes ord ut fra tastenavn, ved publisering ut fra indeks, og ved språkbytte oppdateres tekstene i grensesnittet på stedet.

## Hurtigstart

Installer det globale kommandolinjeverktøyet (krever at [Bun](https://bun.sh/) er installert først):

```sh
bun i -g @webc.site/cli
```

Initialiser nettsted, opprett komponenter, forhåndsvis lokalt, importer felleskomponenter etter behov og bygg statisk nettsted:

```sh
# Initialiserer et nytt nettsted i arbeidsromskatalogen (parallell kloning/oppdatering av webc og skill med automatiske symbolslekker)
webc init my-site

# Generer grunnstruktur for en ny komponent
webc new Alert

# Start utstillingsnettstedet eller forhåndsvis en enkelt komponent (åpne http://127.0.0.1:3000)
webc dev
webc dev Copy

# Last ned felleskomponenter og avhengighetene til ext/webc (endrer ikke package.json)
webc add Copy Toast

# To-trinns bygging av uavhengige komponentpakker (dist/dl for nedlastbar kildekode, dist/pub for online-import og npm-pakke)
webc dl
webc pub

# Bygg og forhåndsvis statisk nettsted
webc site --preview
```

Kan også importeres direkte fra andre stegs byggeprodukt i nettleser eller frontend-kode (ren stilkomponent importeres kun som sidevirkning):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Ved utvikling i WebC-kildekodelageret:

```sh
bun i
bun dev
bun test
```

## Dokumentasjonsnavigasjon

Hurtigstart:

- [Oppretting og utvikling av nettsted](./start/init.md): Installere verktøy, initialisere nettsted, katalogansvar og lokale utviklingskommandoer
- [Nettstedskonfigurasjon og dokumentasjonssamling](./start/site.md): `site.nt`-rute, `index.nt` og `name.md`-gruppering samt maloverskriving
- [Komponentgjenbruk og symlenkeforvaltning](./start/add.md): Gjenbruke felleskomponenter og overførte avhengigheter via `webc add`-symlenker

Komponentutvikling:

- [Komponentutviklingsprosess](./guide/dev.md): Fire-lags gjenbruksarkitektur, skjelett-oppbygging, logikkskriving og godkjennelsesprosess
- [Stiler og sømløs designstandard](./guide/styl.md): `Lg`/`Bg`/`Btn`-grunnlag, klassenavne-kollisjonsforebygging og flytende glass-standard
- [Demo-skriving og feilsøkingsguide](./guide/demo.md): Backendfri forhåndsvising, flerspråklig etter behov, oppdatering i farten og nettlesergodkjennelsesliste
- [Kompiletidsmålflerspråk og dokumentasjonsstandard](./guide/i18n.md): Termbestandsformat, `$i18n`-makro, dynamisk datakildeoppdatering og `webc tran`-automatisk oversettelse
- [Komponentside](../../ui/): Bla gjennom alle utgitte moduler og sanntids interaktive demoer

Bygging og samarbeid:

- [To-trinns distribusjon og online-import av komponenter](./ship/pack.md): `webc dl`, `webc pub`, online-URL-import og uavhengig termbestandskompilering
- [Statisk nettstedsbygging og utlevering](./ship/deploy.md): Tre moduser – `page`, `s3` og `app` – indeksgenerering og før-innleveringssperre
- [AI-samarbeid og Skill-standard](./ship/skill.md): Automatisk tilkobling av `webc.skill`, standardliste og samarbeidsløkke

## Pakkestuktur og kataloger

- [@webc.site/3d](../../pkg/3d/): WGSL-shaderkompressor, Rspack-laster og WebGPU-valideringsverktøy, se [3D-verktøydokumentasjon](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): Skjelett, feilsøking, oversettelse, to-trinns distribusjon, komponentnedlast og nettstedsoppbygging på kommandolinjen, se [Kommandolinjedokumentasjon](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): `$i18n`-syntakstre-kompilator, avhengighetsskanner og `.nt`-språkpakkevaliderer
- [@webc.site/pugc](../../pkg/pugc/): Isomorfisk Pug-malkompilator, genererer serverside-HTML og nettleserside-inkrement-DOM-moduler
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-tillegg som integrerer Stylus-validering, oppstartsgenerator og `$i18n`-kompileringsoverføring
- [@webc.site/site](../../pkg/site/): Statisk nettsteds- og flerspråklig pakkeinndelingsmotor basert på Pug og Markdown, se [Nettstedsbygging-API](../../pkg/site/i18n/zh/README.md)

Katalogansvar:

- `ui/<modulnavn>/`: Alle førsteklasses moduler som kan refereres og lastes ned uavhengig, inndelt i rene JS-verktøy (liten camelCase-navngiving), grunnstiler (stor camelCase, ren stil-sidevirkningsinngang) og interaktive/typografiske/3D-komponenter (stor camelCase, inneholder `demo/` og `i18n/<spraak>/`). Fullstendig liste på [Komponentside](../../ui/).
- `site/`: Utstillingsnettstedets sammensettingslag, basert på [site.nt](../../site/site.nt) og Pug-maler for å montere heile nettsteds-skjelettet og interaktive øyer.

## Skill-standard for kunstig intelligens

Det delte standardarkivet `webc.skill` inneholder presise regler for programmeringsagenter. Å kjøre `webc init my-site` eller `bun i` i et nedstrøms nettsted (som utløser `webc hook install`) vil parallelt klonere eller oppdatere foreldremapper `../webc` og `../skill` og automatisk opprette relative symboliske lenker. En fullstendig standardoversikt og samarbeidsprosess finnes i [Kunstig intelligens-samarbeid og Skill-standarder](./ship/skill.md). Før utvikling starter, kjører du [`./misc/compList.js`](../../misc/compList.js) i WebC-rotmappen for å se eksisterende komponenter.

## Testing og validering

Kjør `bun test` og `bun run check` i rotkatalogen, som dekker `$i18n`-kompilingstids-overskriving, avhengighetsgrenseisolering, headless komponent-runtime, Markdown/MathML-parser, to-trinns distribusjonsbygging og statisk nettstedsbygging. For detaljer om oversettelse og utlevering, se [Kompiletidsmålflerspråk og dokumentasjonsstandard](./guide/i18n.md), [Statisk nettstedsbygging og utlevering](./ship/deploy.md) og [Kommandolinjedokumentasjon](../../pkg/cli/i18n/zh/README.md).
