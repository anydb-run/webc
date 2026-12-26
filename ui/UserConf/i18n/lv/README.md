# Konta iestatījumu sastādīšana pēc vajadzības

Lai izveidotu iestatījumu lapu, izmantojiet `init(load)` un laukus pievienojiet ar `push` rādīšanas secībā. Katra instance tiek konfigurēta neatkarīgi — nepievienotos laukus nerāda. Minimālā konfigurācija prasa tikai vienu lauku.

```js
const settings = init(load).push(nameField(rename))
```

Atverot iestatījumu lapu, vispirms tiek rādīts `Load`, un, kad profils ir gatavs, parādās kopsavilkums. Meniju un dzēšanas apstiprināšanas logu ielādē tikai atverot kontaktpersonu sarakstu — ielādēšanas laikā rāda `Load`. Rediģēšanas komponentes (telefona numura ievade, verifikācijas kods, parole vai attēla apgriešana) tiek ielādētas tikai pārejot uz attiecīgo lapu. Gaidīšanas laikā var atgriezties; novēloti rezultāti neaizvieto pašreizējo lapu.

Demonstrācijā slēdzene «Esha profila attēls» ļauj salīdzināt divus ieejas punktus — augšupielādi un apgriešanu. Izslēdzot un atkal ieslēdzot, tiek atjaunots iepriekš saglabātais profila attēls. Slēdzene ietekmē tikai demonstrāciju; integrācijā rādīšanas stāvokli nosaka profila datu attēla adrese.

## Lauku sastādīšana

`push(...field_li)` atgriež to pašu pievienošanas funkciju un atbalsta kaskādes izsaukumus. Pievienojot laukus, kamēr lapa ir atvērta, esošās ievades un verifikācijas koda atskaitīšana tiek saglabātas.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` ir [Auth](https://webc.site/zh/ui/Auth) komponentes `init`. Var arī tieši izsaukt `const unmount = settings(dom, uid, onSaved, onBack)`. Iesūdot `onBack`, sākumlapā parādās atgriešanās poga. Pēc veiksmīgas saglabāšanas, ja nodota `onSaved`, tā informē ārējo sistēmu par kontu saraksta atjaunošanu. Pametot lapu, izsaukiet `unmount()`.

## Rediģēšanas veidi

- Ja nav profila attēla, tiek rādīts «Profila attēls»; noklikšķinot uz teksta vai zīmuļa, tieši izvēlas attēlu. Ja profila attēls jau ir, noklikšķinot uz attēla vai zīmuļa, pāriet uz [ImgCrop](https://webc.site/zh/ui/ImgCrop), kur var atkārtoti apgriezt vai nomainīt attēlu. Profila attēls tiek atjaunots tikai pēc saglabāšanas.
- Lietotājvārdu rediģē vietas režīmā, izmantojot [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter — saglabā, Esc — atceļ.
- Paroli un kontaktinformāciju rediģē atsevišķā lapā. Atgriežoties, nesaglabāts saturs tiek dzēsts. Iestatījumu sākumlapā rāda tikai galveno e-pasta adresi un galveno tālruņa numuru.

## Profila datu lasīšana

`load(uid, signal)` atgriež `[lietotājvārds, e-pasta adreses, tālruņa numuri, profila attēla adrese, vai ir iestatīta parole]`. Katrs kontakta ieraksts ir `[vērtība, vai ir galvenais]`. Katram kontakta veidam ir viens galvenais ieraksts; tukšs saraksts — `[]`, nav profila attēla — tukša virkne. Paroli neatgriežiet.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` ir tās rindiņas lietotāja ID, kas atver iestatījumus, — tā var atšķirties no pašreizējā konta. Serverim ir jāpārbauda pieteikšanās statuss un darbības tiesības, izmantojot šo ID. Neizdevušos ielādes var atkārtot; pametot iestatījumu lapu, ielāde tiek atcelta un novēloti rezultāti tiek ignorēti.

## Saglabāt datus

Atsauces funkcija var tieši atgriezt rezultātu vai arī atgriezt Promise. Izņemot failu augšupielādi un verifikācijas koda nosūtīšanu, veiksmīgas saglabāšanas gadījumā tiek atgriezts `1`, noraidīšanas gadījumā – `0`, bet pieprasījuma izņēmums tiek tieši izmests. Neveiksmes gadījumā ievadītie dati tiek saglabāti. Saglabāšanas laikā atkārtota iesniegšana ir aizliegta. Pēc atsauces funkcijas atgriešanas vai modālā loga aizvēršanas jau iesniegtās darbības turpina izpildīties, un pēc to veiksmīgas pabeigšanas ārējā vide joprojām tiek informēta par nepieciešamību atjaunināt.

