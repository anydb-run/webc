# Kombinoni përgaditjet e llogarisë sipas nevojës

Përdorni `init(load)` për të krijuar faqen e përgaditjeve dhe `push` fushat sipas rendit të shfaqjes. Çdo instancë konfigurohet veçmas; fushat që s'kanë shtuar nuk shfaqen. Konfigurimi minimal kërkon vetëm një fushë.

```js
const settings = init(load).push(nameField(rename))
```

Kur hapet faqja e përgaditjeve, fillimisht shfaqet `Load`; pasi të dhënat të jenë gati, shfaqet përmbledhja. Menuja dhe dritarja e konfirmimit të fshirjes ngarkohen vetëm kur hapet lista e kontakteve; gjatë ngarkimit shfaqet `Load`. Kur hyhet në faqen e redaktimit, ngarkohen komponentët përkatës: hyrja e numrit të celularit, kodi i verifikimit, fjalëkalimi ose prurja e imazhit. Gjatë pritjes mund të kthehemi, dhe rezultatet e vonuara nuk i mbulojnë faqen aktuale.

Ndrhyeshi 「Avatar ekzistues」 në demonstrim shërben për të krahasuar dy shtesat: ngarkimin dhe prurjen. Nëse mbyllet dhe hapet përsëri, rikthehet avatari i ruajtur më parë. Ndrhyeshi ndikon vetëm demonstrimin; kur integrohet, gjendja e shfaqjes përcaktet nga adresa e avatarit në profil.

## Kombinimi i fushave

`push(...field_li)` kthen të njëjtën funksion të montimit, mbështet thirrjet e zinxhira. Gjatë hapjes së faqes, fushat e shtuaja, hyrjet ekzistuese dhe numëruesi kthimor i kodit të verifikimit ruhen.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` është `init` i [Auth](https://webc.site/zh/ui/Auth). Mund të thërrhet edhe drejtpërdrejt: `const unmount = settings(dom, uid, onSaved, onBack)`. Kur kalohet `onBack`, faqja kryesore shfaq butonin e kthimit. Pas ruajjes me sukses, thërrhet funksioni i opcionit `onSaved` për të njoftuar jashtë për përditësimin e listës së llogarive. Kur largohet faqja, thërrret `unmount()`.

## Mënyrat e redaktimit

- Pa avatar, shfaqet 「Avatar」; duke shtypur tekstin ose shpatullën, zgjidh direkt imazhin. Me avatar ekzistues, duke shtypur imazhin ose shpatullën, hyni në [ImgCrop](https://webc.site/zh/ui/ImgCrop), ku mund të ripruni ose të zëvendësoni imazhin. Avatari përditësohet vetëm pas ruajjes.
- Emri i përdoruesit redaktohet në vend me [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter ruaj, Esc anulo.
- Fjalëkalimi dhe kontaktet redaktohen në faqe të veçanta. Kur kthehemi, përmbajtjet e paciluara hiqen. Faqja kryesore e përgaditjeve shfaq vetëm email-in kryesor dhe numrin kryesor të celularit.

## Leximi i profilit

`load(uid, signal)` kthen `[emri i përdoruesit, lista e email-eve, lista e numrave të celularit, adresa e avatarit, nëse është vendosur fjalëkalim]`. Çdo kontakt është `[vlera, nëse është kryesor]`. Çdo lloj kontakti ka një element kryesor; lista bosh përdor `[]`, pa avatar përdor vargu bosh. Mos ktheni fjalëkalimin.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` është ID e përdoruesit të rreshtit nga i cili u hapën përgaditjet dhe mund të ndryshojë nga llogaria aktuale. Shërbësi duhet të verifikojë gjendjen e identifikimit dhe lejet e veprimeve sipas këtij ID. Dështimi i ngarkimit mund të ripërsëritet; largimi nga faqja e përgaditjeve anulon ngarkimin dhe e injoron rezultatin e vonuar.

## Ruajtja e të dhënave

Kthimi i thirrjes mund të kthejë rezultatin drejtpërdrejt ose një Promise. Përveç ngarkimit dhe dërgimit të kodit të verifikimit, ruajtja e suksesshme kthen `1`, refuzimi kthen `0`, ndërsa përjashtimet e kërkesës hidhen drejtpërdrejt. Në dështim, hyrjet ruhen. Gjatë ruajtjes, dorëzimi i përsëritur ndalohet. Pas kthimit ose mbylljes së dritares pop-up, veprimet e dorëzuara vazhdojnë të ekzekutohen; pas suksesit, njoftohet përsëri për përditësim të jashtëm.

