# WebC · Marc de components web

Sistema funcional de components web mínim i sense framework, i cadena d'eines per a la creació de llocs web estàtics multilingües.

Cada mòdul es desa en un directori propi amb codi font, estils, entrades multilingües i punt d'entrada de prèvia; es pot compilar com a producte ESM natiu sense cap dependència npm, descarregable i modificable directament o importable mitjançant una URL en línia.

El compilador utilitza [Yuku](https://www.npmjs.com/package/yuku) per identificar i reescriure les crides a `$i18n`. Durant el desenvolupament, les paraules s'obtenen per nom de tecla; en el desplegament, per índex de tecla. En canviar d'idioma, el text de la interfície es refresca in situ.

## Inici ràpid

Instal·lació de l'eina de línia d'ordres global (cal instal·lar abans [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicialitzar un lloc web, crear components, prèvia local, importació de components compartits sota demanda i construcció del lloc web estàtic:

```sh
# Inicialitza un nou lloc al directori de l'espai de treball (clona/actualitza simultàniament webc i skill i crea enllaços simbòlics relatius automàticament)
webc init my-site

# Crea la paleta per a un component nou
webc new Alert

# Iniciar el lloc web de demostració o la prèvia d'un component individual (accés a http://127.0.0.1:3000)
webc dev
webc dev Copy

# Descarregar components compartits i les seves dependències a ext/webc (no modifica package.json)
webc add Copy Toast

# Construcció en dos passos de paquets de components independents (dist/dl: codi font descarregable, dist/pub: importació en línia i paquet npm)
webc dl
webc pub

# Compilar i prévia del lloc web estàtic
webc site --preview
```

També es pot importar directament els productes de la segona fase de construcció al navegador o en el codi frontal (els components purament d'estils s'importen només per efectes secundaris):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

En desenvolupar dins del repositori font de WebC:

```sh
bun i
bun dev
bun test
```

## Navegació de la documentació

Inici ràpid:

- [Creació i desenvolupament de llocs web](./start/init.md): instal·lació d'eines, inicialització del lloc, responsabilitats dels directoris i ordres de desenvolupament local
- [Configuració del lloc web i organització de la documentació](./start/site.md): enrutat de `site.nt`, agrupació de `index.nt` i `name.md` i sobreescriu de plantilles
- [Reutilització de components i gestió d'enllaços simbòlics](./start/add.md): reutilització per enllaç simbòlic de components compartits i dependències transitives mitjançant `webc add`

Desenvolupament de components:

- [Flux de treball de desenvolupament de components](./guide/dev.md): arquitectura de reutilització en quatre capes, creació amb andamios, redacció de lògica i procés d'acceptació
- [Especificació d'estils i disseny seamless](./guide/styl.md): sistema bàsic `Lg`/`Bg`/`Btn`, prevenció de conflictes de noms de classe i especificació de vidre líquid
- [Guia de redacció i depuració de demostracions](./guide/demo.md): prèvia sense servidor, multilingüisme sota demanda, actualització en calent i llista de verificació del navegador
- [Especificació de multilingüe en temps de compilació i documentació](./guide/i18n.md): format d'entrades, macro `$i18n`, actualització de fonts de dades dinàmiques i traducció automàtica amb `webc tran`
- [Pàgina de components](../../ui/): consulta de tots els mòduls publicats i demostracions interactives en temps real

Construcció i col·laboració:

- [Distribució en dos passos i importació en línia de components](./ship/pack.md): `webc dl`, `webc pub`, importació per URL en línia i compilació d'entrades independents
- [Construcció i desplegament de llocs web estàtics](./ship/deploy.md): tres modes `page`, `s3` i `app`, generació de índexs i porta d'admissió abans del compromís
- [Col·laboració amb intel·ligència artificial i especificació de Skill](./ship/skill.md): connexió automàtica de `webc.skill`, llista d'especificacions i circuit tancat de col·laboració

## Estructura de paquets i directoris

- [@webc.site/3d](../../pkg/3d/): compressor de shaders WGSL, carregador de Rspack i eina de validació de WebGPU; vegeu [Documentació d'eines 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): andamios, depuració, traducció, distribució en dos passos, descàrrega de components i eina de línia d'ordres per a llocs web; vegeu [Documentació de la línia d'ordres](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): compilador d'arbrats sintàctics de `$i18n`, escanner de dependències i validador de paquets lingüístics `.nt`
- [@webc.site/pugc](../../pkg/pugc/): compilador de plantilles isomòrfiques de Pug, genera HTML de servidor i mòduls de DOM incrementals del costat del navegador
- [@webc.site/rsbuild](../../pkg/rsbuild/): plaquet de [Rsbuild](https://rsbuild.dev/) que integra validació de Stylus, generador d'arrencada i transformació de compilació de `$i18n`
- [@webc.site/site](../../pkg/site/): motor de llocs web estàtics i de subpaquets multilingües basat en Pug i Markdown; vegeu [Interface de construcció de llocs web](../../pkg/site/i18n/zh/README.md)

Responsabilitats dels directoris:

- `ui/<nom_del_mòdul>/`: tots els mòduls de primer nivell que es poden citar i descarregar independentment; es divideixen en eines de JS pures (nomenació camelCase), estils bàsics (entrada d'efectes secundaris en PascalCase) i components interactius/tipogràfics/3D (PascalCase, amb `demo/` i `i18n/<idioma>/`). Llista completa a [Pàgina de components](../../ui/).
- `site/`: cap de muntatge del lloc web de demostració, munta l'esquelet complet del lloc i les illes interactives basant-se en [site.nt](../../site/site.nt) i plantilles de Pug.

## Especificació de Skill per a intel·ligència artificial

El repositori compartit d'especificacions `webc.skill` recull regles depurades destinades als agents de programació. Tant executar `webc init my-site` com executar `bun i` en un lloc subsidiari (que activa `webc hook install`) clonen o actualitzen en paral·lel els directoris pares `../webc` i `../skill`, i creen automàticament enllaços simbòlics relatius. La llista completa d'especificacions i el flux de col·laboració es troben a [Col·laboració en intel·ligència artificial i especificacions de Skill](./ship/skill.md). Abans de desenvolupar, executeu [`./misc/compList.js`](../../misc/compList.js) al directori arrel de WebC per consultar els components existents.

## Proves i validació

A l'arrel del repositori, executeu `bun test` i `bun run check`, que cobreixen la reescritura de `$i18n` en temps de compilació, l'aïllament de fronteres de dependències, el temps d'execució de components headless, els analitzadors de Markdown/MathML, la construcció de distribució en dos passos i la construcció del lloc web estàtic. Per a l'ús de traducció i desplegament, vegeu [Especificació de multilingüe en temps de compilació i documentació](./guide/i18n.md), [Construcció i desplegament de llocs web estàtics](./ship/deploy.md) i [Documentació de la línia d'ordres](../../pkg/cli/i18n/zh/README.md).
