# Etiketa flotantearen beira likidoko sarrera-kutxa

CSS hutsean gauzatutako etiketa flotanteetako sarrera-kutxa bat: sarrerarik ez dagoenean, etiketa erdian kokatzen da, leku-izendapen gisa; fokuratzean edo edukia dagoenean, leunki uzkurtu eta gorantz altxatu egiten da, goiko etiketa bihurtzeko. Era berean, muntatzeko funtzio arin bat esportatzen du, hizkuntza aldatzean etiketak eta leku-izendapenak bere lekuan freskatu ahal izateko, sarrera-edukia eta fokua galdu gabe.

## Integrazio-puntu nagusiak

Muntatzeko kontainerra bakarrik behar da. Lehenetsiz, testu-kutxa huts bat sortzen da. `init(label, hint?)` funtzioak etengailu-etiketa eta fokuratze-oharra aldi berean ezartzen ditu; sarreraren balioa, derrigorrezko izaera eta desaktibatutako egoera jatorrizko sarrera-kutxaren bidez kontrolatzen dira zuzenean. Formularioa kendu aurretik deitu `unmount()`.

Pasahitzetarako [InputPassword](https://webc.site/zh/ui/InputPassword) erabil daiteke, eta egiaztapen-kodetarako [InputCode](https://webc.site/zh/ui/InputCode). Pasahitz-kutxek eta dagoeneko kontu batera lotutako egiaztapen-kode-kutxek `[input, init, unmount]` itzultzen dute.

## Erabilera-adibidea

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

HTML orri estatikoetan ere zuzenean idatz daiteke honako egitura hau, CSS estiloak berrerabiltzeko:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfazeak eta parametroak

- `Input(dom, val = '', type = 'text', cls = '')`: `dom` elementuan `<label class="Input">` muntatzen du, eta `[ipt, init, unmount]` itzultzen du
- `ipt`: jatorrizko `<input>` elementua da; zuzenean irakurri eta alda daiteke `.value` bidez, edo `.disabled = true` ezarri
- `init(label, hint?)` funtzioak testua bere lekuan eguneratzen du, sarreraren edukia eta fokua gordeaz. Oharra baztertzen bada, oharra zaharra ezabatzen da, baina CSSaren egoera-aldaketetarako behar den hutsunea mantentzen da.
- `unmount()`: nodoa desmuntatzen eta garbitzen du

## Estilo-klaseak eta egoeren deskribapenak

- `.Input`: lehenetsiz, `52px`-ko altuerako beira likidoko etiketa flotanteetako sarrera-kutxa; RTL logikako kokapena eta fokuratzean agertzen den haloa onartzen ditu
- `.Input.Sm`: trinkoa, `42px`-ko altuerakoa eta `10px`-ko kurbadurak dituena; tresna-barruetarako eta formularioetako ilara konbinatuetarako egokia
- `.Input.Mono`: sarrera-edukia letra-tipo monoespazialera aldatzen du, `--font-mono` erabiliz; etiketak, berriz, letra-tipo sans-serif arruntean geratzen da
- `.Input.Err`: balidazio-errorearen egoera; marra, fokuratze-haloa, kurtorea eta etiketa flotantea alerta-kolore gorri batera aldatzen dira
- `input:disabled`: desaktibatutako egoera automatikoki erakusten du, zehar-gardentasuneko oinarri grisarekin eta desaktibatutako kurtorearekin

## Sarrera-kutxak konbinatzea

- `.InputStack` elementuak formularioaren kontrolak bertikalki antolatzen ditu, akats-oharrak dagokien sarrera-kutxaren ondoan ager daitezen. Tarteak `--input-gap` bidez alda daitezke.
- `.InputRow` elementuak sarrera-kutxak herrialde-kodearen hautatzailearekin, egiaztapen-kodearen botoiarekin eta antzeko kontrolak lerro berean erakusten ditu; sarrera-kutxak gainerako zabalera hartzen du.
- `Input/action.js` fitxategitik `inputAction` lehenetsiz inportatzen da, [Btn](https://webc.site/zh/ui/Btn) elementuarekin batera erabiltzeko. `inputAction(dom, icon, value?, type?, cls?)` funtzioak `{ input, init, row, button, unmount }` itzultzen du. Botoiari ikonoaren klase-izena eman, eta ondoren ezarri botoiaren irisgarritasun-izena eta klik-ekintza. Pasahitza erakusteko etengailuak eta data-hautatzaileak egitura bera partekatzen dute.
- Lerro konbinatuari `.InputGroup` gehituta, akats-oharrak lerro osoaren azpian agertzen dira. Herrialde-kodea, egiaztapen-kodearen botoia eta pasahitza erakusteko etengailua bere lekuan geratzen dira.

## Akats-oharrak

Sartzean, oharra zaharra ezkutatzen da. Betetako edukia fokutik kanpora ateratzean baliozkotzen da; derrigorrezko eremu hutsak bidaltzean edo `reportValidity()` deitzean jakinarazten dira. Hainbat eremu aldi berean okerrak badira, fokua lehen eremu okerrera itzultzen da. Oharrak `aria-errormessage` bidez lotzen dira sarrera-kutxarekin, eta dagoeneko existitzen den `aria-describedby` mantentzen da.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Erabiltzaile-izenean ezin da @ agertu' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Erabiltzaile-izena')
inputRequired(name)
```

- `inputRequired(input)` funtzioak eremua derrigorrezko gisa ezartzen du. Testu-kutxa arruntek formatu pertsonalizaturik ez badute, edukia huts-hutsea denean ere blokeatzen dute. Pasahitzek erabiltzaileak sartutako hutsuneak gordetzen dituzte.
- `inputValidity(input, message, show?)` funtzioak jatorrizko baliozkotzea berehala eguneratzen du, eta une hartan erakusten den oharra itzultzen du. Sartzean, `false` balioa pasa erakustea atzeratzeko; fitxategi okerra hautatzean bezalako berehala jakinarazi beharreko egoeretan, `true` pasa. Hizkuntza aldatzean, baztertu hirugarren parametroa erakusteko egoera mantendu dadin. Kate huts batek akats pertsonalizatua ezabatzen du, baina jatorrizko derrigorrezko eta formatu-baliozkotzeak indarrean jarraitzen dute.
- `Input` elementuak oharrak automatikoki lotzen ditu. Jatorrizko kontrol independenteetan, muntatu ondoren deitu `const unbind = inputFeedback(input)`; adibidez, erabiltzaile-irudiaren fitxategi-hautatzaileetan. Kendu aurretik, deitu `unbind()` funtzioari.
- Hainbat eremuren emaitza bateratua adierazteko, `errorBox('EditError')` erabil daiteke formulario-mailako ohartarazpen-nodo bat sortzeko. Formularioak testua idazten du huts egitean, eta sarrera berriz egitean edo saioa berrabiaraztean garbitzen du. Sareko arazoek eta gordeketaren hutsaketek ez dute eremuen jatorrizko baliozkotasuna aldatzen.
