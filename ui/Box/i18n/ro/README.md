# Fereastră modală pop-up (acceptă overlay, buton de închidere și închidere prin tasta Esc)

Fereastra pop-up este afișată centrat, iar conținutul cardului poate fi personalizat. Se poate închide făcând clic pe butonul circular de închidere situat sub card sau pe overlay. Când sunt suprapuse mai multe ferestre pop-up, apăsarea tastei `Esc` închide doar cea mai de sus.

## Carduri încorporate

Apelați `boxCard(cls?)` pentru a crea un card cu același aspect ca ferestrele pop-up. Introduceți-l în pagină cu `$add(dom, card)`; conținutul este atașat de către apelant. Cardurile încorporate nu au overlay, buton de închidere sau ascultare a tastaturii, fiind potrivite pentru previzualizarea formularelor.

## Ferestre pop-up deja asociate

- [Confirm](https://webc.site/zh/ui/Confirm) așteaptă confirmarea utilizatorului prin `await Confirm(titlu, descriere)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) afișează un document Markdown prin `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inițializează gestionarea conturilor și, după configurarea metodelor de autentificare necesare, apelează direct `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) utilizează `const [, open] = init(load, submit)`, apoi apelează `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) și [Search](https://webc.site/zh/ui/Search) oferă, respectiv, `i18nOpen` și `searchOpen`; la apelare, returnează o funcție pentru închiderea manuală.

## Așteptarea acțiunii utilizatorului

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Confirmă'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` apelează `done()` pentru a indica acceptarea și returnează `true`. Overlay-ul, butonul de închidere, tasta Esc sau un semnal de anulare returnează `false`. La închidere, conținutul este mai întâi dezinstalat, focusul original este restabilit, apoi se încheie așteptarea.

## Gestionarea ferestrelor pop-up și a rezultatelor

- `boxDialog(render, cls, dom?)` returnează `[result, close]`. Apelarea lui `done(value)` finalizează operațiunea și returnează rezultatul de business; la apelarea lui `close()`, `await result` returnează `false`.
- `boxScope(dialog)` returnează `[open, dismiss]`. `await open(...args)` așteaptă rezultatul. La dezinstalarea paginii corespunzătoare, apelarea lui `dismiss()` închide doar ferestrele pop-up deschise pe acea pagină, în timp ce operațiunile de business deja trimise continuă să se execute.

## Control manual al închiderii

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Conținut de notificare')
  $add(card, title)
  return () => {}
})
```

## Descrierea parametrilor

- Exportul implicit este `Box(render, dom?, cls?, onClose?, closable?)`, care returnează funcția manuală de închidere `close()`.
- `render(card, boxClose)`：Atârnă conținutul ferestrei pop-up și poate returna o funcție de curățare
- `dom`：Containerul țintă pentru atașare, implicit se folosește `$root()`
- `cls`：Clasă suplimentară adăugată nodului rădăcină `.Box` (de exemplu, `Wide` pentru o fereastră pop-up lată)
- `onClose`：Funcția de apelare pentru notificare după închiderea ferestrei pop-up
- `closable`: indică dacă se permite închiderea prin fundal, buton de închidere și tasta `Esc`; implicit `true`
