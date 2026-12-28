# Wprowadzanie kodu weryfikacyjnego i odliczanie do ponownego wysłania

Uruchom `webc add InputCode`. Komponent zamontuje dwa pola do wprowadzania danych: jedno na konto, drugie na kod weryfikacyjny, ustawiając jednocześnie dwa wiersze tekstu.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mail', 'Kod weryfikacyjny', 'Wprowadź kod weryfikacyjny z wiadomości e-mail')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` domyślnie korzysta z adresu e-mail, a pole konta jest wymagane. W przypadku nieprawidłowego formatu wyświetlane jest powiadomienie pod polem konta, a wysyłanie zostaje wstrzymane. W formularzu SMS należy przekazać `'tel'`, a następnie wywołać `init('Numer telefonu', 'Kod weryfikacyjny', 'Wprowadź kod weryfikacyjny z wiadomości SMS')`.
- `init(account_label, code_label, hint?)` aktualizuje na miejscu etykiety obu wierszy oraz podpowiedź dotyczącą kodu weryfikacyjnego. Pominięcie podpowiedzi usuwa poprzednią. Zmiana języka zachowuje wprowadzone wartości, fokus oraz odliczanie.
- `sendCode(account, signal)` przyjmuje ciąg znaków z adresem e-mail lub numerem telefonu (po usunięciu białych znaków z początku i końca) oraz `AbortSignal`. Może bezpośrednio zwrócić liczbę sekund oczekiwania lub `Promise<number>`. Przykład domyślnie zwraca `60`, co oznacza, że ponowne wysłanie jest dozwolone po 60 sekundach. W środowisku produkcyjnym należy uwzględnić liczbę sekund zwróconą przez serwer.
- Odliczanie rozpoczyna się tylko dla dodatnich liczb. Zwrócenie `0` oznacza, że żądanie nie zostało wysłane; w przypadku wywołania błędu przycisk wyświetla komunikat o ponownej próbie. Podczas wysyłania przycisk pokazuje animację [Load](https://webc.site/zh/ui/Load), a po pomyślnym wysłaniu — komunikat „Wysłano" oraz [kołowe odliczanie](https://webc.site/zh/ui/Countdown). Po najechaniu, dotknięciu lub ustawieniu fokusu za pomocą klawiatury można wyświetlić informację o możliwości ponownego wysłania. W trakcie wysyłania i odliczania nie można ponownie wysłać kodu. Odmontowanie komponentu przerywa żądanie wysyłania.
- Po pomyślnym wysłaniu fokus zostaje ustawiony na polu wprowadzania kodu weryfikacyjnego. `code.value` jest ciągiem znaków, który zachowuje wiodące zera. Po zmianie konta lub pomyślnym wysłaniu kodu poprzedni kod weryfikacyjny wraz z powiązanym komunikatem o błędzie zostaje wyczyszczony. Po powrocie do poprzedniego konta przywracany jest pozostały czas odliczania.
- `unmount()` odmontowuje oba wiersze, anuluje żądanie oraz czyści kod weryfikacyjny, timer i nasłuchiwacze.

## Formularz posiada już pole do wprowadzania konta

W przykładzie `initSender` to funkcja `init` eksportowana przez ten komponent.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Kod weryfikacyjny', 'Wprowadź kod weryfikacyjny z wiadomości e-mail')
```

`account` to istniejące natywne pole wprowadzania, zarządzane przez formularz. Ponowne użycie tego samego `mount` pozwala zachować odliczanie między formularzami. W przypadku logowania SMS, rejestracji i resetowania hasła należy utworzyć osobnych nadawców, z których każdy prowadzi niezależne odliczanie.

W przypadku połączenia z [InputPhone](https://webc.site/zh/ui/InputPhone) należy użyć `mount(form, phone.input, phone.number)`. Opcjonalny trzeci parametr to funkcja odczytująca ciąg znaków konta; wysyłanie, wykrywanie zmian konta oraz odliczanie wykorzystują zwracany przez nią pełny numer.