- `rename(uid, name)` ruan emrin e përdoruesit pas heqjes së hapësirave të tepërta në fillim dhe në fund; ky emër përkon me emrin e shfaqur në listën e llogarive.
- `upload(uid, file)` pranon një skedar PNG të prerë me përmasa 512 × 512. Në sukses kthen adresën e avatarit të shqiptueshëm; në dështim kthen varg të zbrazët. Mund të përdoret `avatarField(upload, renderAvatar)` për të personalizuar shfaqjen e avatarit; `renderAvatar(dom, url)` kthen funksionin e çinstalimit. Adresa e avatarit duhet të jetë e lexueshme nga canvas. Nëse vlera e shfaqur është identifikues burimi, mund të kalohet edhe parametri i tretë `source(value, container)` për të kthyer adresën e figurës së lexueshme.
- Parametri i katërt i `avatarField(upload, renderAvatar, source, min_size)` mund të specifikojë gjatësinë minimale të skajit të prerë në figurën origjinale. Parazgjedhja ruaj 256 pikselë me shkallëzim 2x. Kur përdoret paraqitja parazgjedhëse, mund të shkruhet `avatarField(upload, undefined, undefined, 320)`. Nëse dekodimi i figurës dështon ose përmasat janë të pamjaftueshme, ruajtja nuk është e mundur.
- `changePassword(uid, current, next)` ndryshon fjalëkalimin. Kur fjalëkalimi vendoset për herë të parë, `current` është varg i zbrazët. Ndërfaqja verifikon dy herë fjalëkalimin e ri, ndërsa serveri verifikon fjalëkalimin aktual dhe atë të ri.

## Shumë adresa emaili dhe numra telefonikë

Dy llojet e mënyrave të kontaktit përdorin të njëjtat veprime. Klikimi i parë i llapsës shton drejtpërdrejt. Kur ekziston tashmë një regjistër, klikimi i llapsës hap listën e menaxhimit; butoni me shenjën plus në fund mund të shtojë regjistra shtesë. Çdo regjistër mund të redaktohet. Menuja e elementeve të tjerë mund t'i caktojë si kryesor ose të konfirmojë heqjen. Për të hequr elementin kryesor, fillimisht caktoni tjetërin si kryesor.

- `send(uid, value, signal)` dërgon kodin e verifikimit te adresa e re e email-it ose numri i telefonit dhe kthen numrin e sekondave të pritjes për përsëritjen e dërgesës. Në dështim të dërgimit, hidhet një jashtëzakonisht. Anullimi i redaktimit e ndalon dërgimin. Numri i telefonit përfshin prefiksin e rajonit ndërkombëtar, p.sh. `+8613900000000`.
- `save(uid, previous, value, code)` verifikon dhe shton ose zëvendëson mënyrën e kontaktit. Kur shtohet, `previous` është vargu bosh dhe regjistri i parë bëhet automatikisht element kryesor. Kur zëvendësohet, ruhet statusi i mëparshëm kryesor.
- `primary(uid, value)` cakton vlerën e specifikuar si element i vetëm kryesor për atë lloj. Elementi kryesor i mëparshëm ruhet si element i zakonshëm.
- `remove(uid, value)` largon elementet jo kryesore.

## Zgjerim

`settings.push(customField)` shton një komponentë të personalizuar. `customField(dom, uid, profile, onSaved, open)` merr nyjën e montimit, ID-në e përdoruesit, profilin aktual, thirrjen e rikthimit për të rifreskuar dhe funksionin për të hapur nënfaqen. Komponenti mund të përdorë [EditRow](https://webc.site/zh/ui/EditRow), pas ruajtjes së me sukses thërrret `onSaved?.()`, dhe kthen një funksion shkëputjeje për të lëshuar monitorimet dhe burimet e vetë.

Thirr `open(view)` për të hyrë në nënfaqen. `view(body, setTitle, back)` monton përmbajtjen brenda `body`, thirr `setTitle(text)` për të përditësuar titullin, dhe kthen një funksion shkëputjeje. Thirr `back()` kur ruajtja bëhet me sukses ose anulohet. Për faqet me shumë shtresa, mund të përdorësh `open(view, previous)` për të specifikuar se si të rikrihet faqja e mëparshme; kur lëhet bosh, kthehet në faqen kryesore të cilësimeve.
