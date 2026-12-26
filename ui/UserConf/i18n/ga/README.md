# Cumraigh socruithe cuntais de réir mar is gá

Cruthaigh leathanach socruithe le `init(load)` agus cuir réimsí isteach le `push` de réir an ordais léirithe. Socraítear gach sampla go neamhspleách; ní thaispeántar aon réimsí nach gcuirtear leis. Ní gá ach réimse amháin don tsocraíocht is lú.

```js
const settings = init(load).push(nameField(rename))
```

Nuair a osclaítear an leathanach socruithe, taispeántar `Load` ar dtús agus, nuair a bheidh an t-eolas réidh, taispeántar an forbhreathnú. Ní luchtaítear an roghchlár ná an bosca dearbhaithe scriosta ach nuair a osclaítear liosta na dteagmhálaithe; taispeántar `Load` agus é ag luchtú. Ní luchtaítear comhpháirteanna comhfhreagracha chun uimhir ghutháin, cód fíordheimhnithe, focal faire nó íomhá a ghearradh ach nuair a théitear isteach sa leathanach eagarthóireachta. Is féidir filleadh le linn na tréimhse fanachta, agus ní sháróidh aon toradh a thagann go mall an leathanach reatha.

Úsáidtear an t-aisclog 「Avatar ann cheana」 sa léirithe chun idirghabhálacha uaslódála agus gearrtha a chur i gcomparáid. Má dhúnfar é agus má osclaítear arís é, cuirfear an t-avatar a sábháladh den uair dheireanach ar ais. Ní bhíonn tionchar ag an aisclog ach ar an léirithe; le linn chur chun feidhme, cinntear an stádas taispeána ag freastal ar shuíomh an avatar san eolas.

## Réimsí cumraithe

Tarraingíonn `push(...field_li)` an fheidhm naiscthe céanna ar ais agus tacaíonn sé le glaochtaí slabhra. Má chuirtear réimsí leis agus an leathanach oscailte, coinnítear na sonraí ionchuir agus an cuntas cúltais do na cóid fíordheimhnithe atá ann cheana.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

