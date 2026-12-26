# Socraichte cunntais: cruinneachadh air feum

Creadhaich duilleag socraichte le `init(load)` agus cuir raointean ris le `push` anns an òrdugh seallaidh. Bidh gach eintinn air a chumail gu neo-eisimeach; chan eil raon nach eil air a chur ris ri sealltainn. Chan fheum an socraichte as lugha ach aon raon.

```js
const settings = init(load).push(nameField(rename))
```

Nuair a thèid an duilleag socraichte a fosgladh, seall `Load` an toiseach, agus nuair a bhios an stuth deise, seall coitcheannachd. Cha thèid an clàr agus bogha dearbhaidh dhubhaidh a luchdachadh ach nuair a thèid liosta nan fàgailt a fosgladh, le `Load` a' sealltainn fad 's a tha e a' luchdadh. Cha thèid na co-phàirtean guhail airson sreap àireamh fòn, còd dearbhaidh, facal-faire no gearradh dealbh a luchdachadh ach nuair a thèid a-steach don duilleag dheasachaidh. Faodaidh tu tilleadh fad 's a tha thu a' feadhainn; chan eil toradh meòrach a' sgaradh bhon duilleag làithreach.

Tha an sgòth «Avatar ann mu thràth» san taisbeanadh airson na dà dhòrr, sgaoileadh is gearradh, a choimeas. Ma dhùineas tu e agus fosglas tu e a-rithist, tillidh an t-avatar a chaidh a shàbhaladh mu dheireadh. Tha an sgòth a' bhuaidh air an taisbeanadh a-mhàin; nuair a nì thu ceangal, bidh seòladh an t-avatar sa stuth a' toirt seachad an t-suidheachadh seallaidh.

## Raointean cruinneachail

Thilleadh `push(...field_li)` an aon ghnìomh ceanglaidh, a' cur taic ris gairm lanair. Ma chuireas tu raointean ris fad 's a tha an duilleag fosga, cumaidh e na sreapan làithreach agus cunntadair-dheth a' chòd dearbhaidh.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

