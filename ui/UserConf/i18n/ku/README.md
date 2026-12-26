# Rêxistina Mîhengên Hesabê Li Gorî Hewêjê

Bi `init(load)` rûpêla mîhengan çêkin; bi rêza xuyakirinê `push` qadîran bikin. Her nimûne bi awayekî serbixwe tê mîhengkirin; qadên nehatiye zêdekirin nayên xuyakirin. Mîhengê herî kêm tenê yek qad diguhe.

```js
const settings = init(load).push(nameField(rename))
```

Dema rûpêla mîhengan vedibe, pêşî `Load` tê xuyakirin; piştî agihan amade bin, kûrdanêk tê xuyakirin. Menû û qutiya erêkirina jêbirinê tenê dema lîsteya girêdayîyan vedibe tê barkirin; di dema barkirinê de `Load` tê xuyakirin. Pêkhateyên navxeta hejmara telefonê, kodê piştrastkirinê, şifrer an jî kerîngirina wêneyê tenê dema rûpêla sererastkirinê tê barkirin. Di dema çavdêriyê de dikare vegerin; encamên derêkirî rûpêla niha nayên serkevtin.

Di nîşandêr de, guherîna «Wêneya Profîlê Heye» ji bo berhevdana du rêwiyên barkirinê û kerîngirînê tê bikaranîn. Piştî girtin û veavakirinê, wêneya profîlê ya dîrokê tê vegerandin. Guherîn tenê nîşandêrê bandor dike; dema girêdanê, ewqeya wêneya profîlê di agihan de rewşa xuyakirinê diyar dike.

## Qadên Têkildar

`push(...field_li)` heman fonksiyona montkirinê vedigerîne, bixwestînameya zincîrî destûr dide. Di dema veberxistinê rûpelê de qadên zêde tên zêdekirin; nûvekirinên heyî û demjimêra vegerrîna kodê piştrastkirinê tên parastin.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` `init` ya [Auth](https://webc.site/zh/ui/Auth) ye. Wekî din dikare rasterast bê xwestin `const unmount = settings(dom, uid, onSaved, onBack)`. Dema `onBack` tê danîn, rûpêla serê bikê bibe girtina vegerandinê. Piştî sepandina serkeftî, `onSaved` ya vebijêrkî tê xwestin da ku lîsteya hesabên derve nûve bike. Dema rûpelê tê terckirin, `unmount()` tê xwestin.

## Awayê edîtkirinê

- Dema wêneyek tune be, «wêne» tê nîşandan; bi klîkkirina nivîsê an qelemê rasterast wêneyek hilbijêre. Dema wêne hebe, bi klîkkirina wêneyê an qelemê bikeve [ImgCrop](https://webc.site/zh/ui/ImgCrop), li wir wêneyê ji nû ve bipêçî an biguherîne. Piştî tomarkirinê wêne tê nûkirin.
- Navê bikarhênerê bi [InlineEdit](https://webc.site/zh/ui/InlineEdit) li cihê xwe tê edîtkirin. Bi Enterê tomar bike, bi Escê betelîne.
- Şîfre û agahiyên têkiliyê di rûpela serbixwe de tên sererastkirin. Dema vegerê, naveroka ku nehatiye şandin tê avêtin. Rûpela sereke ya erêkaran tenê e-nameya sereke û hejmara têlefonê ya sereke nîşan bide.

## Xwendina agahiyan

`load(uid, signal)` `[navê bikarhêner, lîsteya e-nameyan, lîsteya hejmarên telefonê, URL-ê portre, şîfrê hate danîn yan nê]` vedigere. Her têkiliyeke têkilîyê wek `[nirx, serekî yan nê]` ye. Her cureya têkilîyê de serekîyek heye, lîsteya vala bi `[]` tê nîşandan, portre tune be bi rêzeke vala tê nîşandan. Şîfrê ne vedigerîne.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` ID-ya bikarhênera ku di rêza vebûna mîhengan de ye, dibe ku ji hesabê niha cuda be. Alî-ya serverê divê li gorî vê ID-ê rewşa kirêtbûnê û destûrên çalakkirinê binihêrin. Heke barkirin bisekine, dikare ji nû ve were mezûnkirin; dema ji pelana mîhengan derkeve, barkirin tê betal kirin û encamên derê hatî tê paşguh kirin.

## Tomarkirina daneyan

Callback dikare rasterast encamê vegerîne, an jî Promise vegerîne. Ji bilî barkirinê û şandina koda piştrastkirinê, tomarkirina serkeftî `1` vedigerîne, redkirin `0` vedigerîne, û xeletiya daxwazê rasterast tê avêtin. Di têkçûnê de agahiyên têketinê tên parastin. Di dema tomarkirinê de şandina dubare qedexe ye. Piştî vegerandinê an girtina pencereyê, operasyonên ku hatine şandin berdewam dikin, û piştî serkeftinê jî ji derve re nûvekirin tê ragihandin.

