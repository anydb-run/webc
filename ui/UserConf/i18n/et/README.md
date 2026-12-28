# Kontoseadistuste vajaduspõhine koostamine

Looge seadistuste leht funktsiooniga `init(load)` ja lisage väljad kuvamisjärjekorras `push`-iga. Iga instants konfigureeritakse eraldi ning lisamata välju ei kuvata. Minimaalseks konfiguratsiooniks piisab ühest väljast.

```js
const settings = init(load).push(nameField(rename))
```

Seadistuste lehe avamisel kuvatakse esmalt `Load`. Kui andmed on valmis, näidatakse ülevaadet. Menüü ja kustutamise kinnituskast laaditakse alles kontaktide loendi avamisel; laadimise ajal kuvatakse `Load`. Redigeerimislehele minnes laaditakse vastavalt telefoninumbri sisestus, kontrollkoodi, parooli või pildi kärpimise komponent. Ootamise ajal saab tagasi minna ning hilinenud tulemused ei asenda aktiivset lehte.

Demos olev lüliti „Juba olemasolev avatar“ võrdleb üleslaadimise ja kärpimise võimalust. Kui see välja lülitada ja uuesti sisse lülitada, taastatakse viimati salvestatud avatar. Lüliti mõjutab ainult demot; integreerimisel määrab kuvamise oleku andmetes sisalduv avatari aadress.

## Väljade koostamine

`push(...field_li)` tagastab sama kinnitamise funktsiooni ja toetab ahelkutsusid. Lehe avamise ajal lisatud väljad säilitavad olemasolevad sisestused ja kontrollkoodi tagasilugemise.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` on [Auth](https://webc.site/zh/ui/Auth) funktsiooni `init`. Samuti võib otse kutsuda `const unmount = settings(dom, uid, onSaved, onBack)`. Kui edastada `onBack`, kuvatakse avalehel tagasinupp. Pärast edukat salvestamist kutsutakse valikulist `onSaved`-i, et teavitada välispoolt konto loendi värskendamisest. Lehelt lahkudes kutsutakse `unmount()`.

## Redigeerimisviisid

- Kui avatar puudub, kuvatakse tekst „Avatar“. Teksti või pliiatsi klõpsamine võimaldab otse pildi valida. Juba olemasoleva avatari korral avab pildi või pliiatsi klõpsamine [ImgCrop](https://webc.site/zh/ui/ImgCrop), kus saab pilti uuesti kärpida või vahetada. Avatar uuendatakse alles pärast salvestamist.
- Kasutajanime redigeeritakse kohapeal [InlineEdit](https://webc.site/zh/ui/InlineEdit) abil. Enter salvestab, Esc tühistab.
- Parooli ja kontaktandmeid redigeeritakse eraldi lehtedel. Tagasi minnes visatakse esitamata sisu ära. Seadistuste avalehel kuvatakse ainult põhi-e-postkiri ja põhitelefoni number.

## Andmete lugemine

`load(uid, signal)` tagastab `[kasutajanimi, e-posti loend, telefoninumbrite loend, avatari aadress, kas parool on juba seatud]`. Iga kontaktandme väärtus on vormis `[väärtus, kas põhiline]`. Iga kontaktandme tüübi kohta on üks põhiline kirje; tühja loendi esindab `[]` ja puuduvat avatari tühik. Parooli ei tohi tagastada.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` on selle seadistusi avava rea kasutaja ID, mis võib erineda praegusest kontost. Server peab selle ID põhjal kontrollima sisselogimise olekut ja tegevusõigusi. Laadimise ebaõnnestumise korral võib katsetada uuesti; seadistuste lehelt lahkudes tühistatakse laadimine ja hilinenud tulemused jäetakse arvestamata.

## Andmete salvestamine

Tagastuskutse võib tagastada tulemuse otse või Promise'i. Peale üleslaadimise ja kontrollkoodi saatmise tagastab edukas salvestamine `1`, keeldumine `0` ning päringu erand visatakse otse. Ebaõnnestumise korral säilitatakse sisestatud andmed. Salvestamise ajal on korduv esitamine keelatud. Pärast tagastamist või hüpikakna sulgemist jätkuvad juba esitatud toimingud ning edukuse korral teavitatakse endiselt välispoolt loendi värskendamisest.

