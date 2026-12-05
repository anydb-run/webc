# webc

'n Raamlose funksionele komponentestelsel en bou-toolketting oor Web en Lynx.

Elke komponent stoor bronkode, styl, meertalige inskrywings en voorskou-ingang in 'n onafhanklike gids; die boufase ondersteun uitvoer van inheemse ESM-produkte sonder npm-afhanklikhede, wat direk gelaai en gewysig kan word of via 'n aanlyn-URL met `import` ingevoeg kan word.

Gebaseer op [oxc-parser](https://www.npmjs.com/package/oxc-parser) word op compile-tyd `$i18n`-aanroepe omgeskryf na taalpakkie-toegang deur posisionele indeks, en die koppelvlak-teks word op die plek vernuif by taalwissel sonder om die bladsy te herlaai.

Tydens ontwikkeling word inskrywings op aanvraag per komponent gelaai met ondersteuning vir warm opdatering; onafhanklike publiseerpakkette laai ooreenstemmende tale op aanvraag per komponent; 'n volledige webwerf-bou voeg dan per taal saam na inhoud-hash-lêers, wat opsioneel na objekstoor opgelai kan word of na 'n plaaslike gids geskryf word.

## Installesie

Installeer die opdragtelyn-klieglobaal (moet eers [Bun](https://bun.sh/) installeer):

```sh
bun i -g @webc.site/cli
```

## Gebruik

Skep 'n komponent, begin die vertoonwebwerf-voorskou, twee-stap bou van onafhanklike komponentpakkette en laai af na die verbruikerprojek:

```sh
# Skep 'n nuwe komponent-geraamte
webc new Alert

# Begin alle-komponente vertoonwebwerf-voorskou
webc dev

# Begin enkel-komponent geïsoleerde ontfouting (opsioneel Lynx-ontfoutingstroom aktieveer)
webc dev Copy --lynx

# Eerste stap: Bou leesbare, sonder npm-afhanklikhede laaibare komponent na dist/dl
webc dl

# Tweede stap: Bou twee-laag pakkette (aanlyn-URL-verwysing en npm-publisering) van dist/dl na dist/pub
webc pub

# Laai komponent en sy afhanklikhede sonder npm van 'n CDN of plaaslike gids af na src/ui (sonder om package.json te verander)
webc add Copy Toast -o src/ui

# Bou volledige webwerf-produksieresse en inhoud-hash-taalpakkies
webc build --target all
```

Kan ook direk in die blaaier of voorpuntkode via 'n aanlyn-URL die tweede-stap bouproduksie invoer:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Pakketstruuktuur

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): Opdragtelyn-klieg, integreer geraamte, ontfouting, vertaling, twee-stap bou, sonder npm laai en volledige webwerf-verpakkingsworkflow
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): `$i18n` abstrakte sintaksboom-kompilator, invoer-afhanklikheid-skanner en `.nt` taalpakkie-kompilasiemasser
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): Meertalige toestandbestuur, globale tussen-instanse bus, tussen-bladsy-bydraai en tweedelige loop-tyd-laaiër
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): Eenheidige Web en [Lynx](https://lynxjs.org/) boukonfigurasie se [Rsbuild](https://rsbuild.dev/) inpluig en vertoonwebwerf-middelware
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): Blaaier-inheems knooppuntoperasies, styl-invoeging, gebeurtenis-binding, knipbord en virtuele rolbalk prymities
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): Gebaseer op Lynx Element PAPI tweedelige geligte knooppuntprymities en hoof- en agtergronddraadse brug
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): Minimaal suiwer-funksie reaktiewe waarde-kontenier en afgeleide abonement-prymities

## Komponent-gids

Elke komponent is onder `ui/<komponentnaam>/` geleë, self-bevattend alle loop-tyd- en dokumentasiebronne:

- `_.js`: Komponent-hoofingang, exporteer koppel-funksie `(dom, ...args) => unmount`
- `_.styl`: [Stylus](https://stylus-lang.com/) styl, geskryf onder die komponent se wortel-klassenaam-bereik, sonder tussenkomponent `@import`
- `i18n/<taal>/_.nt`: Enkel-laag plat sleutel-waarde inskrywings, ondersteun [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) sjabloon-interpolasie
- `i18n/<taal>/README.md`: Komponent-beskrywingsdokument, eerste-lyn titel gebruik vir vertoonwebwerf indeks-opsomming
- `demo/`: Onafhanklike voorskou-ingang, outomaties genegeer tydens onafhanklike laaipak-bou

## Ingeboude komponente

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): Houerkaart met etiket en meer-ry beskrywing
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): Een-knop kopiër knoppie, met toestand-aanwysing en outomatiese herstel
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): Neergooi-taalkeuser
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): Kruis-platvorm aangepaste sweefende rolbalk houer
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): Toestand-wissel flier-paneel
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): Bovenkant ligte kennisgewing, ondersteun outomatiese sluiting, reeksvervanging en druk Esc om te sluit

## Vertalingkonfigurasie

Wanneer `webc tran` uitgevoer word of `--tran` in die bouopdrag oorhandig word, word `.nt` inskrywings en dokumentasie deur middel van [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vertaal.

Opkrag-wortelgids `i18n.nt` voorbeeld:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Wildkarakterpatroon vir die vertaalte gids
- `from`: Bron-taalkode
- `to`: Doel-taalkodelys, as weggelaat vertaal na alle ingeboude doeltale van die gereedskap

Sien die [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli) dokumentasie vir elkeen se subpak-interfaces en die volledige opdragtelyn-parameterlys.
