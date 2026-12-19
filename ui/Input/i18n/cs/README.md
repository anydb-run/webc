# Vstupní pole s plovoucím popiskem ve stylu liquid glass

Vstupní pole s plovoucím popiskem implementované čistým CSS – bez zadání je popisk vycentrovaný a slouží jako placeholder, při zaměčení nebo při existujícím obsahu se plynulým zúšením posune nahoru jako horní popisek; zároveň se exportuje lehká funkce pro připojení, která při přepínání jazyka obnoví popisek a nápovědu na místě, aniž by se ztratily vložený obsah a fokus.

## Klíčové body integrace

Připojení vyžaduje pouze kontejner. Ve výchozím nastavení se vytvoří prázdné textové pole. `init(label, hint?)` najednou nastaví plovoucí štítek a nápovědu při zaměření; hodnotu vstupu, povinnost a stav zakázání lze přímo ovládat prostřednictvím nativního vstupního pole. Před odstraněním formuláře zavolejte `unmount()`.

Pro hesla lze použít [InputPassword](https://webc.site/zh/ui/InputPassword) a pro ověřovací kódy [InputCode](https://webc.site/zh/ui/InputCode). Jak heslové pole, tak pole ověřovacího kódu propojené s existujícím účtem vrací `[input, init, unmount]`.

## Příklad použití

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

V statické HTML stránce lze přímo napsat níže uvedenou strukturu pro opakované využití čistě CSS stylů:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Rozhraní a parametry

- `Input(dom, val = '', type = 'text', cls = '')`: připojí k `dom` prvek `<label class="Input">` a vrátí `[ipt, init, unmount]`.
- `ipt` : Nativní element `<input>`, lze přímo číst a zapisovat `.value` nebo nastavit `.disabled = true`
- `init(label, hint?)` aktualizuje text přímo na místě a zachovává obsah vstupu i zaměření. Pokud je nápověda vynechána, odstraní se stará nápověda, ale ponechá se mezera potřebná pro přepínání stavů CSS.
- `unmount()` : Odpojí uzel a provede úklid

## Třídy stylů a popis stavů

- `.Input` : Výchozí vstupní pole v liquid glass stylu s plovoucím popiskem a výškou `52px`, podpora logického polohování RTL a prstence zaměčení při najetí
- `.Input.Sm` : Kompaktní výška `42px` a zaoblené rohy `10px`, vhodné pro nástrojové panely a řádky s kombinovanými formuláři
- `.Input.Mono` : Vložený obsah se přepne na monospace font `--font-mono`, popisek zůstává v běžném bezpatkovém písmu
- `.Input.Err` : Stav chybné validace – rámeček, záře zaměčení, kurzor i plovoucí popisek se jednotně přepnou na výstražnou červenou
- `input:disabled` : Automaticky zobrazí polooprůhledné šedé pozadí neaktivního stavu a neaktivní kurzor

## Kombinovaná vstupní pole

- `.InputStack` svisle uspořádá prvky formuláře tak, aby chybová hlášení následovala bezprostředně za příslušnými vstupními poli. Vzdálenost lze upravit pomocí `--input-gap`.
- `.InputRow` umístí vstupní pole vedle prvků, jako jsou volič předvolby a tlačítko ověřovacího kódu; vstupní pole přitom zabere zbývající šířku.
- Z `Input/action.js` se ve výchozím nastavení importuje `inputAction`, který se používá spolu s [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` vrátí `{ input, init, row, button, unmount }`. Předajte do tlačítka název třídy ikony a poté mu nastavte přístupný název a akci kliknutí. Stejnou strukturu využívá přepínač zobrazení hesla i volič data.
- Při přidání `.InputGroup` ke kombinovanému řádku se chybová hlášení zobrazí pod celým řádkem. Předvolba, tlačítko ověřovacího kódu a přepínač zobrazení hesla zůstanou na svém místě.

## Chybová hlášení

Při zadávání se stará hlášení skryje. Po ztracení zaměření se zkontroluje formát vyplněného obsahu; u prázdných povinných polí se hlášení zobrazí při odeslání nebo zavolání `reportValidity()`. Pokud je současně chybných více polí, zaměření se vrátí k prvnímu chybnému poli. Hlášení je ke vstupnímu poli propojeno pomocí `aria-errormessage` a stávající `aria-describedby` se zachová.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Uživatelské jméno nesmí obsahovat @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Uživatelské jméno')
inputRequired(name)
```

- `inputRequired(input)` nastaví povinné vyplnění. U běžných textových polí bez vlastního formátu navíc zablokuje čistě prázdný obsah. U hesel se mezery zadané uživatelem zachovají.
- `inputValidity(input, message, show?)` okamžitě aktualizuje nativní ověření a vrátí aktuálně zobrazené hlášení. Při zadávání předajte `false`, aby se zobrazení odložilo; v situacích, kdy je třeba hlášení zobrazit okamžitě, například po výběru nesprávného souboru, předajte `true`. Při přepínání jazyka vynechte třetí parametr, aby se zachoval aktuální stav zobrazení. Prázdný řetězec odstraní vlastní chybu, zatímco nativní kontroly povinnosti a formátu zůstanou v platnosti.
- `Input` automaticky propojuje hlášení. U samostatných nativních prvků lze po jejich připojení zavolat `const unbind = inputFeedback(input)`, například u voliče souboru s avatarem. Před odstraněním zavolejte `unbind()`.
- Pro výsledek závislý na více polích lze pomocí `errorBox('EditError')` vytvořit uzel hlášení na úrovni formuláře. Formulář do něj při neúspěchu zapíše text a při opětovném zadání nebo zopakování pokusu jej vymaže. Síťové výjimky a selhání uložení nemění nativní platnost jednotlivých polí.
