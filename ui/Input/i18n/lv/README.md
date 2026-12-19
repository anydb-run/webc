# Peldošo etiķešu šķidra stikla ievades lauks

Ar tīru CSS īstenots peldošo etiķešu ievades lauks: pirms ievades etiķete ir centrēta un kalpo kā vietas aizpildītājs, bet, kad lauks tiek fokusēts vai tajā ir saturs, tā plūstoši samazinās un pārvietojas uz augšu. Tiek nodrošināta arī viegla pievienošanas funkcija, kas, mainot valodu, atjaunina etiķeti un norādes uz vietas, nezaudējot ievadīto saturu un fokusu.

## Pievienošanas pamatprincipi

Montēšanai nepieciešams tikai konteiners. Pēc noklusējuma tiek izveidots tukšs teksta lauks. `init(label, hint?)` vienā darbībā iestata peldošo etiķeti un fokusa norādi; ievades vērtību, obligātās aizpildīšanas un deaktivācijas statusu tieši pārvalda natīvais ievades lauks. Pirms veidlapas noņemšanas izsauciet `unmount()`.

Paroles ievadei var izmantot [InputPassword](https://webc.site/zh/ui/InputPassword), bet pārbaudes kodam — [InputCode](https://webc.site/zh/ui/InputCode). Gan paroles lauks, gan ar esošu kontu saistītais pārbaudes koda lauks atgriež `[input, init, unmount]`.

## Lietošanas piemērs

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Ari statiskā HTML lapā varat tieši rakstīt šādu struktūru, lai atkārtoti izmantotu tīra CSS stilus:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Saskarne un parametri

- `Input(dom, val = '', type = 'text', cls = '')`: montē `<label class="Input">` elementā `dom` un atgriež `[ipt, init, unmount]`
- `ipt`: natīvs `<input>` elements; varat tieši lasīt vai rakstīt `.value` vai iestatīt `.disabled = true`
- `init(label, hint?)` vietā atjaunina tekstu, saglabājot ievadīto saturu un fokusu. Ja norāde tiek izlaista, dzēš iepriekšējo norādi, bet saglabā CSS stāvokļa pārslēgšanai nepieciešamās atstarpes.
- `unmount()`: atinstalē mezglu un veic tīrīšanu

## Stila klases un stāvokļu apraksts

- `.Input`: noklusējuma `52px` augstuma šķidra stikla peldošo etiķešu ievades lauks, kas atbalsta RTL pozicionēšanu un fokusēšanas apgaismojuma efektu
- `.Input.Sm`: kompakts `42px` augstuma lauks ar `10px` noapaļotiem stūriem, piemērots rīkjoslām un veidlapu rindu elementiem
- `.Input.Mono`: ievades saturs tiek pārslēgts uz monospaces fontu `--font-mono`, bet etiķete saglabā parasto bezserifu fontu
- `.Input.Err`: kļūdas validācijas stāvoklis; rāmis, fokusēšanas apgaismojums, kursors un peldošā etiķete tiek pārslēgti uz brīdinošu sarkano krāsu
- `input:disabled`: automātiski tiek parādīts neaktivizēts stāvoklis ar puscaurspīdīgu pelēku fonu un neaktivizētu kursoru

## Kombinētie ievades lauki

- `.InputStack` vertikāli izkārto veidlapas vadības elementus, lai kļūdas paziņojums atrastos tieši aiz attiecīgā ievades lauka. Atstarpi var mainīt ar `--input-gap`.
- `.InputRow` izvieto ievades lauku blakus tādiem vadības elementiem kā valsts koda izvēlne un pārbaudes koda poga; ievades lauks aizņem atlikušo platumu.
- No `Input/action.js` pēc noklusējuma tiek importēts `inputAction`, ko izmanto kopā ar [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` atgriež `{ input, init, row, button, unmount }`. Norādiet pogas ikonas klases nosaukumu, pēc tam iestatiet pogas pieejamības nosaukumu un klikšķa darbību. Paroles redzamības pārslēdzējs un datuma izvēlētājs izmanto šo pašu struktūru.
- Pievienojot kombinētajai rindai `.InputGroup`, kļūdas paziņojums tiek izvietots zem visas rindas. Valsts kods, pārbaudes koda poga un paroles redzamības pārslēdzējs paliek savās vietās.

## Kļūdas paziņojumi

Ievadot datus, iepriekšējais paziņojums tiek paslēpts. Pēc fokusa zaudēšanas tiek pārbaudīts jau aizpildītā satura formāts; tukšu obligāto lauku norāda iesniegšanas laikā vai izsaucot `reportValidity()`. Ja vienlaikus vairākos laukos rodas kļūdas, fokuss tiek atgriezts pie pirmā kļūdainā lauka. Paziņojums ar `aria-errormessage` tiek saistīts ar ievades lauku, saglabājot esošo `aria-describedby`.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Lietotājvārdā nedrīkst būt simbols @"' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Lietotājvārds')
inputRequired(name)
```

- `inputRequired(input)` iestata obligāto aizpildīšanu. Parastajam teksta laukam, kam nav pielāgota formāta, tiek bloķēta arī pilnīgi tukša ievade. Paroles laukā lietotāja ievadītās atstarpes tiek saglabātas.
- `inputValidity(input, message, show?)` nekavējoties atjaunina natīvo validāciju un atgriež pašlaik parādīto paziņojumu. Ievadot datus, norādiet `false`, lai atliktu paziņojuma parādīšanu; situācijās, kurās kļūda jāparāda nekavējoties (piem., izvēloties nepareizu failu), norādiet `true`. Mainot valodu, izlaižiet trešo parametru, lai saglabātu pašreizējo parādīšanas stāvokli. Tukša virkne dzēš pielāgoto kļūdu, bet natīvās obligātās aizpildīšanas un formāta pārbaudes joprojām paliek spēkā.
- `Input` automātiski piesaista paziņojumus. Neatkarīgiem natīvajiem vadības elementiem pēc montēšanas var izsaukt `const unbind = inputFeedback(input)`, piem., profila attēla faila izvēlētājam. Pirms noņemšanas izsauciet `unbind()`.
- Rezultātu, ko kopā nosaka vairāki lauki, var parādīt, izmantojot `errorBox('EditError')`, lai izveidotu veidlapas līmeņa paziņojuma mezglu. Veidlapa tajā ieraksta tekstu kļūdas gadījumā, bet, ievadot datus no jauna vai atkārtojot mēģinājumu, saturs tiek iztīrīts. Tīkla kļūdas un saglabāšanas neveiksme neietekmē lauku natīvo validitāti.
