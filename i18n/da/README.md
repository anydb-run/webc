# WebC · Webkomponent-rammeværk

Minimalistisk, framework-fri funktionelt webkomponentsystem og flersproget statisk hjemmesidebygning-værktøjskæde.

Hvert modul opbevares i et selvstændigt katalog med kildekode, stilarter, flersprogede ordlisteelementer og preview-indgang; kan bygges til native ESM-outputs med nul npm-afhængigheder, der kan downloades og modificeres direkte eller importeres via online-URL.

Baseret på [oxc-parser](https://www.npmjs.com/package/oxc-parser) omskrives `$i18n`-kald på kompiletidspunkt: under udvikling hentes ord efter nøgle, ved udgivelse hentes ord efter indeks, og sprogskift opdaterer grænsefladetekst på stedet.

## Hurtig start

Installer det globale kommandolinjeværktøj ([Bun](https://bun.sh/) skal være installeret først):

```sh
bun i -g @webc.site/cli
```

Initialisér hjemmeside, opret komponenter, lokal preview, importér fælles komponenter efter behov og byg statisk hjemmeside:

```sh
# Initialiser en ny side i arbejdsområdets katalog (klon/opdater webc og skill parallelt og opret automatisk symboliske links)
webc init my-site

# Opret scaffolding til en ny komponent
webc new Alert

# Start udstillingshjemmeside eller enkelt komponent-preview (besøg http://127.0.0.1:3000)
webc dev
webc dev Copy

# Download fælles komponenter og deres afhængigheder til ext/webc (ændrer ikke package.json)
webc add Copy Toast

# To-trins bygning af uafhængige komponentpakker (dist/dl kan downloades som kildekode, dist/pub til online import og npm-pakke)
webc dl
webc pub

# Byg og preview statisk hjemmeside
webc site --preview
```

Kan også importeres direkte i browser eller front-end-kode fra det andet bygningstrins output (ren stilkomponent importeres kun som sidevirkning):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Når man udvikler i WebC-kildekodelageret:

```sh
bun i
bun dev
bun test
```

## Dokumentationsnavigation

Hurtig start:

- [Opret og udvikl hjemmeside](./start/init.md): Installation af værktøjer, initialisering af hjemmeside, katalogansvar og lokale udviklingskommandoer
- [Hjemmesidekonfiguration og dokumentationsorganisation](./start/site.md): `site.nt`-routing, `index.nt` og `name.md`-gruppering samt skabelonoverskrivning
- [Komponentgenbrug og symlinks-administration](./start/add.md): Genbrug af fælles komponenter og transit-afhængigheder via symlinks med `webc add`

Komponentudvikling:

- [Komponentudviklingsforløb](./guide/dev.md): Fire-lags genbrugsarkitektur, scaffold-oprettelse, logikskrivning og godkendelsesforløb
- [Stil- og sømløst designspecifikation](./guide/styl.md): `Lg`/`Bg`/`Btn`-baseramme, klassenavnskonfliktforebyggelse og flydende glas-specifikation
- [Demo-skrivning og fejlfindingguide](./guide/demo.md): Backend-fri preview, flersprogethed efter behov, hot reload og browsergodkendelsescheckliste
- [Kompiletidsflersprog og dokumentationsspecifikation](./guide/i18n.md): Orlisteelementformat, `$i18n`-makro, dynamisk datakilde-opdatering og `webc tran`-autotranslation
- [Komponentside](../../ui/): Gennemse alle udgivne moduler og interaktive live-demos

Bygning og samarbejde:

- [Komponent to-trins distribution og online import](./ship/pack.md): `webc dl`, `webc pub`, online URL-import og uafhængig orlisteelement-kompilering
- [Statisk hjemmesidebygning og deployment](./ship/deploy.md): Tre tilstande – `page`, `s3`, `app` – indeksgenerering og pre-commit gates
- [KI-samarbejde og Skill-specifikation](./ship/skill.md): `webc.skill`-auto-tilslutning, specifikationsliste og samarbejdsløkke

## Pakkestruktur og kataloger

- [@webc.site/3d](../../pkg/3d/): WGSL-shaderkompressor, Rspack-loader og WebGPU-validationsværktøj, se [3D-værktøjsdokumentation](../../pkg/3d/i18n/zh/README.md) for detaljer
- [@webc.site/cli](../../pkg/cli/): Scaffold, debug, translation, to-trins distribution, komponentdownload og hjemmesidebygningskommandolinje, se [kommandolinjedokumentation](../../pkg/cli/i18n/zh/README.md) for detaljer
- [@webc.site/compile](../../pkg/compile/): `$i18n`-syntakseskedskompiler, afhængighedsscanner og `.nt`-sprogpakke-validator
- [@webc.site/pugc](../../pkg/pugc/): Pug-isomorft skabelonkompilerer, genererer server-side HTML og browser-side inkrementelle DOM-moduler
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plugin der integrerer Stylus-validering, bootstrap-generator og `$i18n`-kompileringstransformation
- [@webc.site/site](../../pkg/site/): Statisk hjemmeside- og flersproget delpakke-motor baseret på Pug og Markdown, se [hjemmesidebygningsinterface](../../pkg/site/i18n/zh/README.md) for detaljer

Katalogansvar:

- `ui/<modulnavn>/`: Alle uafhængigt refererbare og downloadbare førsteklasses-moduler, inddelt i rene JS-værktøjer (camelCase-betegnelser), basisstilarter (PascalCase ren sidevirknings-indgang) og interaktion/typesetting/3D-komponenter (PascalCase, indeholder `demo/` og `i18n/<sprog>/`). Fuld liste findes på [Komponentside](../../ui/).
- `site/`: Udstillingshjemmeside-samlingsskik baseret på [site.nt](../../site/site.nt) og Pug-skabeloner, der samler hele sideskelettet og interaktionsøerne.

## Skill-specifikation til kunstig intelligens

Det delte standardslager `webc.skill` indeholder finjusterede regler til programmeringsagenter; uanset om du kører `webc init my-site` eller `bun i` i en nedstrøms side (hvilket udløser `webc hook install`), vil forældrekatalogets `../webc` og `../skill` blive klonet/opdateret parallelt, og der oprettes automatisk relative symboliske links. Den komplette specifikationsliste og samarbejdsproces kan ses i [Kunstig intelligens-samarbejde og Skill-standarder](./ship/skill.md), og før udvikling kan du direkte slå [Hurtigreference for indbyggede komponenter](../../skill/ls.md) op.

## Test og validering

I lagerets rodmappe kører du `bun test` og `bun run check`, som dækker `$i18n`-kompiletids-omskrivning, afhængighedsgrænseisolation, headless-komponent-kørselstid, Markdown/MathML-parser, to-trins distributionsbygning og statisk hjemmesidebygning. Se [Kompiletidsflersprog og dokumentationsspecifikation](./guide/i18n.md), [Statisk hjemmesidebygning og deployment](./ship/deploy.md) og [Kommandolinjedokumentation](../../pkg/cli/i18n/zh/README.md) for translation- og deploymentsbrug.
