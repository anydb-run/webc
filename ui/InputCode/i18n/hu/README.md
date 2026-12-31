# Hitelesítő kód bevitel és újraküldési visszaszámlálás

Futtassa a `webc add InputCode` parancsot. A komponens egy fiók- és egy hitelesítő kódbeviteli mezőt rögzít, és egyszerre két sor szöveget állít be.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mail', 'Hitelesítő kód', 'Kérjük, adja meg az e-mailben kapott hitelesítő kódot')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` alapértelmezés szerint e-mailt használ, a fiók megadása kötelező. Érvénytelen formátum esetén a fiók mező alatt hibaüzenet jelenik meg, és a küldés leáll. SMS-es űrlaphoz adja meg a `'tel'` értéket, majd hívja meg az `init('Telefonszám', 'Hitelesítő kód', 'Kérjük, adja meg az SMS-ben kapott hitelesítő kódot')` függvényt.
- `init(account_label, code_label, hint?)` helyben frissíti a két sor címkéjét és a hitelesítő kód útmutatóját. Ha az útmutató elmarad, a korábbi hibaüzenet törlődik. Nyelv váltásakor a beírt értékek, a fókusz és a visszaszámlálás megmaradnak.
- `sendCode(account, signal)` egy szél- és belső szóközöktől megtisztított e-mail-címet vagy telefonszámot, valamint egy `AbortSignal` objektumot fogad. Visszatérhet közvetlenül a várakozási másodpercek számával, vagy `Promise<number>` értéket is visszaadhat. A példa alapértelmezés szerint `60` értéket ad vissza, vagyis 60 másodperc elteltével engedélyezi az újraküldést. Éles környezetben a szerver által visszaadott időt kell figyelembe venni.
- Csak pozitív szám indítja el a visszaszámlálást. A `0` visszatérési érték azt jelzi, hogy a kód nem került elküldésre; hiba esetén a gomb újrakísérletet javasol. Küldés közben a gombon [Load](https://webc.site/zh/ui/Load) animáció jelenik meg, sikeres küldés után „Elküldve" szöveg és [gyűrű alakú visszaszámláló](https://webc.site/zh/ui/Countdown) látható. Egérkurzorral, érintéssel vagy billentyűzettel való fókuszálás során megjelenik az újraküldésről szóló információ. Küldés és visszaszámlálás közben a kód többször nem küldhető el. A komponens eltávolításakor a küldési kérés megszakad.
- Sikeres küldés után a fókuszt a hitelesítő kód mezőjére állítja. A `code.value` karakterlánc, amely megőrzi a kezdő nullákat. Fiók váltásakor vagy sikeres küldés után a régi hitelesítő kód és a hozzá tartozó hibaüzenet együttesen törlődik. Az eredeti fiók visszaállításakor a fennmaradó idő is helyreáll.
- `unmount()` eltávolítja a két sort, megszakítja a kérést, valamint letiltja a hitelesítő kódot, az időzítőt és az eseményfigyelőket.

## Ha az űrlap már tartalmaz fiókbeviteli mezőt

A példában az `initSender` a komponens által exportált `init` függvény.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Hitelesítő kód', 'Kérjük, adja meg az e-mailben kapott hitelesítő kódot')
```

`account` egy meglévő natív beviteli mező, amelyet az űrlap kezel. Ugyanazon `mount` használatával a visszaszámlálás űrlapok között is megőrizhető. A telefonos bejelentkezés, a regisztráció és a jelszó-visszaállítás külön-külön küldőkomponenst hoz létre, mindegyik önállóan vezeti a visszaszámlálást.

[InputPhone](https://webc.site/zh/ui/InputPhone) komponens használatakor a `mount(form, phone.input, phone.number)` hívást kell alkalmazni. Az opcionális harmadik paraméter egy olyan függvény, amely a fiókkarakterláncot olvassa ki; a küldés, a fiókváltozás észlelése és a visszaszámlálás során az általa visszaadott teljes számot használják.
