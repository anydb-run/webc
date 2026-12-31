# Pop-up módal (tacaíonn sé le masc, cnaipe dúnadh agus dúnadh le hEsc)

Taispeántar an t-uinneog pop-up i lár na scáileáin, agus is féidir ábhar an chaird a shaincheapadh. Cliceáil ar an gcnaipe dúnta cruinn faoin gcaird nó ar an gclúdach chun í a dhúnadh. Nuair a chuirtear roinnt uinneoga pop-up os a chéile, ní dhúnann `Esc` ach an ceann is airde.

## Caird ionsuite

Glaoigh ar `boxCard(cls?)` chun caird a chruthú a bhfuil an chuma chéanna aici le h-uinneog pop-up. Úsáid `$add(dom, card)` chun í a chur isteach sa leathanach; is é an ghlaoiteoir a chuireann an t-ábhar leis. Níl clúdach, cnaipe dúnta ná monatóireacht méarchláir ag caird ionsuite, rud a fhágann go bhfuil sí oiriúnach le haghaidh réamhamharc foirm.

## Uinneoga pop-up atá nascaithe cheana

- Fanann [Confirm](https://webc.site/zh/ui/Confirm) le haghaidh dearbhaithe an úsáideora trí `await Confirm(标题, 说明)`.
- Taispeánann [BoxMd](https://webc.site/zh/ui/BoxMd) doiciméad Markdown trí `await BoxMd(url)`.
- Tosaíonn [Auth](https://webc.site/zh/ui/Auth) bainistiú cuntas agus socraíonn sé na modhanna clárúcháin agus logála isteach de réir mar is gá, ansin glaonn sé go díreach ar `await authOpen()`.
- Úsáideann [Captcha](https://webc.site/zh/ui/Captcha) `const [, open] = init(load, submit)`, agus ansin glaonn sé ar `await open()`.
- Soláthraíonn [I18n](https://webc.site/zh/ui/I18n) agus [Search](https://webc.site/zh/ui/Search) `i18nOpen` agus `searchOpen` faoi seach; tar éis iad a ghlaoch, aisghabhann siad feidhm dúnta láimhe.

## Fanacht le hoibríocht an úsáideora

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Deimhnigh'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

Nuair a ghlaonn `boxOpen(render, cls, signal?, dom?)` ar `done()`, léiríonn sé go bhfuil an t-oibríocht glactha agus aisghabhann sé `true`. Aisghabhann sé `false` má dhúnfar é trí chluasach, cnaipe dúnta, `Esc` nó comhartha stoptha. Agus é á dhúnadh, díshuiteáiltear an t-ábhar ar dtús, athchuirear an fócas bunaidh, agus ansin críochnaítear an fanacht.

## Bainistiú uinneoga pop-up agus torthaí

- Aisghabhann `boxDialog(render, cls, dom?)` `[result, close]`. Glaoigh ar `done(value)` chun an t-oibríocht a chríochnú agus an toradh gnó a thabhairt ar ais; má ghlaonn tú ar `close()` chun an t-uinneog a dhúnadh, aisghabhfaidh `await result` `false`.
- Tugann `boxScope(dialog)` `[open, dismiss]` ar ais. Fanann `await open(...args)` le toradh. Nuair a chuirtear an leathanach lena mbaineann as feidhm, níos dhúnann `dismiss()` ach na pop-up a oscailtear ar an leathanach seo, leanann na gníomhaíochtaí gnó a sheoladh ar aghaidh.

## Rialaigh an dúnadh duit féin

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Ábhar an chomhairle')
  $add(card, title)
  return () => {}
})
```

## Míniú ar na paraiméadair

- Tugann an eascairgheallacht réamhshocraithe `Box(render, dom?, cls?, onClose?, closable?)` feidhm dúntha láimhe `close()` ar ais.
- `render(card, boxClose)`：agus á chur i bhfeidhm ar ábhar an tseolta pop-up agus féadann sé cuntas glantacháin a thabhairt ar ais
- `dom`：Cuir i bhfeidhm an coimeádán sprioc, agus `$root()` a úsáid mar rogha réamhshocraithe
- `cls`：Ainm aicme breise a chuirtear leis an nód fréamhach `.Box` (mar shampla, `Wide` do fhuinneog phop-up leathan)
- an call ar ais fógraíochta tar éis an t-uinneog pop-up a dhúnadh
- `closable`: An gceadaítear dúnadh trí chlódach a chliceáil, trí chnaipe dúnadh agus trí `Esc`? Réamhshoc: `true`
