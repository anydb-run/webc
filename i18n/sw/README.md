# WebC · Mfumo wa Vipengele vya Mtandao

Mfumo wa vipengele vya mtandao isio na kufungwa, ya kifungasho, pamoja na mnyororo wa zana za kujenga tovuti sanifu kwa lugha nyingi.

Kila moduli ina directory yake ya pekee inayohifadhi msimbo, mandhari, neno la lugha nyingi na kuingia kwa maoni; inaweza kujenga tofauti la asili ESM lisilo na utegemeo wa npm, linayoweza kusikwa na kubadilishwa moja kwa moja au kuingizwa kwa URL ya mtandaoni.

Kijisawazishi hutumia [Yuku](https://www.npmjs.com/package/yuku) kutambua na kuandika upya vitokeo vya `$i18n`. Wakati wa maendeleo, neno linachukuliwa kwa jina la kitufe, wakati wa utoaji linachukuliwa kwa fahirisi, na wakati wa kubadilisha lugha maandishi ya kiolesura hajasasishwa mahali pale.

## Kuanza Haraka

Ubasishaji wa zana za mstari wa amri za kimataifa (inayohitaji kubasisha [Bun](https://bun.sh/) kwanza):

```sh
bun i -g @webc.site/cli
```

Uandaji wa tovuti, kufunga kipengele, maoni ya ndani, kuingiza vipengele visiwazi kila wakati na kujenga tovuti sanifu:

```sh
# Kuanzisha tovuti mpya katika direktori ya eneo la kazi (kukloni/kusasa webc na skill kwa wakati mmoja na kuunda viungo laini vya kirelatifu kiotomatiki)
webc init my-site

# Kuunda scaffolding mpya ya kipengele
webc new Alert

# Kuanzisha tovuti ya onyesho au maoni ya kipengele kimoja (tembelea http://127.0.0.1:3000)
webc dev
webc dev Copy

# Kusuka vipengele visiwazi na utegemeo wake kwenye ext/webc (hakubadili package.json)
webc add Copy Toast

# Ujenga wa hatua mbili wa kizuri cha kipengele kikubali (dist/dl unaweza kusuka msimbo, dist/pub unaweza kuingizwa mtandaoni na kizuri cha npm)
webc dl
webc pub

# Kujenga na kuona tovuti sanifu
webc site --preview
```

Pia unaweza kuingiza tofauti la hatua ya pili moja kwa moja kwenye kivinjari au msimbo wa mbele (vipengele vya mandhani safi vinaingizwa kwa athira tu):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Wakati wa uhandisi kwenye hifadhi ya msimbo wa WebC:

```sh
bun i
bun dev
bun test
```

## Usafirishaji wa Waraka

Kutumia Haraka:

- [Kufunga na Uhandisi wa Tovuti](./start/init.md): Ubasishaji wa zana, uandaji wa tovuti, majukumu ya directory na amri za uhandisi wa ndani
- [Mipangilio ya Tovuti na Muundo wa Waraka](./start/site.md): Njia za `site.nt`, `index.nt` na `name.md` kupanga na kutengeneza tena template
- [Kuona Tena na Usimamizi wa Soft Link](./start/add.md): Kupitia `webc add` soft link kurejesha vipengele visiwazi na utegemeo wa kupita

Uhandisi wa Vipengele:

- [Mchakato wa Uhandisi wa Vipengele](./guide/dev.md): Muundo wa hatua nne, kufunga scaffold, kuandika mantiki na mchakato wa kukubali
- [Mandhari na Kanuni za Ujionevu](./guide/styl.md): Mfumo wa msingi wa `Lg`/`Bg`/`Btn`, kinga dhidi ya gongano la majina ya aina na kanuni ya kioo kiukwenu
- [Onyesho la Uandishi na Msaada wa Kurasa](./guide/demo.md): Maoni ya kinyume chifu, lugha nyingi kwa mahitaji, sasisho la moto na orodha ya uthibitisho wa kivinjari
- [Lugha Nyingi Wakati wa Kukokotoa na Kanuni za Waraka](./guide/i18n.md): Muundo wa neno, `$i18n` makro, sasisho la chanzo cha data na uandikishaji wa kiyombozi wa `webc tran`
- [Ukurasa wa Vipengele](../../ui/): Kuzungusha moduli zote zilizopigwa na onyesho la kufanya kazi

Ujenga na Ushirikiano:

- [Usambazaji wa Hatua Mbili na Kuingiza Mtandaoni](./ship/pack.md): `webc dl`, `webc pub`, kuingiza kwa URL ya mtandaoni na kukokotoa neno lenyewe
- [Ujenga na Uwasilishaji wa Tovuti Sanifu](./ship/deploy.md): Mito mitatu ya `page`, `s3`, `app`, utengenezaji wa index na kinga kabla ya kutuma
- [Ushirikiano wa Ubunifu Binafsi na Kanuni za Skill](./ship/skill.md): Kuingizwa kiyombozi cha `webc.skill`, orodha ya kanuni na mzunguko wa ushirikiano

## Muundo wa Kizuri na Directory

- [@webc.site/3d](../../pkg/3d/): Kompresia wa WGSL shader, Rspack loader na zana za uthibitisho wa WebGPU, angalia [waraka za zana tatu](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): Scaffold, kurasa, kuandikisha, usambazaji wa hatua mbili, kusia kipengele na mstari wa amri wa tovuti, angalia [waraka za mstari wa amri](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): Compiler ya mti wa sintaksisi ya `$i18n`, scanner ya utegemeo na validator ya kitu cha lugha `.nt`
- [@webc.site/pugc](../../pkg/pugc/): Compiler ya template ya iso ya Pug, inatengeneza HTML ya kisha na moduli ya DOM ya ongezeko kwenye kivinjari
- [@webc.site/rsbuild](../../pkg/rsbuild/): Plugin ya [Rsbuild](https://rsbuild.dev/) inayounganisha uthibitisho wa Stylus, mwendeshaji wa boot na mabadiliko ya kukokotoa `$i18n`
- [@webc.site/site](../../pkg/site/): Mshinikizo wa tovuti sanifu na pakiti ya lugha nyingi inayotegemea Pug na Markdown, angalia [kiingilio cha ujenga wa tovuti](../../pkg/site/i18n/zh/README.md)

Majukumu ya Directory:

- `ui/<jina la moduli>/`: Moduli zote za ngazi ya kwanza zinazoweza kutumika na kusikwa kwa uhurii, zikiwamo zana za JS safi (jina la pango dogo la camel), mandhari za msingi (jina la pango kuu la camel, kuingia kwa mandhani safi kwa athira tu) na vipengele vya kufanya kazi/muktiba/tatu (jina la pango kuu, vinavyojumuisha `demo/` na `i18n/<lugha>/`). Orodha kamili inaonekana kwenye [ukurasa wa vipengele](../../ui/).
- `site/`: Tabaka la kutenganisha tovuti ya onyesho, inayotegemea [site.nt](../../site/site.nt) na template za Pug kuboresha mzunguko wa tovuti yote na kisiwa cha kufanya kazi.

## Kanuni za Skill kwa Ubunifu Binafsi

Ghala la pamoja la viwango `webc.skill` linaunganisha kanuni zilizokusanywa kwa uwili kwa ajili ya wakala wa upangaji. Kutekeleza `webc init my-site` au kukimbia `bun i` katika tovuti ya chini (inayozindua `webc hook install`) yote yatageuza kwa pamoja au kusasisha folda ya mtaawala `../webc` na `../skill`, na kuanzisha kwa kiotomatiki viungo laini vya kirelatifu. Orodha kamili ya viwango na mchakato wa ushirikiano inapatikana katika [Ushirikiano wa Akili Bandia na Viwango vya Skill](./ship/skill.md). Kabla ya maendeleo, kimbia [`./misc/compList.js`](../../misc/compList.js) katika folda mkuu ya WebC ili kuangalia vipengele vilivyopo.

## Majaribio na uthibitishaji

Kufanya `bun test` na `bun run check` kwenye directory ya kugamba ya hifadhi, inayofunika mabadiliko ya wakati wa kukokotoa ya `$i18n`, utenganisho wa mipaka ya utegemeo, mabadiliko ya kipengele kisicho na kichwa, mwelekezi wa Markdown/MathML, ujenga wa usambazaji wa hatua mbili na ujenga wa tovuti sanifu. Matumizi ya kuandikisha na kuwasilisha yanaonekana kwenye [Lugha Nyingi Wakati wa Kukokotoa na Kanuni za Waraka](./guide/i18n.md), [Ujenga na Uwasilishaji wa Tovuti Sanifu](./ship/deploy.md) na [Waraka za Mstari wa Amri](../../pkg/cli/i18n/zh/README.md).
