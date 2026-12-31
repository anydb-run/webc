# Modálne vyskakovacie okno (podpora prekrytia, tlačidla na zatvorenie a zatvorenia klávesom Esc)

Pop-up sa zobrazí v strede obrazovky a obsah karty možno prispôsobiť. Zatvorí sa kliknutím na okrúhle tlačidlo zatvorenia pod kartou alebo na prekryv. Pri prekrývaní viacerých pop-upov stlačenie `Esc` zatvorí iba tú najvrchnejšiu.

## Vložená karta

Volaním `boxCard(cls?)` vytvoríte kartu s rovnakým vzhľadom ako pop-up. Pomocou `$add(dom, card)` ju vložíte do stránky a jej obsah pripojí volajúci kód. Vložená karta nemá prekryv, tlačidlo zatvorenia ani odpočúvanie klávesnice, takže je vhodná na náhľad formulárov.

## Pridružené pop-upy

- [Confirm](https://webc.site/zh/ui/Confirm) čaká na potvrdenie používateľa pomocou `await Confirm(názov, popis)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) zobrazí dokument Markdown pomocou `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicializuje správu účtov a po potrebe zaregistruje spôsoby prihlásenia; následne priamo zavolá `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) používa `const [, open] = init(load, submit)` a následne zavolá `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) a [Search](https://webc.site/zh/ui/Search) poskytujú `i18nOpen` a `searchOpen`. Po zavolaní vrátia funkciu na ručné zatvorenie.

## Čakanie na akciu používateľa

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Potvrdiť'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` zavolá `done()` na označenie súhlasu a vráti `true`. Prekryv, tlačidlo zatvorenia, kláves `Esc` alebo signál zrušenia vrátia `false`. Pri zatváraní sa najprv odmontuje obsah a obnoví pôvodné zameranie a až potom sa čakanie ukončí.

## Správa pop-upov a výsledkov

- `boxDialog(render, cls, dom?)` vráti `[result, close]`. Volaním `done(value)` dokončíte operáciu a vrátite výsledok; pri zavolaní `close()` sa `await result` vráti `false`.
- `boxScope(dialog)` vráti `[open, dismiss]`. `await open(...args)` čaká na výsledok. Pri odmontovaní príslušnej stránky zavolajte `dismiss()`, čím sa zatvoria iba pop-upy otvorené na tejto stránke; už odoslané obchodné operácie sa budú naďalej vykonávať.

## Vlastná kontrola zatvárania

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Upozornenie')
  $add(card, title)
  return () => {}
})
```

## Popis parametrov

- Predvolene sa exportuje `Box(render, dom?, cls?, onClose?, closable?)`, ktorá vráti funkciu na ručné zatvorenie `close()`.
- render(card, boxClose): Pripojí obsah vyskakovacieho okna a môže vrátiť uzatváraciu funkciu na čistenie
- dom: Cieľový kontajner, do ktorého sa obsah pripojí; predvolene sa používa `$root()`
- `cls`: doplnkové triedové meno pridané k koreňovému uzlu `.Box` (napr. `Wide` pre široké vyskakovacie okno)
- `onClose`：Návratová výzva na oznámenie po zatvorení vyskakovacieho okna
- `closable`: Určuje, či je povolené zatvorenie kliknutím na maskovanie, tlačidlom zatvorenia aj klávesom `Esc`. Predvolená hodnota je `true`