Is `init` é `initAuth` do [Auth](https://webc.site/zh/ui/Auth). Is féidir `const unmount = settings(dom, uid, onSaved, onBack)` a ghlaodh go díreach freisin. Má thugtar `onBack` isteach, taispeántar cnaipe filleadh ar an leathanach baile. Tar éis sábháil rathúil, glaodh ar `onSaved` roghnach chun an liosta cuntas a nuashonrú ón taobh amuigh. Glaodh ar `unmount()` nuair a fhágtear an leathanach.

## Modhanna eagarthóireachta

- Nuair nach bhfuil avatar ann, taispeántar 「Avatar」; nuair a chliceáiltear ar an téacs nó ar an bpéineal, roghnaítear íomhá go díreach. Nuair a bhíonn avatar ann cheana, téitear isteach in [ImgCrop](https://webc.site/zh/ui/ImgCrop) trí chliceáil ar an íomhá nó ar an bpéineal, áit ar féidir é a ghearradh arís nó íomhá a athrú. Ní nuashonraítear an avatar go dtí go sábháiltear é.
- Eagarthóirítear an t-ainm úsáideora in situ le [InlineEdit](https://webc.site/zh/ui/InlineEdit). Sábháiltear le Enter agus cealaítear le Esc.
- Eagarthóirítear focal faire agus sonraí teagmhála ar leathanacha neamhspleácha. Nuair a fhilleann tú, díbrítear aon chuid nach ndearnadh a sheoladh. Ar an leathanach baile socruithe, ní thaispeántar ach an príomh-ríomhphost agus an phríomh-uimhir ghutháin.

## Eolas a léamh

Tarraingíonn `load(uid, signal)` `[ainm úsáideora, liosta ríomhphostanna, liosta uimhreacha gutháin, suíomh avatar, an bhfuil focal faire socraithe cheana]` ar ais. Is `[luach, an bhfuil sé príomhúil]` é gach sonra teagmhála. Tá aon phríomhshonra amháin ag gach cineál teagmhála; úsáidtear `[]` do liostaí folmha agus string folamh mura bhfuil avatar ann. Ná tabhair focal faire ar ais.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

Is é `uid` ID an úsáideora a bhfuil an sraith socruithe oscailte aige, agus d'fhéadfadh sé a bheith éagsúil leis an gcuntas reatha. Ba cheart don fhreastalaí stádas logála isteach agus ceadanna oibríochta a sheiceáil de réir an ID sin. Má theipeann ar an luchtú, is féidir iarracht a dhéanamh arís; nuair a fhágtear an leathanach socruithe, cuirfear an luchtú ar fionraí agus déanfar neamhaird ar aon toradh a thagann go mall.

## Eolas a shábháil

Is féidir leis an gcúlghlao toradh a thabhairt ar ais go díreach nó Promise a thabhairt ar ais. Seachas uaslódáil agus seoladh cóid fíordheimhnithe, tarraingíonn sábháil rathúil `1` ar ais, tarraingíonn diúltú `0` ar ais, agus scaoiltear eisceacht go díreach i gcás teip iarratais. Má theipeann, coinnítear an t-ionchur. Ní cheadaítear seoladh iolrach le linn an phróisis sábhála. Tar éis an toradh a thabhairt ar ais nó an pop-up a dhúnadh, leanfar ag cur na n-oibríochtaí a seoladh cheana chun cinn; má éiríonn leo, cuirtear an taobh amuigh ar an eolas fós chun an liosta a nuashonrú.

- `rename(uid, name)` sábhálann ainm úsáideora a bhfuil na spásanna tosaigh agus deiridh bainte de, rud a chomhfhreagraíonn don ainm taispeána sa liosta cuntas.
- `upload(uid, file)` glacthaíonn sé le comhad PNG 512 × 512 tar éis gearrtha. Má éiríonn leis, tarraingíonn sé suíomh avatar inaispéire ar ais; má theipeann, tarraingíonn sé string folamh ar ais. Is féidir `avatarField(upload, renderAvatar)` a úsáid chun taispeántas an avatar a shaincheapadh; tarraingíonn `renderAvatar(dom, url)` feidhm dí-naiscthe ar ais. Ní mór an suíomh avatar a bheith inléite ag an gcaibhneall. Má is comhartha acmhainne é an luach a thaispeántar, is féidir tríú paraiméadar `source(value, container)` a thabhairt isteach chun suíomh íomhá inléite a thabhairt ar ais.
- Is féidir an ceathrú paraiméadar de `avatarField(upload, renderAvatar, source, min_size)` a úsáid chun an fad íosta gearrtha ar an íomhá bhunaidh a shonrú. Is é an réamhshocrú 256 phicteilín a choinneáil agus í a thaispeáint faoi dhó. Má úsáidtear an réamhshocrú léirithe, is féidir é a scríobh mar `avatarField(upload, undefined, undefined, 320)`. Mura féidir an íomhá a dhíchódú nó mura bhfuil an méid sách mór, ní féidir í a shábháil.
- `changePassword(uid, current, next)` athraíonn focal faire. Nuair a shocraítear focal faire den chéad uair, is string folamh é `current`. Seiceálann an comhéadan an focal faire nua faoi dhó, agus déanann an freastalaí an focal faire reatha agus an focal faire nua a fhíorú.

## Ríomhphostanna agus uimhreacha gutháin iolracha

Úsáideann an dá chineál sonra teagmhála an scéim oibríochta céanna. Nuair a chliceáiltear ar an bpéineal den chéad uair, cuirtear sonra nua leis go díreach. Má bhíonn taifead ann cheana, téitear isteach sa liosta bainistíochta trí chliceáil ar an bpéineal, agus is féidir taifeadanna breise a chur leis trí an gcnaipe plús ag an mbun. Is féidir gach taifead a eagarthóireacht. Is féidir roghchláir na dtaifead eile a úsáid chun taifead a dhéanamh príomhúil nó é a bhaint. Chun taifead príomhúil a bhaint, déan taifead eile príomhúil ar dtús.

- `send(uid, value, signal)` seolann cód fíordheimhnithe chuig ríomhphost nó uimhir ghutháin nua agus tarraingíonn sé na soicindí fanachta sula féidir é a sheoladh arís ar ais. Má theipeann ar an seoladh, scaoiltear eisceacht. Má chuirtear deireadh leis an eagarthóireacht, cuirtear deireadh leis an seoladh freisin. Ba cheart d'uimhreacha gutháin an cód tíre a chur san áireamh, mar shampla `+8613900000000`.
- `save(uid, previous, value, code)` fíorú agus cuireann sé sonra teagmhála leis nó athraíonn sé é. Nuair a chuirtear leis, is string folamh é `previous` agus déantar an chéad taifead a phríomhú go huathoibríoch. Nuair a athraítear é, coinnítear an stádas príomhúil a bhí aige roimhe.
- `primary(uid, value)` déanann sé an luach sonraithe ina phríomhshonra amháin don chineál sin. Coinnítear an príomhshonra roimhe mar ghnáthshonra.
- `remove(uid, value)` baineann sé taifead nach bhfuil príomhúil.

## Leathnú

`settings.push(customField)` cuireann sé comhpháirt saincheaptha leis. Gheobhaidh `customField(dom, uid, profile, onSaved, open)` an nod naiscthe, ID an úsáideora, an t-eolas reatha, an cúlghlao nuashonraithe agus an fheidhm chun leathanach fo a oscailt. Is féidir an comhpháirt a chumrú le [EditRow](https://webc.site/zh/ui/EditRow). Tar éis sábháil rathúil, glaodh ar `onSaved?.()`; tarraingíonn sé feidhm dí-naiscthe ar ais chun a chuid éisteachtaí agus acmhainní a scaoileadh.

Glaodh ar `open(view)` chun dul isteach i leathanach fo. Naiscfeadh `view(body, setTitle, back)` an t-ábhar le `body`, nuashonróidh `setTitle(text)` an teideal, agus tarraingíonn sé feidhm dí-naiscthe ar ais. Glaodh ar `back()` nuair a sábháiltear nó a chéalaítear. I gcás leathanach ilchiseal, úsáidtear `open(view, previous)` chun a shonrú conas an leathanach roimhe a athchruthú; mura dtugtar aon rud, filítear ar an leathanach baile socruithe.
