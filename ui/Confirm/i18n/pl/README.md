# Czekaj na potwierdzenie użytkownika przed wykonaniem operacji

Stosowane w operacjach wymagających ponownego potwierdzenia, takich jak odświeżanie tokena czy usuwanie rekordów. Kliknięcie „Potwierdź" zwraca `true`, a anulowanie, naciśnięcie klawisza Esc, kliknięcie maski lub przycisku zamknięcia na dole zwraca `false`. Po zamknięciu okna i przywróceniu poprzedniego fokusu strona wywołująca decyduje, czy zainicjować żądanie.

```js
if (await Confirm('Odświeżyć token?')) await refresh()
```

## Nazwij przyciski zgodnie z operacją

```js
const accepted = await Confirm(
  'Usunąć token?',
  'Po usunięciu nie będzie można go przywrócić, a powiązane aplikacje stracą dostęp.',
  'Usuń token',
  'Zachowaj'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` zwraca `Promise<boolean>`. Tytuł jest wymagany; opis domyślnie jest ukryty, a przyciski domyślnie mają etykiety „Potwierdź" i „Anuluj".
- Wszystkie teksty są wyświetlane jako czysty tekst. Po otwarciu fokus znajduje się na przycisku anulowania; klawisz Tab przełącza fokus między przyciskami, a Enter lub spacja wykonuje bieżącą operację.
- Każde wywołanie czeka niezależnie. W przypadku nakładania się okien klawisz Esc anuluje tylko to znajdujące się na wierzchu.

## Aktualizuj teksty i zamykaj wcześniej

```js
const [result, init, close] = confirmOpen('Usunąć token?')
init('Usunąć token?', 'Po usunięciu nie będzie można go przywrócić.', 'Usuń', 'Zachowaj')
```

- Wywołaj `init(title, detail?, accept?, cancel?)` wewnątrz callbacka `$i18n` na stronie, aby zaktualizować teksty w miejscu, zachowując fokus. Domyślne etykiety przycisków są aktualizowane zgodnie z językiem.
- Przy odinstalowywaniu strony wywołaj `close()`, aby anulować tylko to potwierdzenie; wielokrotne wywołania nie mają wpływu. Wartość zwracana przez `await result` jest taka sama jak w przypadku `await Confirm(...)`.
- Przy dostosowywaniu układu [Box](https://webc.site/zh/ui/Box) funkcja `confirmMount(card, done)` zwraca `[init, unmount]`. Kliknięcie przycisku wywołuje `done(true)` lub `done(false)`, a zewnętrzna warstwa zarządza zamknięciem i odinstalowaniem.
