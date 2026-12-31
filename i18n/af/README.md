# WebC · Raamkomponentraamwerk

’n Uiterste minimalistiese, raamwerklose funksionele webkomponentstelsel en multitaal-statisiese webwerfbouketting.

Elke modul se bronkode, style, multitaaltermine en voorskou-toegangspunte word in ’n onafhanklike gids geplaas; dit kan as ’n oorspronklike ESM-produk met nul npm-afhanklikhede gebou word, wat direk afgelaai en aangepas of via ’n aanlyn adres ingevoer kan word.

Die kompilator gebruik [Yuku](https://www.npmjs.com/package/yuku) om `$i18n`-oproepre te identifiseer en te herskryf. Tydens ontwikkeling word woorde volgens sleutels opgesoek; tydens vrystelling word hulle volgens indeks opgesoek. Wanneer die taal gewissel word, word die koppelvlak-teks op die plek vernuwe.

## Vinnige begin

Installeer die globale opdragreëlinstrument (installeer eers [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Initialiseer die webwerf, skep komponente, kyk lokaal vooraf, voer openbare komponente na gelang van behoeftes in en bou die statiese webwerf:

```sh
# Inisialiseer 'n nuwe webwerf in die werksruimtegids (kloon/vernuw webc en skill gelyktydig en skep outomaties simboolskakels)
webc init my-site

# Skep ’n nuwe komponent-skeletkrag
webc new Alert

# Begin die demonstrasiewebwerf of enkelkomponentvoorskou (besoek http://127.0.0.1:3000)
webc dev
webc dev Copy

# Laai openbare komponente en hul afhanklikhede af na ext/webc (sonder om package.json te verander)
webc add Copy Toast

# Bou ’n onafhanklike komponentpakket in twee stappe (dist/dl: bronkode vir aflaai; dist/pub: aanlyn invoer en npm-pakket)
webc dl
webc pub

# Bou en kyk die statiese webwerf vooraf
webc site --preview
```

Jy kan ook die produk van die tweede boustap direk in die blaaier of voorkantkode invoer (slegs-stylkomponente word slegs vir hul newe-effekte ingevoer):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Wanneer binne die WebC-bronkode-repository ontwikkel word:

```sh
bun i
bun dev
bun test
```

## Dokumentasienavigasie

Vinnige begin:

- [Skep en ontwikkel ’n webwerf](./start/init.md): installeer die instrument, initialiseer die webwerf, gidsverantwoordelikhede en plaaslike ontwikkelingsopdragte
- [Webwerfkonfigurasie en dokumentasie-organisasie](./start/site.md): `site.nt`-roetes, groepering met `index.nt` en `name.md` asook sjabloon-oorheersing
- [Komponenthergebruik en sagtekoppelingsbestuur](./start/add.md): gebruik `webc add` om openbare komponente met sagtekoppelings te hergebruik en afhanklikhede oor te dra

Komponentontwikkeling:

- [Komponentontwikkelingsproses](./guide/dev.md): vierlaag-hergebruikargitektuur, skeppingsraamwerk, logikaskepping en aanvaaringsproses
- [Styl- en naatlose ontwerpnorm](./guide/styl.md): die `Lg`/`Bg`/`Btn`-basissisteem, klassenaamkonflikvermyding en vloeibareglasnorm
- [Demonstrasieskryf- en afwerkingsgids](./guide/demo.md): voorskou sonder agterkant, multitaal na gelang van behoeftes, warmopdatering en blaaier-afwerkingslys
- [Multitaal tydens kompilering en dokumentasienorm](./guide/i18n.md): termformaat, `$i18n`-makro, opdatering van dinamiese databronne en outomatiese vertaling met `webc tran`
- [Komponentbladsye](../../ui/): kyk na al die reeds vrystellde modules en interaktiewe demonstrasies in werklike tyd

Bou en samewerking:

- [Komponentverspreiding in twee stappe en aanlyn invoer](./ship/pack.md): `webc dl`, `webc pub`, aanlyn-URL-invoer en onafhanklike termkompilering
- [Statisiese webwerfbou en -uitrol](./ship/deploy.md): die drie modusse `page`, `s3` en `app`, indeksgenerering en voorafgaande invoerkontroles
- [Kunstmatige-intelligensiesamewerking en Skill-norm](./ship/skill.md): outomatiese integrasie van `webc.skill`, normlys en geslote samewerkingslus

## Pakketstruktuur en gidse

- [@webc.site/3d](../../pkg/3d/): WGSL-skaduerkompresor, Rspack-laaier en WebGPU-verifikasietool; sien die [driedimensionele hulpmiddeldokumentasie](../../pkg/3d/i18n/zh/README.md) vir besonderhede
- [@webc.site/cli](../../pkg/cli/): skeppingsraamwerk, afwerking, vertaling, tweestapverspreiding, komponentaflaai en opdragreël vir webwerfbou; sien die [opdragreëldokumentasie](../../pkg/cli/i18n/zh/README.md) vir besonderhede
- [@webc.site/compile](../../pkg/compile/): `$i18n`-sinboomkompilator, afhanklikheidsskanner en `.nt`-taalpakketaanvaller
- [@webc.site/pugc](../../pkg/pugc/): isomorfe Pug-sjabloonkompilator wat bedienerkant-HTML en blaaierkant-incrementele-DOM-modules genereer
- [@webc.site/rsbuild](../../pkg/rsbuild/): ’n [Rsbuild](https://rsbuild.dev/)-inprop wat Stylus-verifikasie, aanvangsgenerator en `$i18n`-kompileringsomskakeling integreer
- [@webc.site/site](../../pkg/site/): ’n statiese webwerf- en multitaalsubpakketaanjin gebaseer op Pug en Markdown; sien die [webwerfbou-interfaces](../../pkg/site/i18n/zh/README.md) vir besonderhede

Gidsverantwoordelikhede:

- `ui/<moduulnaam>/`: alle eersterangsmodules wat onafhanklik aangehaal en afgelaai kan word, verdeel in suiwer JS-hulpmiddels (kleinkamelnaam), basiese style (grootkamelnaam, suiwer-styl-newe-effek-toegangspunte) en interaktiewe/indeling/driedimensionele komponente (grootkamelnaam, met `demo/` en `i18n/<taal>/`). Die volledige lys is beskikbaar op die [komponentbladsye](../../ui/).
- `site/`: die demonstrasiewerf se saamstellingslaag, wat op [site.nt](../../site/site.nt) en Pug-sjablone gebaseer is om die hele webwerf se raamwerk en interaktiewe eilande saam te stel.

## Skill-norm vir kunstmatige intelligensie

Die gedeelde standaardrepo `webc.skill` bevat verfynde reëls vir programmeeragente. Of jy `webc init my-site` uitvoer of `bun i` in 'n afstammingswerf laat loop (wat `webc hook install` aktiveer), word die ouergids `../webc` en `../skill` gelyktydig gekloon of opgedateer, en relatiewe sagte skakels word outomaties geskep. Vir die volledige lys van standaarde en die samewerkingsvloei, sien [Kunstige intelligensie-samewerking en Skill-standaarde](./ship/skill.md). Voordat jy met ontwikkeling begin, voer [`./misc/compList.js`](../../misc/compList.js) in die WebC-wortelgids uit om die bestaande komponente te besigtig.

## Toetsing en verifikasie

Voer `bun test` en `bun run check` in die repository se wortelgids uit; dit dek `$i18n`-herskrywing tydens kompilering, isolasie van afhanklikheidsgrense, die tydsbestuur van koplose komponente, Markdown/MathML-ontleders, tweestapverspreidingsbou en statiese webwerfbou. Vir vertaling en uitrolgebruik, sien onderskeidelik [Multitaal tydens kompilering en dokumentasienorm](./guide/i18n.md), [Statisiese webwerfbou en -uitrol](./ship/deploy.md) en die [opdragreëldokumentasie](../../pkg/cli/i18n/zh/README.md).
