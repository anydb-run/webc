# Plávajúce štítky: vstupné pole s efektom tekutého skla

Vstupné pole s plávajúcimi štítkami realizované výlučne pomocou CSS. Keď nie je zadaný žiadny obsah, štítok je centrálne zarovnaný a slúži ako zástupný nápis; po zaostrení alebo po zadaní obsahu sa plynulo zmenší a presunie nahor ako horný štítok. Zároveň sa exportuje ľahká funkcia na pripojenie, ktorá pri zmene jazyka obnoví štítok a nápovedu priamo na mieste, pričom sa nestratí zadaný obsah ani zaostrenie.

## Príklad použitia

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

V statickej HTML stránke možno priamo napísať nasledujúcu štruktúru a opätovne použiť štýly založené výlučne na CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Rozhranie a parametre

- `Input(dom, val = '', type = 'text', cls = '')`: pripojí k `dom` prvok `<label class="Input">` a vráti `[ipt, set, unmount]`
- `ipt`: natívny prvok `<input>`, ktorého možno priamo čítať alebo zapisovať hodnotu cez `.value`, prípadne nastaviť `.disabled = true`
- `set(label, hint?)`: aktualizuje plávajúci štítok priamo na mieste; ak sa prepošle `hint`, súčasne sa aktualizuje aj sekundárna nápoveda zobrazená po zaostrení (ak sa neprepošle alebo bude prázdna, automaticky sa zachová `' '`, aby sa spustila zmena stavu v CSS)
- `unmount()`: odmontuje prvok a vyčistí ho

## Popis tried a stavov

- `.Input`: predvolené vstupné pole s plávajúcim štítkom v tvare tekutého skla a výškou `52px`, podporuje orientáciu RTL a svetelný kruh pri zavesení a zaostrení
- `.Input.Sm`: kompaktná verzia s výškou `42px` a zaoblenými rohmi `10px`, vhodná do panelov nástrojov a kombinovaných riadkov formulárov
- `.Input.Mono`: po zadaní obsahu sa text zobrazuje písmom s pevnou šírkou `--font-mono`, zatiaľ čo štítok zostáva v bežnom bezpätkovom písme
- `.Input.Err`: stav kontroly chyby; rámik, svetelný kruh pri zaostrení, kurzor aj plávajúci štítok sa zmenia na varovne červené
- `input:disabled`: automaticky zobrazí polopriehľadný sivý pozadie a zakázaný kurzor pre zakázaný stav
