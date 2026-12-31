# WebC · Frámaonad Comhpháirteanna Gréasáin

Córas comhpháirteanna gréasáin fheidhmiúil, gan fráma, ultra-mhiniméada, agus slabhra uirlisí tógála suímh staitiúla ilteanga.

Tá gach modúl suite i ngnáthchomharsa ar leith ina bhfuil an foinchscód, na stíleanna, na téarmaí ilteangacha agus an chéim phréamhach, agus is féidir toraidh ESM dúchasacha a thógáil atá as an n-aghaidh npm nialasach, a fhéadfaidh a íoslódáil agus a athrú, nó a iolrú trí URL ar líne.

Úsáideann an comhdhéantóir [Yuku](https://www.npmjs.com/package/yuku) chun glaoiteacha `$i18n` a aithint agus a athscríobh. Le linn fhorbartha, tógtar focal de réir ainm an eochra; le linn fhoilsithe, de réir innéacs. Nuair a athraítear teanga, nuashonraítear téacs an chomhéadaimh in áit.

## Tosaigh Go Gasta

Suiteáil an uirlis chumhdaí ghinearálta (caithfear [Bun](https://bun.sh/) a shuiteáil ar dtús):

```sh
bun i -g @webc.site/cli
```

Achoisigh suíomh, cruthaigh comhpháirt, féach ar an suíomh go háitiúil, thairg comhpháirteanna coiteava ar maith, agus tóg suíomh staitiúil:

```sh
# Tosaigh suíomh nua i nód an spáis oibre (clónáil/nuashonraigh webc agus skill go comhuaineach agus cruthaigh naisc bhogta go huathoibríoch)
webc init my-site

# Scafaí nua a chruthú
webc new Alert

# An suíomh taispeána nó préamhchur amháin a thosú (cuigh air http://127.0.0.1:3000)
webc dev
webc dev Copy

# Comhpháirteanna coiteava agus a n-aghaidheanna a íoslódáil go ext/webc (ní athraítear package.json)
webc add Copy Toast

# Tógáil dár gcéad chéad chéim an phacáiste comhpháirte neamhspleáigh (dist/dl á íoslódáil foinchscóid, dist/pub ar líne a iolrú agus pacáiste npm)
webc dl
webc pub

# Tóg agus préamhchaigh an suíomh staitiúil
webc site --preview
```

Is féidir freisin toraidh an dara céim a iolrú go díreach sa bhrabhsálaí nó sa chód tosaigh (níon comhpháirteanna stíl aonchlaonna ach mar thorann):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Nuair a fhorbraíonn tú laistigh den ghnáthchórais WebC:

```sh
bun i
bun dev
bun test
```

## Treorú Doiciméad

Tosaigh go gasta:

- [Cruthaigh agus fhorbair suíomh](./start/init.md): suiteáil an uirlis, achoisigh an suíomh, freagrachtaí na ngnáthchomharsaí agus ordairt fhorbartha áitiúil
- [Socruithe suímh agus eagraíocht doiciméad](./start/site.md): rothlú `site.nt`, grúpaí `index.nt` agus `name.md` agus forbhail teimpléid
- [Athús comhpháirteanna agus bainisteoireacht nasc bog](./start/add.md): comhpháirteanna coiteava a athús agus aghaidheanna trédhearcacha a iomprú le `webc add`

Forbairt comhpháirteanna:

- [Flos fhorbartha comhpháirteanna](./guide/dev.md): architeocht athús ceithre sraithe, cruthú scannéireachta, scríobh loighce agus próiseas glactha
- [Stíleanna agus normanna dearaidh seasmhaigh](./guide/styl.md): córas bunaithe `Lg`/`Bg`/`Btn`, coinbhliú ainm clásaí agus normanna gloine leicthine
- [Scríobh taispeána agus treoir deabailliú](./guide/demo.md): préamhchur gan cúla, ilteanga ar maith, nuashonraí teasa agus liosta glactha an bhrabhsálaí
- [Ilteanga ag an am chompailteora agus normanna doiciméad](./guide/i18n.md): foirm na dtéarmaí, an mhacráin `$i18n`, nuashonraí foinsí sonraí dinimiciúil agus aistriúth uathoibríoch le `webc tran`
- [Leathanach comhpháirteanna](../../ui/): féach ar gach modúl seolta agus ar thaispeánaí idirghabhail beo

Tógáil agus comhoibriú:

- [Dáil dhá chéim chomhpháirteanna agus iolrú ar líne](./ship/pack.md): `webc dl`, `webc pub`, iolrú URL ar líne agus comphailt neamhspleáigh téarmaí
- [Tógáil agus suirbhliú suímh staitiúla](./ship/deploy.md): trí mhodh `page`, `s3`, `app`, giniúint innéacs agus gheata roimh shuíomh
- [Comhoibriú eangairíochta nialasaigh agus normanna Skill](./ship/skill.md): céim uathoibríoch `webc.skill`, liosta normanna agus luathshamhail chomhoibriúcháin

## Straitéar phacáistí agus gnáthchomharsaí

- [@webc.site/3d](../../pkg/3d/): comhbhrúadóir shaidéirí WGSL, lódálóir Rspack agus uirlisí léirithe WebGPU, faoi shonra sa [doiciméad uirlisí trí-thoise](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): scannéireacht, deabailliú, aistriúth, dáil dhá chéim, íoslódáil comhpháirteanna agus cumhdaí tógála suímh, faoi shonra sa [doiciméad cumhdaí](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): comhailtíor crainne síncint `$i18n`, scainteoir aghaidh agus léiritheoir pacáiste teanga `.nt`
- [@webc.site/pugc](../../pkg/pugc/): comhailtíor teimpléid isaiméartha Pug, a ghinfeidh HTML ar thaobh an ghaireadóra agus modúlí DOM méadaíochta ar thaobh an bhrabhsálaí
- [@webc.site/rsbuild](../../pkg/rsbuild/): plúgain [Rsbuild](https://rsbuild.dev/) a nascann léiriú Stylus, giniúint túsairí agus tionta comhailteora `$i18n`
- [@webc.site/site](../../pkg/site/): inneall suímh staitiúil agus foinsí ilteangacha bunaithe ar Pug agus ar Markdown, faoi shonra sa [eangairíocht tógála suímh](../../pkg/site/i18n/zh/README.md)

Freagrachtaí na ngnáthchomharsaí:

- `ui/<ainm_modúil>/`: gach modúl chéad-ord a fhéadfaidh a bhaint úsáide agus a íoslódáil ar leor, roinnte ina n-uisli JS aonchlaonna (ainmntú camcháis íseal), stíleanna bunaithe (iontráil thorann stíl aonchlaon camcháis ard) agus comhpháirteanna idirghabhail/codach/trí-thoise (camcháis ard, ina n-áirítear `demo/` agus `i18n/<teanga>/`). Féach ar an [leathanach comhpháirteanna](../../ui/) do liosta iomlán.
- `site/`: scannán tógála an suímh taispeána, a shocróidh clúin agus oileáin idirghabhail an t-suímh iomáin bunaithe ar [site.nt](../../site/site.nt) agus teimpléid Pug.

## Normanna Skill do eangairíocht nialasach

Coinníonn an stór caighdeán comhroinnte `webc.skill` rialacha neasta atá dírithe ar ghníomhairí ríomhchláraithe. Má ritear `webc init my-site` nó `bun i` i suíomh íochtarach (rud a spreagann `webc hook install`), déanfar `../webc` agus `../skill` sa fhaisnéis mhántach a chlónáil nó a nuashonrú go comhuaineach, agus cruthófar naisc bhoig iomráiteacha go huathoibríoch. Féach [Comhoibriú Eagnaíocht Shaorga agus Caighdeán Skill](./ship/skill.md) le haghaidh na liosta iomláine caighdeán agus an phróisis chomhoibrithe. Sula dtosaítear ar fhorbairt, rith [`./misc/compList.js`](../../misc/compList.js) i bhfaisnéis bhun WebC chun na comhpháirteanna atá ann cheana a fheiceáil.

## Tástáil agus fíorú

Nuair a rithtear `bun test` agus `bun run check` ag fréamh na gnáthchórais, déantar do `$i18n` athscríobh ag am an chompailteora, ailít na teorainneacha aghaidh, an riththréit chomhpháirteanna gan cluinn, léiritheoirí Markdown/MathML, tógáil dár gcéad chéad chéad chéim dháil agus tógáil suímh staitiúla. Ar aistriúth agus ar úsáid suirbhliúcháin, faoi shonra sa [Ilteanga ag an am chompailteora agus normanna doiciméad](./guide/i18n.md), [Tógáil agus suirbhliú suímh staitiúla](./ship/deploy.md) agus sa [doiciméad cumhdaí](../../pkg/cli/i18n/zh/README.md).
