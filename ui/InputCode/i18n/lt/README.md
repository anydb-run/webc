# Patvirtinimo kodo įvedimas ir pakartotinio siuntimo atgalinis skaičiavimas

Paleiskite `webc add InputCode`. Komponentas prijungia du įvesties laukus – paskyrai ir patvirtinimo kodui – ir vienu metu nustato dvi tekstų eilutes.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('El. paštas', 'Patvirtinimo kodas', 'Įveskite el. laiške gautą patvirtinimo kodą')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` pagal numatytuosius nustatymus naudoja el. paštą; paskyra yra privaloma. Įvedus netinkamą formatą, po paskyros lauko rodomas įspėjimas ir siuntimas sustabdomas. SMS formos atveju perduokite `'tel'`, tada iškvieskite `init('Telefono numeris', 'Patvirtinimo kodas', 'Įveskite SMS žinutėje gautą patvirtinimo kodą')`.
- `init(account_label, code_label, hint?)` vietoje atnaujina dvi žymų eilutes ir patvirtinimo kodo patarimą. Patarimą nepažymėjus, senasis patarimas ištrinamas. Keičiant kalbą išsaugomos įvestos reikšmės, fokusas ir atgalinio skaičiavimo laikas.
- `sendCode(account, signal)` priima el. pašto adresą ar telefono numerio eilutę, iš kurios pašalti kraštiniai tuštumai, bei `AbortSignal`. Galima tiesiogiai grąžinti laukimo sekundes arba `Promise<number>`. Pavyzdyje pagal numatytuosius nustatymus grąžinamas `60`, t. y. pakartotinai siųsti leidžiama po 60 sekundžių. Oficialaus integravimo atveju vadovaukitės serverio grąžintomis sekundėmis.
- Atgalinis skaičiavimas pradedamas tik grąžinus teigiamą skaičių. Grąžinus `0` reiškia, kad nebuvo išsiųsta, o kilus klaidai mygtuke rodomas raginimas bandyti iš naujo. Siunčiant mygtuke rodoma [Load](https://webc.site/zh/ui/Load) animacija, o sėkmingai išsiuntus – „Išsiųsta" ir [žiedinis atgalinio skaičiavimo laikrodis](https://webc.site/zh/ui/Countdown). Pakartotinio siuntimo informaciją galima peržiūrėti užvedus pelę, palietus ekraną arba suaktyvinus klaviatūra. Siunčiant ir atgaliniam skaičiavimui vykstant pakartotinai išsiųsti negalima. Komponentui išmontuojant siuntimo užklausa nutraukiama.
- Sėkmingai išsiuntus fokusas perkeliamas į patvirtinimo kodo įvesties lauką. `code.value` yra eilutė, kurioje išsaugomi pradiniai nuliai. Pakeitus paskyrą arba sėkmingai išsiuntus, senasis patvirtinimo kodas kartu su atitinkamu klaidos pranešimu ištrinamas. Sugrąžinus ankstesnę paskyrą atkuriamas likęs laikas.
- `unmount()` išmontuoja abi eilutes, atšaukia užklausą ir išvalo patvirtinimo kodą, laikmatį bei stebėtojus.

## Formoje jau yra paskyros įvesties laukas

Pavyzdyje `initSender` yra iš šio komponento eksportuojama `init` funkcija.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Patvirtinimo kodas', 'Įveskite el. laiške gautą patvirtinimo kodą')
```

`account` yra jau esantis natūralus įvesties laukas, kurį valdo forma. Naudojant tą patį `mount` atgalinio skaičiavimo laikas gali būti išsaugotas per skirtingas formas. SMS prisijungimui, registracijai ir slaptažodžio atkūrimui sukuriami atskiri siuntikliai, kurių atgalinis skaičiavimas vyksta nepriklausomai.

Derinant su [InputPhone](https://webc.site/zh/ui/InputPhone), naudokite `mount(form, phone.input, phone.number)`. Trečiasis neprivalomas parametras yra funkcija, skaitanti paskyros eilutę; siunčiant, tikrinant paskyros pasikeitimą ir skaičiuojant laiką naudojamas jos grąžinamas visas numeris.