Tha `initAuth` na `init` do [Auth](https://webc.site/zh/ui/Auth). Faodaidh tu `const unmount = settings(dom, uid, onSaved, onBack)` a ghairm gu dìreach. Nuair a chuireas tu `onBack` ris, seallaidh cnaipe tilleadh air a' phrìomh-dhuilleag. Air soirbheachas sàbhail, gairm an `onSaved` (roghnach) gus an liosta chunntasan a-muigh a bhrosachadh. Air an duilleag fhàgail, gairm `unmount()`.

## Dòighean deasachaidh

- Nuair nach eil avatar ann, seall «Avatar», briog an teacsa no a' pheansan gus dealbh a thaghadh gu dìreach. Ma tha avatar ann mu thràth, briog an dealbh no a' pheansan gus tighinn a-steach do [ImgCrop](https://webc.site/zh/ui/ImgCrop), far am faod thu a gheadhadh a-rithist no eadar-dhealachadh. Chan eil an avatar air a bhrosachadh ach an dèidh sàbhail.
- Deasaich an t-ainm-chleachdaiche sa phlè le [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter airson sàbhail, Esc airson cur-dheth.
- Deasaich facal-faire agus dòighean fàgailt air duilleagan neo-eisimeach. Nuair a thilleas tu, fuasgail an susbaint nach eil air a chur. Seallaidh a' phrìomh-dhuilleag socraichte an seòladh puist-d prìomh is an àireamh fhon prìomh a-mhàin.

## An stuth a leughadh

Thilleadh `load(uid, signal)` `[ainm-chleachdaiche, liosta seòladhan puist-d, liosta àireamhan fòn, seòladh avatar, an eil facal-faire air a shuidheachadh]`. Tha gach dòigh fàgailt na `[luach, an eil e prìomh]`. Tha aon rud prìomh aig gach seòrsa fàgailt; cleachd `[]` airson liosta fhalamh, agus string fhalamh ma chan eil avatar ann. Na thille facal-faire.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

Is e ID a' chleachdaiche air an t-sreath a bha a' fosgladh nan socraichte a th' ann an `uid`, faodaidh e a bhith eadar-dhealaichte bhon chunntas làithreach. Bu chòir don t-seirbheis an suidheachadh logaidh-a-steach agus ceadan obrachaidh a dhearbhadh a rèir an ID sin. Ma theip a' luchdachaidh, faodaidh tu feuchainn a-rithist; ma fhuasglas tu an duilleag socraichte, cuiridh e an t-luchdadh dheth agus èistheachd ris an toradh meòrach.

## An stuth a shàbhaladh

Faodaidh an airson toradh a thilleadh gu dìreach no Promise. A bharrachd air sgaoileadh is còd dearbhaidh a chur, ma searbhas an sàbhail, tilleadh `1`; ma thèid a dhìteadh, tilleadh `0`; ma thogras tu gèar, thoguir e gu dìreach. Ma theip, cum ris an t-sreap. Chan eil sgiobadh a-rithist ceudraichte fad 's a tha an sàbhail a' ruith. An dèidh tilleadh no an uinneag bhrùite a dhùnadh, leanar na gnìomhan a chaidh a chur, agus air soirbheachas, bruidhnidh e mu bhrosachadh a-muigh a dh'aithghearr.

- Sàbhail `rename(uid, name)` an t-ainm-chleachdaiche le na ball aig a' chiad agus an deireannach air an toirt air falbh, a' freagairt ris an ainm seallaidh anns an liosta chunntasan.
- Gabhaidh `upload(uid, file)` faile PNG 512 × 512 a chaidh a gheadhadh. Air soirbheachas, tilleadh seòladh avatar a chaidh a shealltainn; ma theip, tilleadh string fhalamh. Cleachd `avatarField(upload, renderAvatar)` airson sealladh pearsantaichte air an t-avatar, thilleadh `renderAvatar(dom, url)` ghnìomh dhiùrachaidh. Feumar an seòladh avatar faicinn le cànabhas. Ma tha an luach seallaidh na chomharra goireis, faodaidh tu an t-argamaid a dh'fho-dhè a chur, `source(value, container)`, gus seòladh dealbh a chaidh a leughadh a thilleadh.
- Faodaidh an argamaid cheathramh do `avatarField(upload, renderAvatar, source, min_size)` an t-aghaidh as lugha airson a gheadhadh air an t-sreath tùrail a ghairm. Dìreach a rèir 2 uair seallaidh, cum 256 picilean. Nuair a thathar a' cleachdadh an cleachdadh àbhaisteach, sgrìobh `avatarField(upload, undefined, undefined, 320)`. Ma theip a' dheth-chodachadh no chan eil gu leòr meud, chan eil comas sàbhail.
- Atharraich `changePassword(uid, current, next)` facal-faire. Nuair a chuireas tu facal-faire a' chiad uair, is e string fhalamh `current`. Dearbhaich an eagrachaidh an facal-faire ùr dà uair, agus dearbhaich an t-seirbheis an facal-faire làithreach is an facal-faire ùr.

## Seòlaidhean puist-d agus àireamhan fòn ioma

Bidh an dà sheòrsa fàgailt a' cleachdadh an aon sheata gnìomhan. A' chiad bhriogadh air a' pheansan, cuiridh e gu dìreach. Ma tha teacsa ann mu thràth, briog a' pheansan gus tighinn a-steach do liosta riaghtaidh, far as urrainn dhaibh an cnaipe le lùb aig a' bhonn a chleachdadh gus barrachd a chur ris. Faodaidh tu gach aon a dheasachadh. Faodaidh clàr nan eile a bhith air a shuidheachadh mar phrìomh no a bhith air a dhearbhadh gus a thoirt air falbh. Gus am prìomh a thoirt air falbh, suidhich an tè eile mar phrìomh an toiseach.

- Cuiridh `send(uid, value, signal)` còd dearbhaidh gu seòladh puist-d ùr no àireamh fòn ùr, agus thilleadh àireamh de dhìogan feitheamh airson a chur a-rithist. Ma theip a' chur, thog e gèar. Ma chuireas tu an deasachadh dheth, stad a' chur. Tha àireamh fòn a' gabhail a-steach roinn eadar-nàiseanta, eis. `+8613900000000`.
- Dearbhaich `save(uid, previous, value, code)` agus cuir ris no cuir an àite dòigh fàgailt. Nuair a chuireas tu ris, is e string fhalamh `previous`, agus bidh a' chiad aon gu fèin-ghluasadach na phrìomh. Nuair a chuireas tu an àite, cumar an t-suidheachadh prìomh tùrail.
- Suidhich `primary(uid, value)` an luach sònraichte mar an aon rud prìomh den t-seòrsa sin. Cumar an rud prìomh tùrail mar rud àbhaisteach.
- Thoir `remove(uid, value)` air falbh na nithean nach eil prìomh.

## Leudachadh

Cuir `settings.push(customField)` ris co-phàirt pearsaichte. Gheibh `customField(dom, uid, profile, onSaved, open)` nod ceanglaidh, ID chleachdaiche, stuth làithreach, airson ùrachaidh agus gnìomh fo-dhuilleag a fosgladh. Faodaidh a' cho-phàirt [EditRow](https://webc.site/zh/ui/EditRow) a chur còmhla, air soirbheachas sàbhail gairm `onSaved?.()`, agus thilleadh ghnìomh dhiùrachaidh gus faireachd is goireis a leigeil ma thèid e.

Gairm `open(view)` gus tighinn a-steach do fo-dhuilleag. Ceangail `view(body, setTitle, back)` susbaint ann an `body`, gairm `setTitle(text)` gus an tiotal a bhrosachadh, agus thilleadh ghnìomh dhiùrachaidh. Air soirbheachas no cur-dheth, gairm `back()`. Airson duilleagan ioma-shlèibhe, cleachd `open(view, previous)` gus innse mar a dh'ath-thògais thu an duilleag roimhe; ma dh'fheumas tu e, till gu prìomh-dhuilleag nan socraichte.
