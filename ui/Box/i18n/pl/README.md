# Modalne okno wyskakujące (obsługuje maskę, przycisk zamknięcia i zamykanie klawiszem Esc)

Okno wyskakujące jest wyśrodkowane, a zawartość karty można dostosować. Zamkniesz je, klikając okrągły przycisk zamknięcia pod kartą lub nakładkę. Gdy nałożono wiele okien, naciśnięcie `Esc` zamyka wyłącznie to górne.

## Karta osadzona

Wywołanie `boxCard(cls?)` tworzy kartę o identycznym wyglądzie co okno wyskakujące. Wstaw ją na stronę za pomocą `$add(dom, card)`; zawartość dołącza wywołujący. Karta osadzona nie ma nakładki, przycisku zamknięcia ani nasłuchu klawiatury, więc nadaje się do podglądu formularza.

## Okna wyskakujące z powiązaną logiką

- [Confirm](https://webc.site/zh/ui/Confirm) oczekuje na potwierdzenie użytkownika przez `await Confirm(tytuł, opis)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) wyświetla dokument Markdown przez `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) inicjalizuje zarządzanie kontem; po zarejestrowaniu metod logowania w razie potrzeby wywołaj bezpośrednio `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) używa `const [, open] = init(load, submit)`, a następnie wywołuje `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) oraz [Search](https://webc.site/zh/ui/Search) udostępniają odpowiednio `i18nOpen` i `searchOpen`; po wywołaniu zwracają funkcję ręcznego zamknięcia.

## Oczekiwanie na akcję użytkownika

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Potwierdź'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

W `boxOpen(render, cls, signal?, dom?)` wywołanie `done()` oznacza zatwierdzenie i zwraca `true`. Nakładka, przycisk zamknięcia, klawisz Esc lub sygnał przerwania zwracają `false`. Przy zamykaniu najpierw odłącza się zawartość i przywraca pierwotne skupienie, a następnie kończy oczekiwanie.

## Zarządzanie oknami i wynikami

- `boxDialog(render, cls, dom?)` zwraca `[result, close]`. Wywołanie `done(value)` kończy działanie i zwraca wynik biznesowy; przy zamknięciu przez `close()` wartość `await result` wynosi `false`.
- `boxScope(dialog)` zwraca `[open, dismiss]`. `await open(...args)` czeka na wynik. Wywołanie `dismiss()` przy odłączaniu strony macierzystej zamyka wyłącznie okna otwarte na tej stronie; już przesłane operacje biznesowe są nadal wykonywane.

## Ręczne sterowanie zamykaniem

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Treść podpowiedzi')
  $add(card, title)
  return () => {}
})
```

## Opis parametrów

- Domyslny eksport `Box(render, dom?, cls?, onClose?, closable?)` zwraca funkcję ręcznego zamknięcia `close()`.
- render(card, boxClose): montuje zawartość wyskakującego okna i zwraca domknięcie do czyszczenia
- dom: kontener docelowy do montowania, domyślnie używany jest `$root()`
- `cls`: Dodatkowa nazwa klasy dołączana do węzła głównego `.Box` (np. `Wide` dla szerokiego okna wyskakującego)
- `onClose`: Funkcja zwrotna powiadamiająca po zamknięciu wyskakującego okna
- `closable`：Określa, czy zezwala na zamykanie po kliknięciu na maskę, przyciskiem zamknięcia oraz klawiszem `Esc`. Domyślnie `true`
