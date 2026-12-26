# Paskyros nustatymų derinimas pagal poreikį

`init(load)` funkcija sukuria nustatymų puslapį, o laukai įterpiami `push` metodu pagal jų rodymo tvarką. Kiekvienas egzempliorius konfigūruojamas savarankiškai, todėl nepridėti laukai nerodomi. Minimaliai konfigūracijai pakanka vieno lauko.

```js
const settings = init(load).push(nameField(rename))
```

Atidarant nustatymų puslapį pirmiausia rodomas `Load`, o paruošus duomenis – apžvalga. Meniu ir pašalinimo patvirtinimo langas įkeliami tik atidarius kontaktų sąrašą; įkėlimo metu rodomas `Load`. Atitinkami telefono numerio įvesties, patvirtinimo kodo, slaptažodžio arba paveikslėlio apkarpytimo komponentai įkeliami tik įėjus į redagavimo puslapį. Kol laukiama, galima grįžti, o pavėluoti rezultatai neperrašys dabartinio puslapio.

Demonstracijoje esama jungiklio „Jau yra profilio nuotrauka“, skirtas įkėlimo ir apkarpytimo prieigoms palyginti. Išjungus ir vėl įjungus šį jungiklį, atkuriama paskutinį kartą išsaugota profilio nuotrauka. Jungiklis veikia tik demonstracijoje; diegiant jo rodymo būseną lemia duomenyse nurodytas profilio nuotraukos adresas.

## Laukų derinimas

`push(...field_li)` grąžina tą pačią prijungimo funkciją, todėl galima kurti grandininį kvietimų sąrašą. Laukus papildant puslapiui dar atsidarius, jau įvesti duomenys ir patvirtinimo kodo atgalinis skaičiavimas išlieka.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` yra [Auth](https://webc.site/zh/ui/Auth) funkcijos `init` variantas. Taip pat galima tiesiogiai iškviesti `const unmount = settings(dom, uid, onSaved, onBack)`. Pateikus `onBack`, pagrindiniame puslapyje rodomas grįžimo mygtukas. Sėkmingai išsaugojus, pasirenkama `onSaved` funkcija informuoja išorinę sistemą atnaujinti paskyrų sąrašą. Išėjus iš puslapio iškviesta `unmount()`.

## Redagavimo būdai

- Neturint profilio nuotraukos rodomas užrašas „Profilio nuotrauka“; spustelėjus šį tekstą arba pieštuką, galima iškart pasirinkti paveikslėlį. Turint profilio nuotrauką, spustelėjus paveikslėlį arba pieštuką atidaromas [ImgCrop](https://webc.site/zh/ui/ImgCrop), kuriame galima iš naujo apkarpyti nuotrauką arba pakeisti ją kita. Profilio nuotrauka atnaujinama tik ją išsaugojus.
- Vartotojo vardas redaguojamas vietoje naudojant [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter spaudžiamas išsaugoti, o Esc – atšaukti.
- Slaptažodis ir kontaktiniai duomenys redaguojami atskiruose puslapiuose. Grįžus neišsiųstas turinys atmetamas. Nustatymų pagrindiniame puslapyje rodomas tik pagrindinis el. laiškas ir pagrindinis telefono numeris.

## Duomenų skaitymas

`load(uid, signal)` grąžina `[vartotojo vardas, el. laiškų sąrašas, telefono numerių sąrašas, profilio nuotraukos adresas, ar slaptažodis jau nustatytas]`. Kiekvienas kontaktas pateikiamas kaip `[reikšmė, ar yra pagrindinis]`. Kiekvieno kontakto tipo duomenys turi po vieną pagrindinį įrašą; tuščias sąrašas žymimas `[]`, o profilio nuotraukos nebuvimas – tuščiu tekstu. Slaptažodžio negrąžinti.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` – tai to įrašo, iš kurio atidaryti nustatymai, naudotojo ID. Jis gali skirtis nuo dabartinės paskyros ID. Serveris turėtų pagal šį ID patikrinti prisijungimo būseną ir veiksmų teises. Įkėlimui nepavykus, jį galima bandyti iš naujo; išėjus iš nustatymų puslapio įkėlimas nutraukiamas, o pavėluoti rezultatai ignoruojami.

## Duomenų išsaugojimas

Grąžinamoji funkcija gali tiesiogiai grąžinti rezultatą arba Promise. Išskyrus failo įkėlimą ir patvirtinimo kodo siuntimą, sėkmingo išsaugojimo atveju grąžinama `1`, atsisakymo atveju – `0`, o užklausos klaida tiesiogiai išmetama. Nepavykus išsaugoti, įvesti duomenys išlieka. Kol duomenys išsaugomi, pakartotinis siuntimas draudžiamas. Atidarius arba uždarius dialogo langą, jau pradėti veiksmai tęsiami; sėkmingai juos užbaigus išorinė sistema vis tiek informuojama apie atnaujinimą.