- `rename(uid, name)` salvestab alg- ja lõpupüsinumbritest puhastatud kasutajanime, mis vastab konto loendis kuvatavale nimele.
- `upload(uid, file)` võtab vastu pärast kärpimist 512 × 512 PNG-faili. Eduka üleslaadimise korral tagastatakse kuvatav avatari aadress, ebaõnnestumise korral tühik. Avatari kuvamist saab kohandada funktsiooniga `avatarField(upload, renderAvatar)`, kus `renderAvatar(dom, url)` tagastab desinstallimise funktsiooni. Avatari aadress peab olema kanvasel loetav. Kui kuvatav väärtus on ressursi identifikaator, võib edastada ka kolmanda parameetri `source(value, container)`, mis tagastab loetava pildi aadressi.
- `avatarField(upload, renderAvatar, source, min_size)` neljas parameeter määrab algpildil minimaalse kärbitava serva pikkuse. Vaikekorral kuvatakse 2-kordse suurusena ja säilitatakse 256 pikslit. Vaikekuvamise korral võib kirjutada `avatarField(upload, undefined, undefined, 320)`. Pildi dekodeerimise või mõõtmete puudumise korral ei saa salvestada.
- `changePassword(uid, current, next)` muudab parooli. Parooli esmakordsel seadistamisel on `current` tühik. Kasutajaliides kontrollib uut parooli kahel korral ning server kontrollib nii praegust kui ka uut parooli.

## Mitu e-posti aadressi ja telefoninumbrit

Mõlemat kontaktandme tüüpi haldatakse ühe ja sama mehhanismiga. Pliiatsi esmakordne klõpsamine lisab otse uue kirje. Juba olemasolevate kirjete korral avab pliiatsi klõpsamine haldusloendi, mille allosas asuv plussnupp võimaldab lisada uusi kirjeid. Iga kirjet saab redigeerida. Teiste kirjete menüüst saab määrata põhikirje või kinnitada eemaldamise. Põhikirje eemaldamiseks tuleb esmalt määrata mõni teine kirje põhikirjeks.

- `send(uid, value, signal)` saadab kontrollkoodi uuele e-posti aadressile või telefoninumbrile ning tagastab uuesti saatmise ooteaja sekundites. Saatmise ebaõnnestumise korral visatakse erand. Redigeerimise tühistamisel katkestatakse saatmine. Telefoninumber sisaldab rahvusvahelist valimisnumbrit, näiteks `+8613900000000`.
- `save(uid, previous, value, code)` kontrollib ning lisab või asendab kontaktandme. Lisamise korral on `previous` tühik ja esimene kirje määratakse automaatselt põhikirjeks. Asendamise korral säilitatakse algne põhikirje olek.
- `primary(uid, value)` määrab antud väärtuse selle tüübi ainsaks põhikirjeks. Varasem põhikirje säilib tavalise kirjena.
- `remove(uid, value)` eemaldab mitte-põhikirje.

## Laiendamine

`settings.push(customField)` lisab kohandatud komponendi. `customField(dom, uid, profile, onSaved, open)` saab kinnitamise sõlme, kasutaja ID, praegused andmed, värskenduskutsuja ja alamlehe avamise funktsiooni. Komponent võib koostada [EditRow](https://webc.site/zh/ui/EditRow). Pärast edukat salvestamist kutsutakse `onSaved?.()` ning tagastatakse desinstallimise funktsioon, mis vabastab komponendi kuulajad ja ressursid.

`open(view)` abil minnakse alamlehele. `view(body, setTitle, back)` kinnitab sisu `body` sisse, `setTitle(text)` uuendab pealkirja ning tagastab desinstallimise funktsiooni. Eduka salvestamise või tühistamise korral kutsutakse `back()`. Mitme tasemega lehtede puhul võib `open(view, previous)` abil määrata, kuidas eelmine leht ümber luua; puudumise korral naastakse seadistuste avalehele.
