# Kontu-ezarpenak behar den moduan konbinatzea

`init(load)` erabiliz ezarpen-orria sortu, eta eremuak erakusteko ordenan `push` egin. Instantzia bakoitzak bere konfigurazio independentea du; ez gehitutako eremuak ez dira erakutsiko. Konfigurazio minimoak eremu bakarra behar du.

```js
const settings = init(load).push(nameField(rename))
```

Ezarpenetako orria irekitzean, lehenik `Load` erakusten da; datuak prest daudenean, laburpena bistaratzen da. Harremanen zerrenda irekitzean soilik kargatzen dira menua eta ezabatzeko berrespen-koadroa; kargatzean, `Load` erakusten da. Editatzeko orrian sartzean soilik kargatzen dira dagokien telefono-zenbakiaren sarrera, egiaztapen-kodea, pasahitza edo irudiak mozteko osagaia. Itxaronaldian atzera egin daiteke, eta berandu iritsitako emaitzek ez dute uneko orria gainidatziko.

Demonstrazioan, «Profil-argazkia badago» etengailua gora kargatzeko eta mozteko bi sarbide moduak alderatzeko erabiltzen da. Itxi eta berriz irentzean, azken aldiz gordetako profil-argazkia berreskuratuko da. Etengailuak demostrazioan baino ez du eragin; integrazioan, datuetako profil-argazkiaren helbideak erabakitzen du erakusteko egoera.

## Eremu konbinatuak

`push(...field_li)` funtzio muntatzaile bera itzultzen du, eta deialdi kateatuak onartzen ditu. Orria irekidura bitartean eremuak gehitzean, dagoen sarrerak eta egiaztapen-kodearen atzerako kontaketa gordetzen dira.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` [Auth](https://webc.site/zh/ui/Auth) ataleko `init` funtzioa da. Zuzenean deitu ahal da, halaber: `const unmount = settings(dom, uid, onSaved, onBack)`. `onBack` pasatzean, hasierako orrian itzulera-botoia erakusten da. Gorde ondoren, aukerako `onSaved` deitzen da kanpoko kontu-zerrenda freskatzeko. Orriatik irten ondoren, deitu `unmount()` funtzioari.

## Editatzeko modua

- Avatarik ez badago, «Avatar» agertzen da; testua edo lapizarra sakatuz zuzenean irudi bat aukeratu daiteke. Avatar bat badago, irudia edo lapizarra sakatuz [ImgCrop](https://webc.site/zh/ui/ImgCrop) panelera sartu eta berriro moztu edo irudia alda daiteke. Gordeta avatarra eguneratzen da.
- Erabiltzaile izena [InlineEdit](https://webc.site/zh/ui/InlineEdit) bidez gune berean editatu daiteke. Enter sakatzean gordetzen da, Esc sakatzean desegin daiteke.
- Pasahitzak eta kontaktu-datuak orri banakatuan editatzen dira. Atzera itzulita ez-ebidarazitako edukia baztertzen da. Ezarpenen orri nagusian posta elektroniko nagusia eta telefono-zenbaki nagusia soilik erakusten dira.

## Datuak kargatzea

`load(uid, signal)` honako hau itzultzen du: `[erabiltzaile izena, e-posta zerrenda, telefono-zenbaki zerrenda, avatar helbidea, pasahitza ezarrita dagoen ala ez]`. Kontaktu-datu bakoitza `[balioa, nagusia den ala ez]` da. Kontaktu-mota bakoitzak elementu nagusi bakarra du, zerrenda hutsa `[]` erabiltzen da, eta avaterrerik ez badago kate hutsa erabiltzen da. Pasahitza ez da itzultzen.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` ezarpenak irekitzeko erabilitako lerroko erabiltzaile IDa da, eta une honetako kontutik desberdina izan daiteke. Zerbitzariak ID horrekin saio-egoera eta operazio-baimenak egiaztatu behar ditu. Kargatzeak huts egin badu, berriz saia daiteke; ezarpen-orria utzita kargatzea bertan behera geratzen da eta berandu iritsitako emaitzak baztertzen dira.

## Datuak gordetzea

Deitua emaitza zuzenean itzul dezake edo Promise bat. Igoera eta egiaztapen-kodearen bidalketa salbu, gordetze arrakastak `1` itzultzen du, errefusamenduak `0`, eta eskera-akatsak zuzenean jaurtitzen dira. Akatsa gertatzen denean, sarrera gordetzen da. Gordetze-prozesuaren bitartean bikoiztu bidalketak debekatuta daude. Itzulita edo dialogoa itxita, bidalitako operazioak jarraitzen du eta arrakastaz ematen duenean kanpoaldetik berriro kargatzeko jakinarazten du.