- `rename(uid, name)` išsaugo vartotojo vardą pašalinus jo pradžios ir pabaigos tarpus. Tai atitinka paskyrų sąraše rodomą vardą.
- `upload(uid, file)` priima apkarpytą 512 × 512 PNG failą. Sėkmingai įkėlus grąžinamas rodomas profilio nuotraukos adresas, o nepavykus – tuščias tekstas. Profilio nuotraukos rodinį galima pritaikyti naudodami `avatarField(upload, renderAvatar)`; `renderAvatar(dom, url)` grąžina atjungimo funkciją. Profilio nuotraukos adresas turi būti pasiekiamas drobės kontekstui. Jei rodoma reikšmė yra išteklio identifikatorius, galima pateikti trečiąjį parametrą `source(value, container)`, grąžinantį nuskaitomą paveikslėlio adresą.
- Ketvirtasis `avatarField(upload, renderAvatar, source, min_size)` parametras nurodo minimalų apkarpyto fragmento kraštinės ilgį originaliajame paveikslėlyje. Numatytasis dydis, rodant paveikslėlį 2 kartus didesniu mastu, yra 256 pikseliai. Naudojant numatytąjį atvaizdavimą galima parašyti `avatarField(upload, undefined, undefined, 320)`. Nepavykus iššifruoti paveikslėlio arba esant nepakankamam dydžiui, jo išsaugoti negalima.
- `changePassword(uid, current, next)` pakeičia slaptažodį. Nustatant slaptažodį pirmą kartą `current` yra tuščias tekstas. Sąsaja dukart patikrina naująjį slaptažodį, o serveris patikrina ir dabartinį bei naująjį slaptažodžius.

## Keli el. laiškai ir telefono numeriai

Abiejų tipų kontaktams taikomos tos pačios operacijos. Pirmą kartą spustelėjus pieštuką, kontaktas tiesiogiai pridedamas. Turint įrašų, spustelėjus pieštuką atidaromas valdymo sąrašas, kurio apačioje esančiu pliuso mygtuku galima pridėti daugiau įrašų. Kiekvieną įrašą galima redaguoti. Kitų įrašų meniu galima paskirti kaip pagrindinius arba patvirtinti jų pašalinimą. Norint pašalinti pagrindinį įrašą, pirmiausia kitą įrašą reikia paskirti pagrindiniu.

- `send(uid, value, signal)` nusiunčia patvirtinimo kodą į naują el. laišką arba telefono numerį ir grąžina sekundžių skaičių, kurį reikia palaukti prieš siunčiant dar kartą. Siunčiant nepavykus, išmetama klaida. Atšaukus redagavimą, siuntimas nutraukiamas. Telefono numeris turi būti pateiktas su tarptautiniu šalies kodu, pavyzdžiui, `+8613900000000`.
- `save(uid, previous, value, code)` patikrina, prideda arba pakeičia kontaktą. Pridėjus kontaktą `previous` yra tuščias tekstas, o pirmasis įrašas automatiškai tampa pagrindiniu. Pakeičiant išsaugoma ankstesnė pagrindinio statuso būsena.
- `primary(uid, value)` paskiria nurodytą reikšmę vieninteliu pagrindiniu šio tipo įrašu. Ankstesnis pagrindinis įrašas išlieka kaip paprastas įrašas.
- `remove(uid, value)` pašalina ne pagrindinį įrašą.

## Plėtra

`settings.push(customField)` prideda pasirinktinį komponentą. `customField(dom, uid, profile, onSaved, open)` gauna prijungimo mazgą, naudotojo ID, dabartinius duomenis, atnaujinimo grąžinamąją funkciją ir funkciją, skirtą subpuslapiui atidaryti. Komponentas gali derinti [EditRow](https://webc.site/zh/ui/EditRow); sėkmingai išsaugojus iškviesta `onSaved?.()`, o grąžinama atjungimo funkcija išlaisvina komponento klausytojus ir išteklius.

`open(view)` atidaro subpuslapį. `view(body, setTitle, back)` prijungia turinį prie `body`, `setTitle(text)` atnaujina pavadinimą, o grąžinama atjungimo funkcija užbaigia veiksmą. Sėkmingai išsaugojus arba atšaukus, iškviesta `back()`. Kelių lygių puslapiams naudojant `open(view, previous)` galima nurodyti, kaip atkurti ankstesnį puslapį; nepranešus šio parametro, grįžtama į nustatymų pagrindinį puslapį.