- `rename(uid, name)` navê bikarhênerê ku valahiyên ji destpêk û dawî hatine rakirin tomar dike; ev bi navê nîşandanê yê di lîsteya hesabê de hevaheng e.
- `upload(uid, file)` pelê PNG yê qutkirî bi pîvana 512 × 512 wergire. Di serkeftinê de navnîşana avatarê ya nîşandanbar vedigerîne, di têkçûnê de zincîreke vala vedigerîne. Hûn dikarin `avatarField(upload, renderAvatar)` ji bo nîşandana xwerû ya avatarê bikar bînin; `renderAvatar(dom, url)` fonksiyonek paqijkirinê vedigerîne. Divê navnîşana avatarê ji aliyê canvas ve were xwendin. Heke nirxa nîşandanê naskerê çavkaniyê be, hûn dikarin parametreya sêyem `source(value, container)` jî derbas bikin da ku navnîşana wêneyê ya xwendinbar vegerîne.
- Parametreya çarem a `avatarField(upload, renderAvatar, source, min_size)` destûr dide ku dirêjahiya herî kurt a qutkirinê li ser wêneya orîjînal were diyarkirin. Bi awayê standard, bi mezinahiya nîşandanê ya 2 caran, 256 piksel tên parastin. Dema renderkirina standard tê bikaranîn, dikare wekî `avatarField(upload, undefined, undefined, 320)` were nivîsîn. Heke dekodkirina wêneyê têkçe be an pîvan têr neke, tomarkirin ne mimkun e.
- `changePassword(uid, current, next)` şîfreyê diguherîne. Di sazkirina yekem a şîfreyê de `current` zincîreke vala ye. Rûber şîfreyên nû du caran kontrol dike, û server şîfreyê heyî û şîfreyê nû piştrast dike.

## Çend e-name û jimareyên telefonê

Her du cureyên agahiyên têkiliyê heman rêbaza xebatê parve dikin. Di cara yekem de, bi tikandina nîşana qelemê rasterast tê zêdekirin. Heke tomar hebe, bi tikandina qelemê tê çûna lîsteya rêveberiyê; bi tîpa zêdekirinê ya li jêr dikarin tomarên din bên zêdekirin. Her tomar dikare were sererastkirin. Di menûya yên din de dikare wekî ya sereke were danîn an jî ji holê were rakirin. Ji bo rakirina ya sereke, divê pêşî yek din wekî ya sereke were danîn.

- `send(uid, value, signal)` koda piştrastkirinê ji bo e-name an jimareya telefonê ya nû dişîne û dema bendê ya ji bo şandina dubare bi çirkeyan vedigerîne. Di têkçûna şandinê de exception tê avêtin. Dema sererastkirin bê betalkirin, şandin jî tê rawestandin. Jimareyên telefonê kodê navneteweyî dihewînin, wekî `+8613900000000`.
- `save(uid, previous, value, code)` agahiyên têkiliyê piştrast dike û zêde an cihê wan digire. Di zêdekirinê de `previous` zincîreke vala ye, û tomarê yekem bixweber dibe ya sereke. Di guherandinê de rewşa sereke ya berê tê parastin.
- `primary(uid, value)` nirxa diyarkirî wekî ya sereke ya tenê ya vê cureyê datîne. Ya sereke ya berê wekî tomarê asayî dimîne.
- `remove(uid, value)` tomarên ne-sereke ji holê radike.

## Berfirehkirin

`settings.push(customField)` pêkhateyeke xwerû zêde dike. `customField(dom, uid, profile, onSaved, open)` nodeya montajê, ID-ya bikarhêner, profîla heyî, callback-a nûvekirinê û fonksiyona vekirina rûpela jêrîn werdigire. Pêkhate dikare bi [EditRow](https://webc.site/zh/ui/EditRow) re were kombînekirin; piştî tomarkirina serkeftî `onSaved?.()` tê gazîkirin, û fonksiyonek paqijkirinê vedigerîne da ku guhdarî û çavkaniyên xwe berde.

Bi gazîkirina `open(view)` tê çûna rûpela jêrîn. `view(body, setTitle, back)` naverê di `body` de montaj dike, bi gazîkirina `setTitle(text)` sernavê nû dike, û fonksiyonek paqijkirinê vedigerîne. Piştî tomarkirina serkeftî an betalkirinê `back()` tê gazîkirin. Ji bo rûpelên pir-qatî, hûn dikarin `open(view, previous)` bikar bînin da ku awayê ji nû ve avakirina rûpela berê diyar bikin; heke neyê diyarkirin, rûpela sereke ya mîhengana tê vegerandin.