- `rename(uid, name)` saglabā lietotājvārdu, noņemot sākumā un beigās esošos tukšos simbolus; tas atbilst konta sarakstā parādāmajam vārdam.
- `upload(uid, file)` pieņem apgriezto 512 × 512 PNG failu. Veiksmīgas augšupielādes gadījumā atgriež parādāmo profila attēla adresi, bet neveiksmīgas — tukšu virkni. Profila attēla parādīšanu var pielāgot, izmantojot `avatarField(upload, renderAvatar)`, kur `renderAvatar(dom, url)` atgriež atinstalēšanas funkciju. Profila attēla adresei jābūt pieejamai no audekla. Ja parādāmā vērtība ir resursa identifikators, var norādīt arī trešo parametru `source(value, container)`, kas atgriež lasāmu attēla adresi.
- `avatarField(upload, renderAvatar, source, min_size)` ceturtajā parametrā var norādīt minimālo apgriešanas malas garumu oriģinālajā attēlā. Pēc noklusējuma saglabā 256 pikseļus 2 reizes palielinātā rādījumā. Izmantojot noklusējuma atveidošanu, var rakstīt `avatarField(upload, undefined, undefined, 320)`. Ja attēla dekodešana neizdodas vai tā izmērs ir par mazu, to nevar saglabāt.
- `changePassword(uid, current, next)` maina paroli. Iestatot paroli pirmo reizi, `current` ir tukša virkne. Saskarne divreiz pārbauda jauno paroli, bet serveris pārbauda gan esošo, gan jauno paroli.

## Vairākas e-pasta adreses un tālruņa numuri

Abi kontaktu veidi izmanto vienu un to pašu darbību kopumu. Pirmajā klikšķī uz zīmuļa kontakts tiek pievienots tieši. Ja ieraksts jau pastāv, klikšķis uz zīmuļa atver pārvaldības sarakstu, kur apakšā esošās “+” pogas izmantošana ļauj pievienot papildu ierakstus. Katru ierakstu var rediģēt. Pārējo ierakstu izvēlnē var norādīt galveno kontaktu vai apstiprināt tā dzēšanu. Lai dzēstu galveno kontaktu, vispirms par galveno jāpadara cits ieraksts.

- `send(uid, value, signal)` nosūta verifikācijas kodu uz jaunu e-pasta adresi vai tālruņa numuru un atgriež sekundes, kas jānogaida, pirms kods var tikt nosūtīts vēlreiz. Neveiksmīgas nosūtīšanas gadījumā tiek izraisīts izņēmums. Rediģēšanas atcelšanas laikā nosūtīšana tiek pārtraukta. Tālruņa numurā ietilpst starptautiskais priekšskaitlis, piemēram, `+8613900000000`.
- `save(uid, previous, value, code)` verificē un pievieno vai aizstāj kontaktu. Pievienojot, `previous` ir tukša virkne, un pirmais ieraksts automātiski kļūst par galveno. Aizstājot, tiek saglabāts iepriekšējais galvenā statuss.
- `primary(uid, value)` norādīto vērtību padara par šā tipa vienīgo galveno kontaktu. Iepriekšējais galvenais kontakts tiek saglabāts kā parasts kontakts.
- `remove(uid, value)` dzēš ne galveno kontaktu.

## Paplašināšana

`settings.push(customField)` pievieno pielāgotu komponentu. `customField(dom, uid, profile, onSaved, open)` saņem pieslēgšanas mezglu, lietotāja ID, pašreizējo profila informāciju, atjaunināšanas atgriezenisko saiti un funkciju apakšlapas atvēršanai. Komponentu var kombinēt ar [EditRow](https://webc.site/zh/ui/EditRow). Pēc sekmīgas saglabāšanas jāizsauc `onSaved?.()`, un funkcijai jāatgriež atinstalēšanas funkcija, lai atbrīvotu paša klausītājus un resursus.

Lai pārietu uz apakšlapu, izsauciet `open(view)`. `view(body, setTitle, back)` pieslēdz saturu `body` ietvarā, izsaukot `setTitle(text)` atjaunina virsrakstu, un atgriež atinstalēšanas funkciju. Pēc sekmīgas saglabāšanas vai atcelšanas tiek izsaukts `back()`. Vairāku līmeņu lapām ar `open(view, previous)` var norādīt, kā atjaunot iepriekšējo lapu; ja tas netiek norādīts, tiek atgriezts uz iestatījumu sākumlapu.
