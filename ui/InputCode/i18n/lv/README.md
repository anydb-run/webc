# Verifikācijas koda ievade un atkārtotas nosūtīšanas atpakaļskaitīšana

Izpildiet `webc add InputCode`. Viena komponents montē divus ievades laukus — konta un verifikācijas koda — un vienlaikus iestata divu rindu tekstu.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-pasts', 'Verifikācijas kods', 'Lūdzu, ievadiet e-pastā saņemto verifikācijas kodu')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` pēc noklusējuma izmanto e-pastu, un konta lauks ir obligāts. Ja formāts ir nepareizs, zem konta lauka tiek rādīts paziņojums un nosūtīšana tiek apturēta. SMS veidlapai pārsūtiet `'tel'`, pēc tam izsauciet `init('Tālruņa numurs', 'Verifikācijas kods', 'Lūdzu, ievadiet SMSā saņemto verifikācijas kodu')`.
- `init(account_label, code_label, hint?)` tiešā vietā atjaunina divu rindu etiķetes un verifikācijas koda norādi. Ja norāde netiek norādīta, iepriekšējā norāde tiek dzēsta. Mainot valodu, saglabājas ievadītās vērtības, fokuss un atpakaļskaitīšana.
- `sendCode(account, signal)` pieņem e-pasta adreses vai tālruņa numura virkni bez sākuma un beigas atstarpēm, kā arī `AbortSignal`. Var tieši atgriezt gaidāmo sekunžu skaitu vai arī `Promise<number>`. Demonstrācijā pēc noklusējuma tiek atgriezts `60`, kas nozīmē, ka atkārtota nosūtīšana būs iespējama pēc 60 sekundēm. Reālā integrācijā jāizmanto servera atgrieztā sekunžu vērtība.
- Tikai pozitīvs skaitlis sāk atpakaļskaitīšanu. `0` nozīmē, ka kods nav nosūtīts; kļūdas gadījumā poga mudina mēģināt vēlreiz. Nosūtīšanas laikā pogā tiek rādīta [Load](https://webc.site/zh/ui/Load) animācija, bet pēc veiksmīgas nosūtīšanas — paziņojums „Nosūtīts" un [apaļais atpakaļskaitītājs](https://webc.site/zh/ui/Countdown). Pārvelkot kursoru, pieskaroties ekrānam vai izmantojot tastatūras fokusu, var apskatīt norādi par atkārtotu nosūtīšanu. Nosūtīšanas un atpakaļskaitīšanas laikā atkārtota nosūtīšana nav iespējama. Komponentas demontāža pārtrauc nosūtīšanas pieprasījumu.
- Pēc veiksmīgas nosūtīšanas fokuss tiek pārvietots uz verifikācijas koda ievades lauku. `code.value` ir virkne, kurā sākuma nulles tiek saglabātas. Mainot kontu vai pēc veiksmīgas nosūtīšanas, iepriekšējais verifikācijas kods un tam atbilstošais kļūdas paziņojums tiek dzēsti. Pārejot atpakaļ uz iepriekšējo kontu, tiek atjaunots atlikušais laiks.
- `unmount()` demontē divas rindas, atceļ pieprasījumu un notīra verifikācijas kodu, taimerus un klausītājus.

## Veidlapā jau ir konta ievades lauks

Piemērā `initSender` ir šī komponentes eksportētā funkcija `init`.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Verifikācijas kods', 'Lūdzu, ievadiet e-pastā saņemto verifikācijas kodu')
```

`account` ir jau esošs natīvs ievades lauks, ko pārvalda veidlapa. Izmantojot to pašu `mount`, atpakaļskaitīšana var tikt saglabāta starp dažādām veidlapām. SMS autorizācijai, reģistrācijai un paroles atiestatīšanai tiek izveidoti atsevišķi nosūtītāji — katrs ar neatkarīgu laika skaitītāju.

Apvienojot ar [InputPhone](https://webc.site/zh/ui/InputPhone), izmantojiet `mount(form, phone.input, phone.number)`. Opcionālais trešais parametrs ir funkcija, kas lasa konta virkni; nosūtīšanai, konta pārmaiņu noteikšanai un atpakaļskaitīšanai tiek izmantots tās atgrieztais pilnais numurs.
