# Plávajúce štítky: vstupné pole s efektom tekutého skla

Vstupné pole s plávajúcimi štítkami realizované výlučne pomocou CSS. Keď nie je zadaný žiadny obsah, štítok je centrálne zarovnaný a slúži ako zástupný nápis; po zaostrení alebo po zadaní obsahu sa plynulo zmenší a presunie nahor ako horný štítok. Zároveň sa exportuje ľahká funkcia na pripojenie, ktorá pri zmene jazyka obnoví štítok a nápovedu priamo na mieste, pričom sa nestratí zadaný obsah ani zaostrenie.

## Kľúčové body integrácie

Na pripojenie je potrebný iba kontajner. Predvolene sa vytvorí prázdne textové pole. `init(label, hint?)` naraz nastaví plávajúcu etiketu aj nápovedu pri zameraní; hodnotu vstupu, povinnosť a stav zakázania možno ovládať priamo prostredníctvom natívneho vstupného poľa. Pred odstránením formulára zavolajte `unmount()`.

Na heslá možno použiť [InputPassword](https://webc.site/zh/ui/InputPassword), na overovacie kódy [InputCode](https://webc.site/zh/ui/InputCode). Heslové polia aj polia overovacích kódov prepojené s existujúcim účtom vracajú `[input, init, unmount]`.

## Príklad použitia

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

V statickej HTML stránke možno priamo napísať nasledujúcu štruktúru a opätovne použiť štýly založené výlučne na CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Rozhranie a parametre

- `Input(dom, val = '', type = 'text', cls = '')`: do `dom` pripojí `<label class="Input">` a vráti `[ipt, init, unmount]`
- `ipt`: natívny prvok `<input>`, ktorého možno priamo čítať alebo zapisovať hodnotu cez `.value`, prípadne nastaviť `.disabled = true`
- `init(label, hint?)` aktualizuje text na mieste a zachováva obsah vstupu aj zameranie. Ak sa nápoveda vynechá, odstráni sa stará nápoveda, pričom sa zachová medzera potrebná pre prepínanie stavov CSS.
- `unmount()`: odmontuje prvok a vyčistí ho

## Popis tried a stavov

- `.Input`: predvolené vstupné pole s plávajúcim štítkom v tvare tekutého skla a výškou `52px`, podporuje orientáciu RTL a svetelný kruh pri zavesení a zaostrení
- `.Input.Sm`: kompaktná verzia s výškou `42px` a zaoblenými rohmi `10px`, vhodná do panelov nástrojov a kombinovaných riadkov formulárov
- `.Input.Mono`: po zadaní obsahu sa text zobrazuje písmom s pevnou šírkou `--font-mono`, zatiaľ čo štítok zostáva v bežnom bezpätkovom písme
- `.Input.Err`: stav kontroly chyby; rámik, svetelný kruh pri zaostrení, kurzor aj plávajúci štítok sa zmenia na varovne červené
- `input:disabled`: automaticky zobrazí polopriehľadný sivý pozadie a zakázaný kurzor pre zakázaný stav

## Kombinované vstupné polia

- `.InputStack` zvislo zoradí ovládacie prvky formulára tak, aby chybové hlásenie nasledovalo hneď za príslušným vstupným poľom. Vzdialenosť možno zmeniť pomocou `--input-gap`.
- `.InputRow` zaradí vstupné pole vedľa ovládacích prvkov, ako je výber krajiny alebo tlačidlo overovacieho kódu; vstupné pole zaberie zvyšnú šírku.
- Z `Input/action.js` sa predvolene importuje `inputAction` a používa sa spolu s [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` vráti `{ input, init, row, button, unmount }`. Odovzdajte ikonový triedový názov tlačidla, potom mu nastavte bezbariérový názov a správanie pri kliknutí. Prepínač zobrazenia hesla aj výber dátumu využívajú túto štruktúru.
- Pridaním `.InputGroup` ku kombinovanému riadku sa chybové hlásenie zobrazí pod celým riadkom. Výber krajiny, tlačidlo overovacieho kódu a prepínač zobrazenia hesla zostanú na svojom mieste.

## Chybové hlásenia

Pri zadávaní sa staré hlásenie skrýva. Vyplnený obsah sa kontroluje zo hľadiska formátu pri strate zamerania; prázdne povinné polia sa označia pri odoslaní alebo zavolaní `reportValidity()`. Ak sa vyskytne viac chýb súčasne, zameranie sa vráti k prvému chybnému poľu. Hlásenie sa so vstupným poľom prepojí pomocou `aria-errormessage`, pričom sa zachová existujúce `aria-describedby`.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Používateľské meno nesmie obsahovať @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Používateľské meno')
inputRequired(name)
```

- `inputRequired(input)` nastaví povinnosť. Ak bežné textové pole nemá vlastné pravidlá formátu, zablokuje aj obsah pozostávajúci výlučne z medzier. Pri heslách sa zachovajú medzery zadané používateľom.
- `inputValidity(input, message, show?)` okamžite aktualizuje natívnu validáciu a vráti aktuálne zobrazené hlásenie. Pri zadávaní odovzdajte `false` a odkladujte zobrazenie; v prípadoch, keď treba chybu zobraziť okamžite, napr. pri nesprávnom výbere súboru, odovzdajte `true`. Pri prepnutí jazyka vynechajte tretí parameter, aby sa zachoval aktuálny stav zobrazenia. Prázdny reťazec odstráni vlastnú chybu, pričom natívne kontroly povinnosti a formátu zostanú v platnosti.
- `Input` automaticky prepojí hlásenie. Pri samostatných natívnych ovládacích prvkoch možno po pripojení zavolať `const unbind = inputFeedback(input)`, napr. pri výbere súboru s profilovým obrázkom. Pred odstránením zavolajte `unbind()`.
- Výsledok určený viacerými poľami možno vytvoriť pomocou `errorBox('EditError')`, čím vznikne uzol chyby na úrovni formulára. Formulár doň pri zlyhaní zapíše text a pri novom zadaní alebo opätovnom pokuse ho vymaže. Sieťové chyby a zlyhania uloženia nemenia natívnu platnosť jednotlivých polí.
