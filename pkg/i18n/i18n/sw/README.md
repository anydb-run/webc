# @webc.site/i18n

Usimamizi hafifu wa hali ya lugha nyingi na mpakiaji wa kulingana na mahitaji unaofanya kazi kati ya Web na [Lynx](https://lynxjs.org/).

Hutumia `globalThis[Symbol.for('webc:i18n')]` kushiriki buzi ya hali ya wakati halisi, kuhakikisha kuwa vipengele vingi vilivyoingizwa mtandaoni au mifumo iliyopakwa kwa mseto inasawazisha kubadilisha lugha mara moja kwenye tabu ya sasa, na pia zinaweza kusawazishwa kupitia `BroadcastChannel` na tabu nyingine za chanzo kilekile.

## Matumizi

Onyesho linatokana na [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Karibu kutumia', ['Habari, ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Sanidi lugha zinazoungwa mkono, lugha ya awali na mpakiaji wa kifurushi cha lugha wa kasi isiyolingana
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Baada ya kubadilisha lugha, kifurushi cha lugha kilicholengwa hapakuliwa kiotomatiki na kuitwa tena kazi za kurejesha vipengele vilivyofunguliwa
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Vizio

### Vigezo vya hali

- `LANG`: Inatoa, bila kuweza kuhaririwa, msimbo wa lugha inayotumika kwa sasa
- `LANG_LI`: Inatoa, bila kuweza kuhaririwa, orodha ya lugha zote zinazopatikana katika usanidi

### langConf

`langConf(opts)` huanzisha au husasisha usanidi wa wakati wa utekelezaji, ikikubali kitu cha usanidi chenye majina:

- `lang_li`: Orodha ya misimbo ya lugha zinazopatikana
- `lang`: Lugha ya awali inayowekwa kwa lazima; ikiwa haijatolewa, inasoma kwa mpangilio `localStorage.L`, `lang_li[0]` au kurudi kwenye `'zh'`
- `from_lang`: Msimbo wa lugha ya kurejea kutoka
- `lang_map`: Kitu cha uhusiano kati ya misimbo ya lugha na anwani za vifurushi vya lugha vya uzalishaji
- `base`: Kiambishi cha njia ya ndani ya vifurushi vya uzalishaji, chaguo-msingi ni `'/'`
- `dev_base`: Kiambishi cha njia ya kupakia kulingana na kipengele katika hali ya maendeleo, chaguo-msingi ni `'/_i18n/'`
- `prod_load` / `dev_load`: Mpakiaji wa kasi isiyolingana unaobinafsishwa, unaofaa kwa kiungio cha mikondo au majaribio ya kumbukumbu

### langSet

`langSet(code)` hubadilisha lugha ya sasa, husasisha hifadhidata ya ndani na kuisawazisha na tabu nyingine za chanzo kilekile kupitia `BroadcastChannel('webc:lang')`, kisha hujulisha wateja wote.

### onLang

`onLang(fn)` hurejista kazi ya kurejesha ya mabadiliko ya lugha ya kiwango cha jumla; ikiwa `LANG` tayari imeanzishwa, huitumia mara moja na kurejesha kazi ya kuondoa uhusiano.

### $i18n

Kazi ya alama ya nafasi ya wakati wa utungaji. Ikiitwa moja kwa moja wakati wa utekelezaji bila kubadilishwa na [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), itatoa hitilafu.

### Vizio vya wakati wa utekelezaji vya matokeo ya utungaji

Kazi zifuatazo huzalishwa na kuitwa kiotomatiki na programu-jalizi ya utungaji au mpakiaji wa vipengele huru:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: Uunganishaji wa mpakiaji wa kulingana na mahitaji uliojitegemea, unaolenga vipengele vilivyotolewa kando na URL za mtandaoni; ikiwa `langConf` haijaaitwa waziwazi, huchagua lugha ya awali kwa mpangilio kutoka `localStorage.L`, `navigator.language` na `from_lang`, hupakia na kuhifadhi vifurushi vya lugha kwa `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: Uunganishaji wa hali ya kifurushi chote cha uzalishaji kwa kitambulisho cha kipengele; baada ya kupakia kifurushi chote, huitumia `apply` kwa `bundle_li[comp_id]`, huku ikitumia namba ya ombi kuzuia kuzidiwa kwa mpangilio usio sahihi wakati wa utekelezaji sambamba
- `i18nDev(comp_key, apply)`: Katika hali ya maendeleo, hupakia neno la kipengele kimoja kulingana na `comp_key` na kurejista kama ya kufungua wakati wa kusakinisha toleo
- `i18nDevDrop(comp_key)`: Katika hali ya maendeleo, huingiza namba ya toleo la kipengele, huaisha hifadhidata ya kipengele hicho na hupakia tena mara moja neno la sasa
- `devUrl(comp_key, code)`: Hahesabu URL ya ombi la kifurushi cha maendeleo yenye kigezo cha `?v=` cha kuzuia hifadhidata
- `i18nApply(code, bundle_li)`: Baada ya mkondo mkuu wa Lynx kupokea data kutoka nyuma, huingiza data hiyo katika hifadhidata ya uzalishaji na kuitumia lugha
- `i18nReset()`: Hurekebisha hifadhidata ya wakati wa utekelezaji, huzima `BroadcastChannel` na huaisha hali za wateja na usanidi, kwa ajili ya kutenganisha majaribio ya vipimo

### tplBind

Ingiza kutoka `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: Huhusisha orodha ya vipande vya Lynx vilivyopachikwa (namba kamili zinaashiria fahirisi za vigezo vya awali, huku orodha yenye kipengele kimoja `[idx]` ikiashiria vigezo vya HTML vilivyoepukwa) kuwa mstari unaoitwa au kazi ya kifungo.