- `rename(uid, name)`-k lehen eta azken espazioak kendutako erabiltzaile-izena gordetzen du, kontu-zerrendako ikusmen-izena.
- `upload(uid, file)`-k moztutako 512 × 512 PNG fitxategi bat jasotzen du. Arrakasta ematen duenean, erakutsi daitekeen avatar-helbidea itzultzen du; akatsa gertatzen denean, kate hutsa. `avatarField(upload, renderAvatar)` erabiliz avatar-erakusketa pertsonalizatu dezakezu; `renderAvatar(dom, url)`-k deskonexio-funtzioa itzultzen du. Avatar-helbidea canvas-ek irakurri behar du. Erakusketa-balioa baliabide-identifikatzailea bada, hirugarren `source(value, container)` parametroa pasatu dezakezu irudi-helbide irakurgarria itzultzeko.
- `avatarField(upload, renderAvatar, source, min_size)`-ren laugarren parametroak jatorrizko irudian murriztu den minimoko aldearen luzera zehazten du. Lehenetsita, 2x erakusteko 256 pixel gordetzen dira. Erakusketa lehenetsia erabiltzen denean, `avatarField(upload, undefined, undefined, 320)` idatz daiteke. Irudia deskodetzen ez bada edo tamaina nahikorik ez bada, gordetzea ez da posible.
- `changePassword(uid, current, next)`-k pasahitza aldatzen du. Pasahitza lehen aldiz ezartzean, `current` kate hutsa da. Interfazeak pasahitza berria bi aldetan egiaztatzen du, eta zerbitzariak pasahitz unekoa eta berria egiaztatzen ditu.

## Posta elektroniko eta telefono zenbaki anitz

Bi modalitateko harreman moduak operazio multzo berbera partekatzen dute. Lehen aldiz pluma-ikurra klikatzean zuzenean gehitzen da. Erregistroak badira, pluma-ikurra klikatzean kudeaketa-zerrendara sartzen da eta behealdeko gehitu botoia erabil daiteke erregistro gehiago gehitzeko. Bakoitza editatu daiteke. Beste eremuen menuan nagusi gisa ezarri edo ezabatzea berretsi daiteke. Nagusia ezabatzeko, lehenik bestea nagusi gisa ezarri behar da.

- `send(uid, value, signal)`-k postak elektroniko edo telefono zenbaki berriari egiaztapen-kodea bidaltzen dio, berrbidaltzeko itxaron-segunduen kopurua itzultzen du. Bidalketa akatsa gertatzen bada, salbuespena jaurtitzen da. Editatzea utzita bidalketa geldiarazten da. Telefono zenbakiak nazioarteko aurrezenbakia dauka, adibidez `+8613900000000`.
- `save(uid, previous, value, code)`-k harreman modua egiaztatzen eta gehitzen edo ordezkatzen du. Gehitzen denean, `previous` kate hutsa da eta lehenbizena automatikoki nagusi gisa ezartzen da. Ordezkatzen denean, lehenagoko nagusitasun-egoera gordetzen da.
- `primary(uid, value)`-k balio zehatza mota horretako nagusia dena gisa ezartzen du. Lehenagoko nagusia eremu arrunt gisa mantentzen da.
- `remove(uid, value)`-k nagusiak ez diren eremuak kentzen ditu.

## Hedatzea

`settings.push(customField)`-k osagai pertsonalizatuak gehitzen ditu. `customField(dom, uid, profile, onSaved, open)`-k muntze-nodoa, erabiltzaile-IDa, uneko datuak, berrkargako deitua eta azpi-orria irekitzeko funtzioa jasoten ditu. Osagaiak [EditRow](https://webc.site/zh/ui/EditRow) konposatu ditzake, gordetzea arrakastaz ematen duenean `onSaved?.()` deitu, eta deskonexio-funtzioa itzuli bere entzuleak eta baliabideak askatzeko.

`open(view)` deituaz azpi-orrira sartzen da. `view(body, setTitle, back)`-k `body` barruan edukia muntzen du, `setTitle(text)` deituaz izenburua eguneratzen du, eta deskonexio-funtzioa itzultzen du. Gordetzea arrakastaz ematen duenean edo utzita, `back()` deitzen da. Geruza-askoko orrietan, `open(view, previous)` erabil dezakezu aurreko orria nola berreraikitzera zehazteko; utzita, ezarpenen lehen orrira itzultzen da.
