# Etiketa flotantearen beira likidoko sarrera-kutxa

CSS hutsean gauzatutako etiketa flotanteetako sarrera-kutxa bat: sarrerarik ez dagoenean, etiketa erdian kokatzen da, leku-izendapen gisa; fokuratzean edo edukia dagoenean, leunki uzkurtu eta gorantz altxatu egiten da, goiko etiketa bihurtzeko. Era berean, muntatzeko funtzio arin bat esportatzen du, hizkuntza aldatzean etiketak eta leku-izendapenak bere lekuan freskatu ahal izateko, sarrera-edukia eta fokua galdu gabe.

## Erabilera-adibidea

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

HTML orri estatikoetan ere zuzenean idatz daiteke honako egitura hau, CSS estiloak berrerabiltzeko:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfazeak eta parametroak

- `Input(dom, val = '', type = 'text', cls = '')`: `dom` elementuan `<label class="Input">` muntatzen du, eta `[ipt, set, unmount]` itzultzen du
- `ipt`: jatorrizko `<input>` elementua da; zuzenean irakurri eta alda daiteke `.value` bidez, edo `.disabled = true` ezarri
- `set(label, hint?)`: etiketa flotantearen testua bere lekuan eguneratzen du; `hint` pasatzean, fokuratzean agertzen den bigarren mailako leku-izendapena ere eguneratzen du (ez bada pasatzen edo balio hutsa bada, automatikoki `' '` mantentzen du, CSS-eko egoera-aldaketa bultzatzeko)
- `unmount()`: nodoa desmuntatzen eta garbitzen du

## Estilo-klaseak eta egoeren deskribapenak

- `.Input`: lehenetsiz, `52px`-ko altuerako beira likidoko etiketa flotanteetako sarrera-kutxa; RTL logikako kokapena eta fokuratzean agertzen den haloa onartzen ditu
- `.Input.Sm`: trinkoa, `42px`-ko altuerakoa eta `10px`-ko kurbadurak dituena; tresna-barruetarako eta formularioetako ilara konbinatuetarako egokia
- `.Input.Mono`: sarrera-edukia letra-tipo monoespazialera aldatzen du, `--font-mono` erabiliz; etiketak, berriz, letra-tipo sans-serif arruntean geratzen da
- `.Input.Err`: balidazio-errorearen egoera; marra, fokuratze-haloa, kurtorea eta etiketa flotantea alerta-kolore gorri batera aldatzen dira
- `input:disabled`: desaktibatutako egoera automatikoki erakusten du, zehar-gardentasuneko oinarri grisarekin eta desaktibatutako kurtorearekin
