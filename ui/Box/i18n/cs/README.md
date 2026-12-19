# Modální vyskakovací okno (podporuje překryv, tlačítko pro zavření a zavření klávesou Esc)

Vyskakovací okno se zobrazí ve středu a obsah karty lze libovolně přizpůsobit. Zavře se kliknutím na kulaté zavírací tlačítko pod kartou nebo na překryv. Při překrytí více oken stisknutí `Esc` zavře pouze to nejvyšší.

## Vnořená karta

Voláním `boxCard(cls?)` vytvoříte kartu se stejným vzhledem jako vyskakovací okno. Pomocí `$add(dom, card)` ji vložte do stránky; obsah připojí volající. Vnořené karty nemají překryv, zavírací tlačítko ani odposlech klávesnice, takže jsou vhodné pro náhled formulářů.

## Přidružená vyskakovací okna

- [Confirm](https://webc.site/zh/ui/Confirm) čeká na potvrzení uživatele pomocí `await Confirm(název, popis)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) zobrazí dokument Markdown pomocí `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicializuje správu účtů, po registraci způsobů přihlášení dle potřeby pak přímo zavolá `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) používá `const [, open] = init(load, submit)` a následně zavolá `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) a [Search](https://webc.site/zh/ui/Search) poskytují resp. `i18nOpen` a `searchOpen`; po zavolání vrací funkci pro ruční zavření.

## Čekání na akci uživatele

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Potvrdit'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` – zavoláním `done()` označíte výsledek jako schválený a vrátí se `true`. Překryv, zavírací tlačítko, klávesa Esc nebo signál zrušení vrátí `false`. Při zavírání se nejprve odpojí obsah a obnoví původní zaměření, teprve poté se ukončí čekání.

## Správa vyskakovacích oken a výsledků

- `boxDialog(render, cls, dom?)` vrátí `[result, close]`. Zavoláním `done(value)` dokončíte operaci a vrátíte obchodní výsledek; při zavolání `close()` `await result` vrací `false`.
- `boxScope(dialog)` vrátí `[open, dismiss]`. `await open(...args)` čeká na výsledek. Zavoláním `dismiss()` při odpojení příslušné stránky se zavřou pouze vyskakovací okna otevřená na této stránce; již odeslané obchodní operace pokračují v exekuci.

## Vlastní ovládání zavírání

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Upozornění')
  $add(card, title)
  return () => {}
})
```

## Popis parametrů

- Výchozí export `Box(render, dom?, cls?, onClose?, closable?)` vrací funkci pro ruční zavření `close()`.
- render(card, boxClose): připojí obsah vyskakovacího okna a vrátí uzavírku pro vyčištění
- `dom`：Cíl připojení, výchozím způsobem se používá `$root()`
- `cls`: dodatečná třída přidaná k kořenovému uzlu `.Box` (např. `Wide` pro široké vyskakovací okno)
- Návratová funkce pro oznámení po zavření vyskakovacího okna
- `closable`: Určuje, zda je možné zavření kliknutím na masku, tlačítkem pro zavření nebo klávesou `Esc`. Výchozí hodnota: `true`
