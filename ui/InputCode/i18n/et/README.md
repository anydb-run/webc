# Kinnituskoodi sisestamine ja uuesti saatmise loendur

Käivitage `webc add InputCode`. Üks komponent lisab kaks sisestusvälja – konto ja kinnituskood – ning seadistab korraga kaks tekstirida.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-post', 'Kinnituskood', 'Palun sisestage e-kirjas olev kinnituskood')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` kasutab vaikimisi e-posti; konto on kohustuslik. Valesti sisestatud konto korral kuvatakse selle all teave ja saatmine peatub. SMS-vormi korral edastage `'tel'` ning kutsuge seejärel `init('Telefoninumber', 'Kinnituskood', 'Palun sisestage SMS-is olev kinnituskood')`.
- `init(account_label, code_label, hint?)` uuendab kohapeal mõlema rea sildid ja kinnituskoodi vihje. Vihje puudumisel eemaldatakse varasem vihje. Keele vahetamisel säilitatakse sisestatud väärtused, fookus ja loendur.
- `sendCode(account, signal)` võtab vastu e-posti aadressi või telefoninumbri stringina, millest on eemaldatud alg- ja lõpus olevad tühised sümbolid, ning `AbortSignal`. Funktsioon võib tagastada otse ootesekundite arvu või `Promise<number>`. Näites tagastatakse vaikimisi `60`, mis tähendab, et koodi saab uuesti saata 60 sekundi pärast. Tegelikus rakenduses tuleb toetuda serverilt tagastatud sekunditele.
- Loendur käivitub ainult positiivse arvu korral. Tagastatud `0` tähendab, et koodi ei saadetud; vea korral kuvab nupp teate uuesti proovimiseks. Saatmise ajal kuvab nupp [Load](https://webc.site/zh/ui/Load) animatsiooni; pärast edukat saatmist kuvatakse tekst „Saadetud" ja [ringloendur](https://webc.site/zh/ui/Countdown). Uuesti saatmise teavet saab vaadata hiirega üle sõites, puudutades või klaviatuuriga fookust seades. Saatmise ja loenduri ajal ei saa koodi korduvalt saata. Komponendi eemaldamine katkestab saatmispäringu.
- Pärast edukat saatmist asetatakse fookus kinnituskoodi sisestusväljale. `code.value` on string, mis säilitab alguses olevad nullid. Konto vahetamisel või pärast edukat saatmist kustutatakse varasem kinnituskood koos sellega seotud veateatega. Varasemale kontole tagasi minnes taastatakse ülejäänud aeg.
- `unmount()` eemaldab mõlemad read, tühistab päringu ning puhastab kinnituskoodi, ajastaja ja kuulajad.

## Vormis on juba konto sisestusväli

Näites on `initSender` selle komponendi eksportitud `init`.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Kinnituskood', 'Palun sisestage e-kirjas olev kinnituskood')
```

`account` on olemasolev loomulik sisestusväli, mida haldab vorm. Sama `mount`-i taaskasutamine võimaldab säilitada loenduri vormide vahel. Telefonilogimise, registreerimise ja parooli lähtestamise jaoks luuakse eraldi saatjad, millel on igaühel oma iseseisev loendur.

[InputPhone](https://webc.site/zh/ui/InputPhone) kombinatsiooni korral kasutage `mount(form, phone.input, phone.number)`. Valikuline kolmas parameeter on funktsioon, mis tagastab konto stringi; saatmisel, konto muutumise kontrollimisel ja loenduril kasutatakse selle funktsiooni tagastatud täielikku numbrit.
