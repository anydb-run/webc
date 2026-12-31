# @webc.site/cli

Die `webc`-opdragsreel-instrument, verantwoordelik vir komponent-skeletopbou, warm-herlaadjouting, tweestap onafhanklike Web-komponentbou, Git- en relatiewe-pad-simboolkoppel-gesinkomponentsinkronisering, multitaal-vertalingkompilering en statiese vertoonwerf-opbou.

Die bouskrip gebruik die stasionterkante deur middel van `@webc.site/site`. Die projekkontrolekonfigurasie word ingevoer vanaf `@webc.site/cli/knip.js`.

## Installasie

Installeer die globale opdraglyninstrument (vereis eers [Bun](https://bun.sh/) te installeer):

```sh
bun i -g @webc.site/cli
```

## Gebruik

Skep en voorskou 'n enkele komponent of 'n volledige demonstrasiewerf:

```sh
# Genereer komponent, styl, terme en demonstrasietemplate onder ui/Alert
webc new Alert

# Begin die volledige biblioteek-demonstrasiewerf-ontwikkelingsserver
webc dev

# Begin die ontfoutingsbediener vir 'n enkele komponent
webc dev Copy
```

Bou onafhanklike komponente in twee stappe, of sinkroniseer simboolkoppelkomponente van die ouer-map se `webc`-hulpbron.

```sh
# Eerste stap: kompileer ui/ na leesbare, aflaaibare komponente met relatiewe paaie en behoud van die nodige eksterne afhanklikhede (dist/dl)
webc dl

# Stap twee: Genereer vir CDN/npm-publikasie gecomprimeerde en online-URL-impoarteerbare produkte vanaf dist/dl (dist/pub)
webc pub

# Kloon of werk ../webc in die ouer-map op, skandeer projekverwysings en koppel komponente en hul transitiewe afhanklikhede met simboolkoppels na ext/webc
webc add

# Koppel spesifieke komponente eksplisiet met simboolkoppels, of slaan git pull oor om die plaaslike hulpbron te hergebruik
webc add Copy --no-pull
```

Vertaal en bou 'n vertoonste of talepakket:

```sh
# Verifieer .nt-sintaks en voer inkriementale vertaling uit via @i18n.site/sdk
webc tran

# Kompileer slegs die taalpakket na dist/i18n
webc i18n

# Bou en voorskou die statiese stasion
webc site --preview
```

## Opdraglynargumente

### Skep die stasion

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Gebruik `--local /path/to/webc` om die plaaslike hulpmiddelpakket te koppel. Komponente word as sagte skakels vanaf dieselfde bronkode gekoppel; wanneer aflyn, voer `bun run add --no-pull` uit. Voeg `ui` by `--pages` wanneer 'n komponentlys en besonderhedeblaaie benodig word. Nuwe komponente is standaard konsepte en kan eers met `webc dev Alert` onfouting ondergaan.

### `new <name>`

Die eerste letter bepaal die skelettipe. Bestaande gese word nie oorskryf nie.

- `webc new motionCurve` gebruik camelCase-benoeming en genereer 'n suiwer skrip-invoerpunt `_.js` en 'n `i18n/<from>/README.md` met 'n uitgestelde vrystelling.
- `webc new Alert` gebruik PascalCase-benoeming en genereer 'n komponent-invoer, style, dokumentasie, komponent-inskrywing en 'n onafhanklike demo.

- `<name>`: vereiste posisieparameter, komponentnaam
- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--from`: brontaal; gebruik by verstek die werf se `from`, en indien nie gekonfigureer nie, gebruik `zh`.
- `--cat`：skryf die kategorie-naam na `site/compGroup.js`. Standaard word kamelkas-hulpmiddels by `cat_js` ingedeel en Paskamelkas-komponente by `cat_ui`. `.api`-aanpassers volg die komponent met dieselfde naam.

### `check`

`webc check` en die commit-haak deel dieselfde styl-eenhede, kodestandaarde, komponentafhanklikhede, sagte skakels en Knip-ondersoeke. Die komponentvertoningswebwerf sal ondersoek of openbare komponente en hul demonstrasies op konsepweergawes staatmaak. Wanneer komponente geskep of nagegaan word, word die `GROUP_LI`-array in `site/compGroup.js` ingelees; name in kommentaar word nie as geregistreer beskou nie.

- `import-cycle` lys die geslote lusse wat deur statiese invoere en heruitvoere gevorm word. Dinamiese invoere, `require`-aanroepe en hulpbronne wat volgens hul oorspronklike naam of adres ingelees word, word nie by die beoordeling betrek nie.
- `import-layer` dui verwysings oor laaggrense heen aan. Komponente mag nie na die webwerf, agterkant of bouhulpmiddels verwys nie; die webwerf mag nie direk na die agterkant verwys nie; en hulpmiddelpakke mag nie na die webwerfprojek of agterkant verwys nie. Dinamiese invoere moet ook aan hierdie grense voldoen.

Die projekwortelkatalogus se `knip.config.js` voer die gedeelde konfigurasie in vanuit `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` registreer die werklik bestaande bou-insette en die uitsigte wat deur roetes geaktiveer word. Knip identifiseer toetse deur middel van `bun test` in `package.json`. Eers nadat komponentvertoning geaktiveer is, word komponente en demonstrasie-insette as afsonderlike modules gelys. Hulpfunksies moet steeds werklike aanroeiers hê.

### `dev [comp]`

Begin die geïsoleerde onfouting van 'n enkele komponent of die ontwikkelingsbediener vir die vertoningsstasion. Wanneer `--from` nie oorgedra word nie, word die stasion se brontaal gebruik; 'n onafhanklike komponentbiblioteek gebruik standaard `zh`.

- `[comp]`: kiesbare komponentnaam, begin die volledige webwerf-demonstrasiediens wanneer weggelaat
- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--site-dir`: demonstrasiewerf-bronkode-map, verstek `site`
- `--conf, -c`: webwerf-konfigurasielêerpas, leeskonsiglik by verstek `<site-dir>/site.nt`
- `--from`: brontaal; gebruik by verstek die werf se `from`, en indien nie gekonfigureer nie, gebruik `zh`.
- `--port`: Web-ontfoutingspoort, verstek `3000`
- `--host`: luistergasheer-adres, verstek `127.0.0.1`

### `dl`

Bepaal die vrystellingsstatus volgens die bron-taal se `i18n/<from>/README.md`. Komponente met `publish: false` word nie by die aflaai-pakket ingesluit nie. Wanneer 'n openbare komponent regstreeks of onregstreeks van 'n konsep afhang, gee die opdrag 'n fout voor die uitvoer-katalogus skoongemaak word en lys die afhanklikheidsketting.

Kompileer vrystelbare komponente na 'n leesbare, onafhanklike ESM-katalogus wat noodsaaklike eksterne afhanklikhede behou (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, die gedeelde runtime `_/` en `manifest.json`).

- `--ui-dir`: komponentbiblioteek-wortelmap, verstek `ui`
- `--from`: brontaal; gebruik by verstek die werf se `from`, en indien nie gekonfigureer nie, gebruik `zh`.
- `--out`: uitvoermap, verstek `dist/dl`
- `--tran`: voer `tran`-inkriementale vertaling uit voor bou, verstek `false`

### `pub`

Lees die aflaai-pakket volgens die lêernaam en opsomming in `dl/manifest.json` en ignoreer lêers buite die manifest. Staak indien 'n lêer ontbreek, die pad ongeldig is of die opsomming nie ooreenstem nie. Genereer 'n tweelaag-vrystellingspakket met 'n wortelkatalogus wat gecomprimeerde `<Comp>.js` bevat (inline CSS, herhalingsvrye opsplitsing van `svg/<hash>.js` en enkelkomponent-katalogus `i18n/<Comp>/<lang>.js`) asook die `dl/`-subkatalogus.

- `--dl`: eerste stap-boutekenmap, verstek `dist/dl`
- `--out`: publikasiepak-uitvoermap, verstek `dist/pub`
- `--name`: gegenereerde `package.json`-paknaam, verstek `@webc.site/ui`
- `--ver`: spesifiseer die pakweergawe, lees die huidige werkmap se `package.json` wanneer weggelaat of val terug op `0.1.0`

### `add [comp..]`

Kloon of haal die `webc`-bewaarplek outomaties op in die gasheersprojek se ouerkatalogus (verstek `../webc`), skandeer die projek se bronkode, gekonfigureerde style en geaktiveerde ingeboude uitsigte, en skakel die benodigde komponente en hul oorgedra afhanklikhede met relatiewe paaie in die `ext`-katalogus van `site.nt`. Dieselfde stel insette word gebruik wanneer sagte skakels skoongemaak word. Die ophaal word oorgeslaan wanneer daar ongestaaide veranderings in die werkruimte is. ’n Mislukte ophaal veroorsaak ’n fout; `--no-pull` kan gebruik word om uitdruklik die plaaslike kopie te kies.

- `[comp..]`: Verkiesbare posisieparameter; word weggelaat, word projekverwysings outomaties gescandeer; word opgee, word simboolkoppels geskep vir die gegewe komponente en hul transitiewe afhanklikhede
- `--ext, --out`: teikengids; oorskryf die werf se `ext`, en indien nie gekonfigureer nie, gebruik `ext/webc`.
- `--from`: Gee 'n plaaslike `ui`-map direk op, slaan `git clone` en `git pull` oor
- `--repo`: Die Git-hulpbronadres wat gebruik word om `webc` te kloon, standaard `https://atomgit.com/anydb/webc.git`
- `--site-dir`: Gebruik om werfkonfigurasie en ingangmap met geaktiveerde ingeboude aansigte te skandeer, standaard `site`
- `--pull` / `--no-pull`: Of `git pull` uitgevoer word wanneer die ouer-map reeds 'n `webc`-hulpbron bevat, standaard `true`
- `--list`: Lis die simboolgeoppelde komponente en statusse
- `--check`: Kontroleer of daar hangende, foute of konflikte simboolkoppels is; eindig met 'n nie-nul status by abnormiteit
- `--prune`: Maak simboolkoppels op wat nie meer deur projekbronkode of transitiewe afhanklikhede verwys word nie

Multitaal komponente is via relatiewe importe afhanklik van `$i18n/_.js`. `webc dl` kompileer die komponentingang, die hulp-JS-module wat die ingang verwys, en die `$i18n`-makro in `default.js`. `webc add` koppel outomaties hierdie module en sy transitiewe afhanklikhede; gebruik `webc add '$i18n'` om dit apart te koppel; na publikasie na CDN is die ooreenstemmend `default.js`-ekwivalent `$i18n.js`.

### `site [mode]`

Kies 'n boumodus met `webc site app`, `webc site page` of `webc site s3`. Indien weggelaat, word `page` gebou. Binne die argief kan `bun site` `webc site` vervang.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` is geskik vir mobiele WebView. Die toegangspunt gebruik roetes in die vorm `#/zh/doc/dev`. Al die bladsydata, demonstrasies, inskrywings en kodeafhanklikhede word in een JS-lêer ingebed. Styl word binne die pakket ingebed en stelselskrifte word gebruik. Die sake-koppelvlakke word steeds deur die toepassing verskaf.
- `page` ontplooi die hele `page/`-katalogus na die webwerf se wortelkatalogus. Die bediener moet `/zh/doc/dev` na `/zh/doc/dev.html` mapp. Interne skakels laai JSON na gelang van die behoefte. 404, RSS, die webwerfkaart en ikone word behou. Die `/c/`-komponentpakket word slegs gegenereer wanneer komponentvertoning ingeskakel is en daar vrystelbare komponente bestaan.
- `s3` word slegs in die geheue gebou. Die resinsiedomein verskaf gehas-hulpmiddels en die `<hash>.md`-inhoud; die hoofwebwerf verskaf webblaaie, 'n indeks en 'n sitewys. Die resinsiedomein moet kruisdomeine-lees vir die hoofwebwerf toelaat. Die tuisblad gebruik `index.html`; ander blaaie gebruik direk objeksklues soos `zh`, `zh/doc/dev` ens. Ou skakels na `/zh/` word met 'n 301-omleiding na `/zh` hergelei, met behoud van queryparameters.

Beide aanlyn-modusse publiseer [llms.txt](https://llmstxt.org/) en `sitemap.xml` in die webwerf se wortelgids. Die model kies 'n taal uit `/llms.txt`, en soek dan die ooreenkomende Markdown-hoofstuk in `/zh/llms.txt` op. Soekenjins hoef slegs `/sitemap.xml` in te dien, wat die gzip-fragmente vir elke taal oplys. Die hoofstukadres vir `page` het die vorm `/zh/doc/dev.md`; die hoofstukadres vir `s3` word saamgestel uit `s3.prefix` en die lêernaam. Verseker asseblief dat die hoofstuk publiek gelees kan word.

Skryf die publikasie-instellings na `site/site.nt`, waarin `url` gebruik word om kanonieke adresse en absolute skakels in die indeks te genereer.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` spesifiseer die uitvoerwortelmap vir `page` en `app`. `from` spesifiseer die bronstaal wat gebruik word by blaaie-inskandering en vertaling.
- `lang.default` is die taal wat gebruik word wanneer die besoeker se taal nie ooreenstem nie, verstel is `en`, en moet 'n taal wees wat deur die webwerf ondersteun word; `lang.order` bepaal die voorkeurregeling van die taalmenu.
- Wanneer vertalings van gepubliseerde blaaie ontbreek, leeg is of as konsep gemerk is, lys die bouproses alle ontbrekende items in een gang en bewaar die vorige publikasiedirectory.
- `page.prefix` spesifiseer die hulpbronpad, met `/a/` as verstek. Wanneer dit na `/static/` verander word, word hulpbronne ook na `page/static/` geskryf.
- Vul `s3.prefix` in met die afsonderlike hulpbron-domein en pad. Vervang die voorbeelddomein voordat u vrystel. Stel `s3.extensionless` op `false` om die oorspronklike uitbreidings van verskillende lêertipes te behou.
- `page` kan `cdn_out` instel om 'n afsonderlike uitvoer-katalogus vir hulpbronne aan te dui. Die uitvoer-katalogus word relatief tot die werkskatalogus ontleed. Gebruik 'n toegewyde katalogus; ná 'n suksesvolle bouproses word dit geheel en al vervang.
- Wanneer `tran: true` op die hoogste vlak ingestel word, word inkrementele vertaling voor die plaaslike opbou uitgevoer. S3-modus lees slegs bestaande vertalings.

`publish.js` en `site.nt` is in dieselfde gids en word by die bouproses gelaai. Die onderstaande voorbeeld laat Page die afhanklikhede bundel en S3 'n spesifieke weergawe van `lang` van jsDelivr laai. As Page dieselfde toewysing gebruik, voeg `page: { importmap }` by die geëksporteerde objek.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Sleutels in `importmap` kan modules presies ooreenstem, of pakketvoorvoegsels wat met `/` eindig kan gebruik word om subpaaie ooreen te stem. Die waarde van 'n voorvoegseltoewysing moet ook met `/` eindig. Indien geen toewysing opgegee word nie, word plaaslike afhanklikhede ingepak. App pak altyd afhanklikhede in.
- Stel `s3.publish(assets, pages)` in in `publish.js`. Die bouer versamel die volledige lys in geheue en wag totdat die publikasie-terugroep voltooi is. Beide groepe voorwerpe gebruik 'n padnaam as sleutel en `[Buffer, MIME-tipe]` as waarde. As geen terugroep ingestel is nie, word slegs gebou.
- S3 genereer en komprimeer HTML per taal. Bladsye laai styl, import-map en applikasieskripte via die vaste `/B.js`. Meertalige skakels word in die sitokaart geskryf.
- By publikasie word `Content-Type` volgens objekstipe ingestel. Laai eers die gehashde bronne op. By die eerste aansluiting: skryf eers `B.js`, dan die gewone blaaie en die tuisblad. In latere publikasies word `B.js` na die tuisblad omgeskakel. Stel `Cache-Control: no-store` vir `/B.js` in, en laat die CDN en dienstwerkersdraad die stoor oorslaan.
- `webc site s3 --preview` verskaf bladsye en statiese hulpbronne direk uit geheue en skuif die publikasie-terugroep oor. Behalwe die wortelpad word adresse met 'n skuinsstreep aan die einde met 'n 301-oorgang na die ooreenstemmende adres sonder skuinsstreep omgelei, en queryparameters word behou.
- Die hulpbronnaam word bepaal deur die hash van die finale inhoud. Die bouer verwerk eers die verwysde lêers, herskryf dan die verwysings en bereken die hash van die oorkoepelende lêer. Indien 'n lus deur die verwerking van blokke ontstaan, misluk die bouproses en word die verwysingsketting gelys.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` of `-c` spesifiseer die sitekonfigurasie-lêer; standaard word `site/site.nt` gelees.
- `--preview` start ná die bouproses 'n voorskou-diens. Die luisteradres word deur `preview.host` en `preview.port` bepaal.

### `i18n`

Formele bou filter plaaslike en eksterne komponente volgens die brontaalbeskrywings; konsepte word ook uitgesluit wanneer die projekwortelkatalogus geskandeer word. Dit gee ’n fout as ’n konsepkatalogus uitdruklik aangedui word. Die ontwikkelingswoordeboek mag konsepte bevat, maar kan nie opgelaai word nie. Die opdrag se uitvoertaal en lêernaamtoewysing.

- `--dir`: skandeermap-reeks, verstek `['ui']`
- `--from`: brontaal; gebruik by verstek die werf se `from`, en indien nie gekonfigureer nie, gebruik `zh`.
- `--mode`: kompilasiemodus; ondersteun `prod`, `comp` en `dev`, met `prod` as verstek.
- `--suffix`: produksiepak-lêersnaamsuffiks, wanneer op 'n leë string gestel, output naakte hashingnaam, verstek `.js`
- `--out`: Plaaslike uitvoer-katalogus; standaard `.cache/i18n` in ontwikkelingsmodus, en `dist/i18n` in ander modusse
- `--s3`: laai produksietaalpakkette op na objek-opberging en skryf teruggegewe skakels in `lang_map`, verstek `false`
- `--tran`: roep `tran` aan om terme te vertaal voor kompilering, verstek `false`
- `--include-demo`: of terme onder die `demo`-map in te sluit, verstek `false`

### `tran`

Gebruik eers [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) om enkellaag `.nt`-sintaks en interpolasielaes te verifieer, en roep dan [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) aan om terme en dokumentasie te vertaal.

- `--dir`: te-vertaal map-reeks, wanneer leeg en `i18n.nt` bestaan, voer uit volgens konfigurasielêer-reëls
- `-c, --conf`: spesifiseer taakkonfigurasielêer-pad
- `--from`: brontaalkode, verstek `zh`
- `-t, --to`: spesifiseer teikentaalkode-reeks, ondersteun komma-geskeie of herhaalde parameteroordrag
- `--api-conf`: model-koppelvlak-konfigurasielêer-pad (verstek lees `I18N_API_CONF` of stelselkonfigurasie-map `i18n.site/api.nt`)
- `-j, --jobs`: globale vertalingskonkurrensie-beperking
- `--theirs`: wanneer Git-konflikmarke bestaan, gun die inbringkant voorrang, verstek `false`
- `--purge`: maak die teikenmap-vertaalkas leeg en tree uit, versoek nie die vertaaling-API nie, verstek `false`
- `--check`: voer `.nt`-struktuurverifikasie uit voor vertaling, kan met `--no-check` oorgeslaan word, verstek `true`
- `--plain`: geforceerde per-lyn vertalingsvordering-uitvoer, verstek verfris outomaties die vorderingsbalk in die terminal, verstek `false`
- `--quiet`: deaktiveer reëltijd-vertalingsvordering-uitvoer, verstek `false`
- `--retry`：Aantal outomatiese hervattingrondes vir omtaling wanneer sommige lêers misluk, standaard `3`

## Konfigurasielêers

### Vertaallys-konfigurasie `i18n.nt`

Wanneer `webc tran` uitgevoer word sonder `--dir` gespesifiseer, soek `i18n.nt` in die werkmap:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: te-skanseer `i18n`-map-pad of wyldkaartpatroon
- `from`: brontaalkode
- `to`: teikentaalkodelys, wanneer weggelaat word na alle ondersteunde tale vertaal

Model-koppelvlak-konfigurasie `api.nt`, termlys `i18n.term.nt` en vertaalkas-meganisme word uniform bestuur deur [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Objek-opberging-oplaai-omgewingsveranderlikes

Wanneer `webc i18n --s3` uitgevoer word, word taalpakkette volgens die inhouds-hash met behulp van [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) opgelaai. Gebruik `--suffix` om te bepaal of die data na 'n objek met 'n uitbreiding of na 'n objek sonder 'n uitbreiding geskryf word.
