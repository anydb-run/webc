# @webc.site/cli

Offer llinell-argymhell `webc`, yn gyfrifol am gynhyrchu sgraffaeth cydrannau, diffu diweddaru poeth, adeiladu cydrannau gwe annibynnol mewn dwy gam, cydweddu cydrannau seiliedig ar Git a dolenni symbolig llwybr perthynol, cyfansoddi cyfieithiad llawieithog a adeiladu safon statig arddangos.

Mae scriptiau adeiladu yn defnyddio rhyngwyneb y safle drwy `@webc.site/site`. Mae config archwilio'r prosiect yn cael ei fewnosod o `@webc.site/cli/knip.js`.

## Gosod

Gosod yr offer gorchymyn llin cyffredinol (mae angen gosod [Bun](https://bun.sh/) yn gyntaf):

```sh
bun i -g @webc.site/cli
```

## Defnyddio

Creu a rhagolwg cydran unigol neu safle dangos cyflawn:

```sh
# Cynhyrchu crafft cydran, arddulliau, eitemau geiriadol a themplate arddangos o dan `ui/Alert`
webc new Alert

# Dechrau gweinydd datblygu safle dangos y llyfrgell gyfan
webc dev

# Dechrau gweinydd prawf ar gyfer un elfen
webc dev Copy
```

Adeiladu mewn dwy gam gydrannau annibynnol, neu gydweddu cydrannau dolennyn symbolig o fron y repôt `webc` llwybr rhieni.

```sh
# Cam cyntaf: cyfreithloni `ui/` yn gydrannau llwythadwy (dist/dl) sy'n ddaraddadwy, defnyddio llwybrau cysylltiedig, ac yn cadw ddibyniadau allanol angenrheidiol
webc dl

# Cam ail: o dist/dl, cynhyrchu cynnyrch cywasgedig a gallu i'w fewnosod ar-lein drwy URL ar gyfer cyhoeddi ar CDN/npm (dist/pub)
webc pub

# Chloino neu ddiweddaru `../webc` yn y llwybr rhieni, sganïo cyfeiriadau'r prosiect a chysylltu cydrannau a'u dibyniaethau trosglwyddol â dolenni symbolig i `ext/webc`
webc add

# Cysylltu cydrannau penodol yn ddefnyddiol, neu anwybyddu `git pull` i aildefnyddio'r repôt lleol
webc add Copy --no-pull
```

Cyfieithu ac adeiladu gweinydd arddangos neu becyn iaith:

```sh
# Gwiriado syntax .nt a chynnal cyfieithu cynyddol drwy @i18n.site/sdk
webc tran

# Compilio pecynnau iaith i dist/i18n yn unig
webc i18n

# Adeiladu ac rhagweld y safle statig
webc site --preview
```

## Paramedrau gorchymyn llin

### Crëo safle

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Defnyddiwch `--local /path/to/webc` i gysylltu pecyn offer lleol. Mae cydrannau'n cael eu cysylltu'n meddal o'r un ffynhonnell; pan yn all-lein, rhedwch `bun run add --no-pull`. Ychwanegwch `ui` at `--pages` pan fo angen rhestr o gydrannau a phagau manyleb. Mae cydrannau newydd yn drafodion i ddechrau; gallwch eu haddasu gyntaf â `webc dev Alert`.

### `new <name>`

Mae'r llythyren gyntaf yn penderfynu ar fath y sgraffaell. Ni chofodir cyfeiriadaur presennol.

- `webc new motionCurve` yn defnyddio enwiad camel fach, yn cynhyrchu mewniant sgript glan `_.js` a `i18n/<from>/README.md` gyda chohoeddiad yn cael ei ohirio.
- `webc new Alert` yn defnyddio enwiad Pascal, yn cynhyrchu mewniant cydran, styledd, dogfen esboniadol, termau cydran a dangos annibynnol.

- `<name>`: paramedr safle gorfodol, enw'r cydran
- `--ui-dir`: cyfeiriadur gwreiddiol y llyfrgell cydrannau, rhagosodedig `ui`
- `--from`: iaith ffynhonnell, defnyddir `from` y safle ar sail rhagosodol; os na chaiff ei gosod, defnyddir `zh`
- `--cat`: Ysgrifennir enw categori i `site/compGroup.js`. Yn ddiofyn, neilltuir offer camelCase bach i `cat_js`, a chydrannau PascalCase i `cat_ui`. Mae addaswyr `.api` yn dilyn y cydran â'r un enw.

### `check`

Mae `webc check` a hook cyflwyno yn rhannu unedau arddull, safonau cod, dibyniaethau cydrannau, dolenni simbolig a gwiriadau Knip. Bydd y safle arddangos cydrannau yn gwirio a yw cydrannau cyhoeddus a'u harddangosiadau'n dibynnu ar drafodion. Wrth greu neu wirio cydrannau, darllenir yr array `GROUP_LI` mewn `site/compGroup.js`; nid yw enwau mewn sylwadau yn cael eu cyfrif fel cofrestru.

- Mae `import-cycle` yn rhestru cylchoedd cau a ffurfir gan fewnbwniadau statig ac ailallforiadau. Nid yw mewnbwniadau dynameig, galwadau `require` ac adnoddau a ddarllennir yn ôl eu testun gwreiddiol neu eu cyfeiriad yn cael eu cynnwys yn y penderfyniad.
- Mae `import-layer` yn nodi cyfeiriadau trwy haenau. Ni all cydrannau gyfeirio at y safle, y cefndir na'r offer adeiladu; ni all y safle gyfeirio'n uniongyrchol at y cefndir; ni all pecynnau offer gyfeirio at brosiectau'r safle na'r cefndir. Mae mewnbwniadau dynameig hefyd yn cadw at y ffiniau hyn.

Mae `knip.config.js` yn rhwyd safonol y prosiect yn importio gosodiad cyffredog o `@webc.site/cli/knip.js`. Mae `siteKnip(import.meta.dirname)` yn cofrestru mewnosodion adeiladu sy'n bodoli a golwgau a ganiatoder gan y llwybrau. Mae Knip yn adnabod prawfau drwy `bun test` mewn `package.json`. Dim ond ar ôl galluogi arddangos y cymrychiwn y caiff cymrychiwn a mewnosodion arddangos eu rhestru fel modiwlau annibynnol. Mae angen i ffwythiannau offeryn gael galwfa go iawn.

### `dev [comp]`

Lansio gweinyddwr datblygu ar gyfer rhwyddhau gwallau cydran yn unig neu arddangos safle. Os na channifir `--from`, caiff iaith ffynhonnell y safle ei dilyn; mae llwybr gweinyddu cydrannau annibynnol yn defnyddio `zh` yn y ddelfin.

- `[comp]`: enw cydran ddewisol; os caiff ei hepgor, dechreuir gwasanaeth dangos y safle cyfan
- `--ui-dir`: cyfeiriadur gwreiddiol y llyfrgell cydrannau, rhagosodedig `ui`
- `--site-dir`: cyfeiriadur cod ffynhonnell y safle dangos, rhagosodedig `site`
- `--conf, -c`: llwybr ffeil gosodiad y safle, yn darllen `<site-dir>/site.nt` yn ddiofyn
- `--from`: iaith ffynhonnell, defnyddir `from` y safle ar sail rhagosodol; os na chaiff ei gosod, defnyddir `zh`
- `--port`: porth prawf Web, yn ddiofyn `3000`
- `--host`: cyfeiriad gwesteiwr gwrando, rhagosodedig `127.0.0.1`

### `dl`

Penderfyniwch statiad cyhoeddi drwy `i18n/<from>/README.md` yr iaith ffynhonnell. Nid yw cydrannau gyda `publish: false` yn mynd i mewn i'r pecen lawrlwytho. Pan fo cydrannau cyhoeddus yn dibynnu, yn uniongyrchol neu'n ddiangen, ar drafodion, bydd y gorchymyn yn dangos gwall cyn glanhau'r cyfeiriad allbwn ac yn rhestru'r gadwyn dibyniaeth.

Cyfreithloniwch gydrannau cyhoeddus yn gyfeiriadau ESM annibynnol sy'n daraddadwy ac yn cadw ddibyniadau allanol angenrheidiol (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, runtime cyffredinol `_/` a `manifest.json`).

- `--ui-dir`: cyfeiriadur gwreiddiol y llyfrgell cydrannau, rhagosodedig `ui`
- `--from`: iaith ffynhonnell, defnyddir `from` y safle ar sail rhagosodol; os na chaiff ei gosod, defnyddir `zh`
- `--out`: cyfeiriadur allbynnu, rhagosodedig `dist/dl`
- `--tran`: cynnal cyfieithu cynyddol `tran` cyn yr adeiladu, rhagosodedig `false`

### `pub`

Darllenwch y pecen lawrlwytho yn ôl enw ffeil a digest yn `dl/manifest.json`, rhowch ffeiliau y tu allan i'r rhestr ar waedd. Penderfinwch pan fo ffeil ar goll, llwybr annilys neu digest anghyson. Creu pecen ddau haen gyhoeddi: mae'r cyfeiriad gwreiddiol yn cynnwys `<Comp>.js` gwasgnedig (CSS mewnol, `svg/<hash>.js` wedi'i wahanu a ddiweddaru dwbl, cyfeiriad cydran unigol `i18n/<Comp>/<lang>.js`) a is-gyfeiriad `dl/`.

- `--dl`: cyfeiriadur canlyniad yr adeiladu cam cyntaf, rhagosodedig `dist/dl`
- `--out`: cyfeiriadur allbynnu'r pecyn cyhoeddi, rhagosodedig `dist/pub`
- `--name`: enw'r pecyn `package.json` a gynhyrchir, rhagosodedig `@webc.site/ui`
- `--ver`: nodi rhif fersiwn y pecyn; os caiff ei hepgor, darllenir `package.json` y cyfeiriadur gweithio presennol neu ddefnyddir `0.1.0` fel gwrthdro

### `add [comp..]`

Yn y rhwyd gwreiddiol cartrefol y prosiect cartref, mae'n cloneio neu'n tynnu (fast-forward) y gorsaf `webc` yn awtomatig (rhagosodol `../webc`), yn siâpio cod ffynhonnell y prosiect, dulliau wedi'u gosod a golwgau mewnol a ganiatoder, ac yn creu cysylltiadau meddoll o'r cymrychiwn angenrheidiol a'u dibyniaethau treiddio i'r rhwyd `ext` yn `site.nt` gyda llwybrau cymharol. Pan yn glanhau cysylltiadau meddoll, defnyddir yr un set o fewnosodion. Os oes newidiadau heb eu committio yn yr ardal gwaith, sipesir y tynnu. Os yw'r tynnu yn methu, datblygir gwall; gellir defnyddio `--no-pull` i ddewis copi lleol yn glir.

- `[comp..]`: argymhyn safle dewisol; pan fydd wedi'i olgofnodi, sganïo cyfeiriadau'r prosiect yn awtomatig; pan fydd wedi'i bennu, adeiladu dolenni symbolig ar gyfer y cydran a'i dibyniaethau trosglwyddol a roddwyd
- `--ext, --out`: rhwyd targed, yn gorchuddio `ext` y safle; os na chaiff ei gosod, defnyddir `ext/webc`
- `--from`: pennu llwybr `ui` lleol yn uniongyrchol, anwybyddu `git clone` a `git pull`
- `--repo`: cyfeiriad repôt Git a ddefnyddir pryd cloi `webc`, rhagosbar `https://atomgit.com/anydb/webc.git`
- `--site-dir`: gosodiad safle a llwybr mynedi a ddefnyddir ar gyfer sganïo golygonau mewnol wedi'u hanodi, rhagosbar `site`
- `--pull` / `--no-pull`: a ddylir gweithredu `git pull` pan fydd repôt `webc` eisoes yn bodoli yn y llwybr rhieni, rhagosbar `true`
- `--list`: rhestru cydrannau a ddoleniwyd yn symbolig a'u statws
- `--check`: gwirio a oes dolenni symbolig dŵl, wedi'u trechu neu wrthrychol; gadael gyda statws naill i sero ar anormali
- `--prune`: glanhu dolenni symbolig nad ydynt yn cael eu cyfeirio bellach gan god tarddiadol y prosiect na dibyniaethau trosglwyddol

Bydd cydrannau llawieithog yn dibynnu ar `$i18n/_.js` drwy fewforiad perthynol. Cyfansodda `webc dl` man mewnod y cydran, modiwlaidd JS golygfaol a gyfeirir gan y man mewnod a'r macr `$i18n` yn `default.js`. Cysyllta `webc add` y modwil hwnnw a'i dibyniaethau trosglwyddol yn awtomatig; wrth gysylltu'n annibynnol, defnyddiwch `webc add '$i18n'`; ar ôl cyhoeddï drwy CDN, y ffeil cyfatebol yw `$i18n.js`.

### `site [mode]`

Defnyddiwch `webc site app`, `webc site page` neu `webc site s3` i ddewis modd adeiladu. Pan fo'n cael ei adael ar wahân, adeiladwch `page`. Yn y storfa, gellir defnyddio `bun site` yn lle `webc site`.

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

- `app` yw'r un addas ar gyfer WebView ffon. Mae'r mewnfor yn defnyddio llwybrau yn y ffurf `#/zh/doc/dev`. Caiff data tudalennau, arddangosion, termau geiriadur a dibyniaethau eu casglu i mewn i un JS. Mae arddulliau wedi'u hwchrau gyda'r pecyn, gan ddefnyddio ffonion system. Mae rhyngwynebau busnes eto yn cael eu darparu gan yr ap.
- Mae `page` yn osod y cyfan `page/` i gyfeiriad gwreiddiol y safle. Mae angen i'r gweinyddwr fapio `/zh/doc/dev` at `/zh/doc/dev.html`. Mae gollyngiadau tu mewn i'r safle yn llwytho JSON ar gais. Cynhalia 404, RSS, map safle ac eiconau. Dim ond pan fo arddangos cydrannau wedi'i gollwng a bod cydrannau cyhoeddus presennol y caiff `c/` pecynnau cydrannau ei chreu.
- `s3` mae'n cael ei adeiladu yn unig mewn cof. Mae domen adnoddau yn darparu adnoddau hash a chynnwys `<hash>.md`, ac mae'r prif wefan yn darparu tudalennau gwe, index a map safle. Mae angen i'r domen adnoddau ganiatáu darllen croes-dolen gan y prif wefan. Mae'r dudalen flaen yn defnyddio `index.html`, ac mae tudalennau eraill yn defnyddio allweddau gwrthrych fel `zh` a `zh/doc/dev` yn uniongyrchol. Mae dolen hen `/zh/` yn ailgyfeirio 301 i `/zh`, gan gadw paramedrau ymchwilio.

Bydd y ddau fodd ar-lein yn cyhoeddi [llms.txt](https://llmstxt.org/) a `sitemap.xml` yng nghylch gwreiddiol y safle. Mae'r model yn dewis yr iaith o `/llms.txt`, ac yna'n chwilio am y prif destun Markdown cyfatebol o `/zh/llms.txt`. Dim ond `/sitemap.xml` sydd angen i beiriannau chwilio ei anfon, gan ei fod yn rhestru darnau gzip ar gyfer pob iaith. Mae cyfeiriad prif destun `page` yn debyg i `/zh/doc/dev.md`, tra bod cyfeiriad prif destun `s3` yn cael ei ffurfio gan `s3.prefix` a'r enw ffeil. Gwnewch yn siŵr bod y prif destun ar gael i'r cyhoedd i'w ddarllen.

Ysgrifennwch osodiadau dargwys at `site/site.nt`, lle mae `url` yn cael ei ddefnyddio i gynhyrchu cyfeiriadau safonol a chysylltiadau absoliwt yn yr index.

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

- Mae `out` yn nodi directorïau gwreiddiol allbwn `page` a `app`. Mae `from` yn nodi'r iaith ffynhonnell a ddefnyddir wrth skaniad tudalennau a newid.
- `lang.default` yw'r iaith a ddefnyddir pan fydd iaith ymwelydd heb gysylltu, rhagosod `en`, rhaid iddo fod yn iaith a gefnoga'r safle; mae `lang.order` yn penodi trefn bryhordeb y dewislen iaith.
- Pan fo cyfieithiad tudwed wedi'i dargwys yn goll, yn wag, neu wedi'i farcio fel droslyn, bydd y adeiladu yn rhestru pob eitem goll ar unwaith, gan gadw cyfeiriad dargwys diwethaf.
- Mae `page.prefix` yn nodi llwybr yr asedau, rhagosodiad `/a/`. Ar ôl newid i `/static/`, bydd yr asedau hefyd yn cael eu hysgrifennu i `page/static/`.
- Mewnlennwch faes enw asedau annibynnol a llwybr yn `s3.prefix`. Cyfnewir y maes enw enghreifftiol cyn cyhoeddi. Gosod `s3.extensionless` i `false` i gadw ymestyniadau gwreiddiol y ffeiliau.
- Gall `page` setio `cdn_out` i bennu cyfeiriad allbwn adnoddau ar wahân. Mae'r cyfeiriad allbwn yn cael ei ddatrys o'r cyfeiriad gwaith. Defnyddiwch gyfeiriad arbenigol; ar ôl adeilad llwyddiannus, caiff ei amnewyd yn gyfan.
- Os ychwanegir `tran: true` ar y lefel uchaf, gellir gweithredu gyfieithu cynllosgiadol cyn adeiladu lleol. Mae modd S3 yn darllen gyfieithiadau presennol yn unig.

`publish.js` a `site.nt` yn yr un cyfeiriad, eu lwytho wrth adeiladu. Mae'r engraifft isod yn caniatáu i Bage pacsio dibyndebau, ac i S3 lwytho fersiwn benodidd o `lang` o jsDelivr. Os yw Bage hefyd yn defnyddio'r un map, ychwanegwch `page: { importmap }` i'r gwrthrych allfor.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Gall allweddau `importmap` gyfateb modwl yn fanwl, neu ddefnyddio rhagosodiant pecyn sy'n gorffen gyda `/` i gyfateb tan-llwybrau. Rhaid i werthau mapio rhagosodiant hefyd orffen gyda `/`. Pan fo mapio wedi'i adael ar wahân, defnyddir bapio dibyniaethau lleol. Mae App bob amser yn bapio dibyniaethau.
- Sefyllwch `s3.publish(assets, pages)` mewn `publish.js`. Mae'r adeiladur yn casglu'r darlun cyfan mewn cof, yn aros i'r callback cyhoeddi orffen. Mae'r ddau grŵp o wrthrychau yn defnyddio llwybrau fel allweddau a `[Buffer, math MIME]` fel gwerthoedd. Os nad oes callback wedi'i sefydlu, dim ond adeiladu yn unig.
- Mae S3 yn cynhyrchu ac yn gwasgu HTML yn ôl iaith. Mae tudalennau'n llwytho arddullion, mapio mewnforio a sgyrtiau busnes trwy `/B.js` sefydlog. Mae cysylltiadau lluos-ieithog yn cael eu hysgrifennu i fap y safle.
- Wrth gyhoeddi, gosodwch `Content-Type` yn ôl math yr eitem. Llwthwch adnoddau hash yn gyntaf. Wrth gysylltu am y tro cyntaf, ysgrifennwch `B.js` yn gyntaf, yna'r tudalennau arferol a'r dudalen bennaeth. Ar gyfer cyhoeddiadau dilynol, newidiwch `B.js` ar ôl yr dudalen bennaeth. Gosodwch `Cache-Control: no-store` ar `/B.js`, a gwnewch i'r CDN a'r gweithwyr gwasanaeth osgoi'r cychwyn.
- Mae `webc site s3 --preview` yn darparu tudalennau ac adnoddau sefydlog yn uniongyrchol o gof, yn anwybyddu'r callback cyhoeddi. Eithrio'r llwybr gwreiddiol, mae cyfeiriadau â gwechlyn yn y diwedd yn ad-dirolei 301 i'r cyfeiriad heb wechlyn diwedd, gan gadw paramedrau ymholi.
- Mae enwau adnoddau yn deillio o hash y cynwys terfynol. Mae'r adeiladur yn cynharu ffeiliau a gysylltir yn gyntaf, yna yn ailysgrifennu cyfeiriadau ac yn cyfrifo hashiau ffeiliau'r lefel uwch. Pan fo darnau yn ffurfio cylch, mae'r adeilad yn methu ac yn rhestru'r cadwyn gyfeirio.

```sh
webc site app
webc site page --preview
webc site s3
```

- Mae `--conf` neu `-c` yn nodi'r ffeil osodiad safle; yn rhagosodedig, darllenir `site/site.nt`.
- Mae `--preview` yn dechrau gwasanaeth rhagweld ar ôl adeiladu; mae'r cyfeiriad gwrando'n cael ei bennu gan `preview.host` a `preview.port`.

### `i18n`

Mae'r adeilad swyddogol yn haifu cymrychiwn lleol a hollwyn yn unol â chyfeiriad yr iaith ffynhonnell, ac yn gorchuddio daemwr wrth siâpio rhwyd safonol y prosiect. Os caiff rhwyd daemwr ei ddewis yn glir, datblygir gwall. Gall geirfa datblygiad gynnwys daemwr, ond ni waith ei lwytho. Mae'r gorchymyn yn mapio iaith at enw ffeil.

- `--dir`: arae o gyfeiriadau i'w rhadarnogio, rhagosodedig `['ui']`
- `--from`: iaith ffynhonnell, defnyddir `from` y safle ar sail rhagosodol; os na chaiff ei gosod, defnyddir `zh`
- `--mode`: modd cyfieithu, mae'n cynnal `prod`, `comp` ac `dev`, rhagosodol `prod`
- `--suffix`: ôlbenw ffeil pecyn cynhyrchu; os setir yn llinen wag, allbannir enw hash noeth, rhagosodedig `.js`
- `--out`: cyfeiriad allbwn lleol, mae modd datblygu yn defnyddio `.cache/i18n` yn y ddelfin, mae moddiadau eraill yn defnyddio `dist/i18n` yn y ddelfin.
- `--s3`: uwchlwytho pecynnau ieithoedd cynhyrchu i storio gwrthrych a ysgrifennu'r ddolen a ddychwela'i at `lang_map`, rhagosodedig `false`
- `--tran`: galw `tran` i gyfieithu termau cyn compilio, rhagosodedig `false`
- `--include-demo`: a yw'n cynnwys termau o dan y cyfeiriadur `demo`, rhagosodedig `false`

### `tran`

Defnyddio [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) i gwiriado syntax haen sengl `.nt` a newyddion gwerthoedi, yna galw [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) i gyfieithu termau a dogfennau.

- `--dir`: arae o gyfeiriadau i'w chyfieithu; os oes ei hi'n wag ac mae `i18n.nt` yn bodoli, gweithredir yn un â rheolau'r ffeil cofrestru
- `-c, --conf`: nodi llwybr ffeil cofrestru tasg
- `--from`: cod iaith y ffynhonnell, rhagosodedig `zh`
- `-t, --to`: nodi arae o godau ieithoedd targed, yn cefnogi gwlod gwahaniaethu neu ailadrodd paramedrau
- `--api-conf`: llwybr ffeil cofrestru rhyngwyneb model (yn darllen `I18N_API_CONF` neu gyfeiriadur cofrestru system `i18n.site/api.nt` yn rhagosodedig)
- `-j, --jobs`: terfyn cyd-leolus cyfieithu cyffredinol
- `--theirs`: pan fydd marcwyr gwrthdaro Git yn bodoli, rhagordeb i ochr y cyfuno, rhagosodedig `false`
- `--purge`: glirio cyflwyno cyfieithiadau'r cyfeiriadur targed a gadael, heb ofyn am rhyngwyneb cyfieithu, rhagosodedig `false`
- `--check`: gwiriado strwythur `.nt` cyn cyfieithu, gellir ei hepgor gyda `--no-check`, rhagosodedig `true`
- `--plain`: Gorfoddi gweithgynhyrchu cynnydd cyfieithiad yn linell-wrth-linell, yn bennaf mae bar cynnydd yn cael ei diweddaru yn awtomatig yn y terfynell, yn bennaf `false`
- `--quiet`: Anallu gweithgynhyrchu cynnydd cyfieithiad mewn amser real, yn bennaf `false`
- `--retry`: nifer y ceisiadau ailadrodd awtomatig pan fydd rhai ffeiliau yn methu, yn ddiofyn `3`

## Ffeiliau cofrestru

### Cofrestru tasg cyfieithu `i18n.nt`

Pan readdir `webc tran` heb nodi `--dir`, caiff `i18n.nt` ei chael yn y cyfeiriadur gweithio:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: llwybr cyfeiriadur `i18n` i'w raddarnogio neu batrwm amrywiol
- `from`: cod iaith y ffynhonnell
- `to`: rhestr codau ieithoedd targed; os caiff ei hepgor, cyfieithir i bob iaith a gefnogir

Cofrestru rhyngwyneb model `api.nt`, gairddalen `i18n.term.nt` a mecaneg cyflwyno cyfieithu yn cael eu rheoli'n gyfunedig gan [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Amgoderdau amgylchedd ar gyfer uwchlwytho storio gwrthrych

Wrth redeg `webc i18n --s3`, mae'n defnyddio [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) i uwchlwytho pecynnau iaith yn ôl hashio'r cynnwys, a defnyddio `--suffix` i benderfynu a yw'n ysgrifennu gwrthrychau ag estyniad neu ddim ag estyniad.
