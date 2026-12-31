# WebC · Framework voor webcomponenten

Een minimalistisch, frameworkvrij functioneel systeem voor webcomponenten en een toolchain voor het bouwen van meertalige statische websites.

Elke module wordt in een eigen map opgeslagen met broncode, stijlen, meertalige teksten en een preview-entrypoint. De output is een native ESM-product dat zonder npm-afhankelijkheden kan worden gebouwd, direct kan worden gedownload en aangepast, of via een online adres kan worden geïmporteerd.

De compiler gebruikt [Yuku](https://www.npmjs.com/package/yuku) om `$i18n`-aanroepen te herkennen en te herschrijven. Tijdens de ontwikkeling wordt de tekst op key opgehaald, bij publicatie op index, en bij het wisselen van taal worden de interface-teksten ter plekke vernieuwd.

## Snel aan de slag

Installeer de globale command-line tool (eerst [Bun](https://bun.sh/) installeren):

```sh
bun i -g @webc.site/cli
```

Initialiseer de site, maak componenten, preview lokaal, importeer naar behoefte publieke componenten en bouw de statische site:

```sh
# Nieuwe site initialiseren in de workspace-map (concurrent klonen/bijwerken van webc en skill, met automatische symlinks)
webc init my-site

# Nieuw component-scaffold aanmaken
webc new Alert

# Start de demonstratiesite of de preview van een enkele component (bezoek http://127.0.0.1:3000)
webc dev
webc dev Copy

# Download publieke componenten en hun afhankelijkheden naar ext/webc (zonder package.json aan te passen)
webc add Copy Toast

# Bouw in twee stappen een onafhankelijk componentpakket (dist/dl bevat de downloadbare broncode, dist/pub is voor online import en een npm-pakket)
webc dl
webc pub

# Bouw en preview de statische site
webc site --preview
```

U kunt het in de tweede stap gebouwde product ook rechtstreeks in de browser of frontendcode importeren (pure stijlcomponenten worden alleen voor hun side effects geïmporteerd):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Bij ontwikkeling in de WebC-broncode-repository:

```sh
bun i
bun dev
bun test
```

## Documentatienavigatie

Snel aan de slag:

- [Sites maken en ontwikkelen](./start/init.md): tools installeren, site initialiseren, verantwoordelijkheden van mappen en lokale ontwikkelingscommando's
- [Siteconfiguratie en documentatie-indeling](./start/site.md): routing via `site.nt`, groepering met `index.nt` en `name.md`, en sjabloonoverschrijving
- [Componenthergebruik en softlinkbeheer](./start/add.md): publieke componenten en hun afhankelijkheden hergebruiken via softlinks met `webc add`

Componentontwikkeling:

- [Ontwikkelingsworkflow voor componenten](./guide/dev.md): vierlaagse hergebruiksarchitectuur, genereren met de scaffolding, logica schrijven en acceptatieproces
- [Stijl- en naadloze ontwerpstandaarden](./guide/styl.md): basissystemen `Lg`/`Bg`/`Btn`, conflictvrije klassenamen en de liquid-glass-standaard
- [Handleiding voor het schrijven en debuggen van demonstraties](./guide/demo.md): preview zonder backend, meertaligheid naar behoefte, hot updates en een checklist voor acceptatie in de browser
- [Meertaligheid tijdens compilatie en documentatiestandaarden](./guide/i18n.md): formaat voor teksten, `$i18n`-macro's, dynamische updates van databronnen en automatische vertaling met `webc tran`
- [Componentpagina's](../../ui/): bekijk alle gepubliceerde modules en interactieve live-demonstraties

Bouwen en samenwerken:

- [Tweestapsdistributie en online import van componenten](./ship/pack.md): `webc dl`, `webc pub`, online URL-import en onafhankelijke vertaling van teksten
- [Bouwen en implementeren van statische sites](./ship/deploy.md): de drie modi `page`, `s3` en `app`, indexgeneratie en pre-commitcontroles
- [Samenwerking met kunstmatige intelligentie en Skill-standaarden](./ship/skill.md): automatische integratie via `webc.skill`, een lijst met standaarden en een gesloten samenwerkingscyclus

## Pakketstructuur en mappen

- [@webc.site/3d](../../pkg/3d/): WGSL-shadercompressor, Rspack-loader en WebGPU-verificatietool; zie [documentatie van de 3D-tools](../../pkg/3d/i18n/zh/README.md) voor details
- [@webc.site/cli](../../pkg/cli/): scaffolding, debuggen, vertalen, tweestapsdistributie, componentdownload en command-line tools voor het bouwen van sites; zie [documentatie van de command-line tool](../../pkg/cli/i18n/zh/README.md) voor details
- [@webc.site/compile](../../pkg/compile/): compiler voor de `$i18n`-syntaxboom, scanner voor afhankelijkheden en verificatietool voor `.nt`-taalpakketten
- [@webc.site/pugc](../../pkg/pugc/): isomorfische Pug-sjablooncompiler die server-side HTML en client-side incrementele DOM-modules genereert
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/)-plugin die Stylus-verificatie, een bootstrap-generator en `$i18n`-compileringsconversie integreert
- [@webc.site/site](../../pkg/site/): op Pug en Markdown gebaseerde engine voor statische sites en meertalige subpakketten; zie [interface voor sitebouw](../../pkg/site/i18n/zh/README.md) voor details

Verantwoordelijkheden van mappen:

- `ui/<moduenaam>/`: alle eersteklas modules die afzonderlijk kunnen worden aangeroepen en gedownload. Ze zijn onderverdeeld in pure JS-tools (camelCase), basisstijlen (PascalCase, puur stijlgerelateerde side-effect entrypoints) en interactieve, lay-out- en 3D-componenten (PascalCase, met `demo/` en `i18n/<taal>/`). De volledige lijst staat op de [componentpagina's](../../ui/).
- `site/`: de assemblagelaag van de demonstratiesite, die op basis van [site.nt](../../site/site.nt) en Pug-sjablonen het volledige siteskelet en de interactieve eilanden samenstelt.

## Skill-standaarden voor kunstmatige intelligentie

Het gedeelde specificatierepository `webc.skill` bevat verfijnde regels voor programmeeragenten. Of je nu `webc init my-site` uitvoert of in een downstroomsite `bun i` draait (wat `webc hook install` activeert), de bovenliggende mappen `../webc` en `../skill` worden gelijktijdig gekloond of bijgewerkt en er worden automatisch relatieve symbolische links aangemaakt. Een volledige lijst met specificaties en de samenwerkingsprocedure staan in [Samenwerking met AI en Skill-specificaties](./ship/skill.md). Voer vóór de ontwikkeling [`./misc/compList.js`](../../misc/compList.js) uit in de rootmap van WebC om de bestaande componenten te bekijken.

## Testen en verifiëren

Voer `bun test` en `bun run check` uit in de rootmap van de repository. Dit dekt de herschrijving van `$i18n` tijdens compilatie, de isolatie van afhankelijkheidsgrenzen, de runtime van headless componenten, de Markdown/MathML-parser, de tweestapsdistributie en de bouw van statische sites. Voor vertaling en implementatie, zie [Meertaligheid tijdens compilatie en documentatiestandaarden](./guide/i18n.md), [Bouwen en implementeren van statische sites](./ship/deploy.md) en [documentatie van de command-line tool](../../pkg/cli/i18n/zh/README.md).
