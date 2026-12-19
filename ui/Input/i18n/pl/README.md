# Pływające etykiety – pole wprowadzania w stylu płynnego szkła

Pole wprowadzania z pływającymi etykietami, zrealizowane wyłącznie w CSS. Gdy nie wprowadzono danych, etykieta jest wyśrodkowana i pełni rolę podpowiedzi; po uzyskaniu fokusa lub przy istniejącej treści płynnie zmniejsza się i przesuwa w górę, stając się etykietą górną. Jednocześnie eksportowana jest lekka funkcja montująca, która przy zmianie języka odświeża etykiety i podpowiedzi w miejscu, bez utraty wprowadzonej treści i fokusa.

## Kluczowe punkty integracji

Do zamontowania potrzebny jest tylko kontener. Domyślnie generowane jest puste pole tekstowe. `init(label, hint?)` jednorazowo ustawia pływającą etykietę i podpowiedź przy skupieniu; wartość wprowadzania, wymaganie pola oraz stan wyłączenia są kontrolowane bezpośrednio przez natywne pole wprowadzania. Przed usunięciem formularza wywołaj `unmount()`.

Do haseł można użyć [InputPassword](https://webc.site/zh/ui/InputPassword), a do kodów weryfikacyjnych [InputCode](https://webc.site/zh/ui/InputCode). Zarówno pole hasła, jak i pole kodu weryfikacyjnego powiązane z istniejącym kontem zwracają `[input, init, unmount]`.

## Przykład użycia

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

W statycznej stronie HTML można również bezpośrednio zapisać następującą strukturę, aby ponownie wykorzystać style oparte wyłącznie na CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfejs i parametry

- `Input(dom, val = '', type = 'text', cls = '')`: montuje `<label class="Input">` w `dom` i zwraca `[ipt, init, unmount]`
- `ipt`: natywny element `<input>`, do którego można bezpośrednio odczytywać i zapisywać `.value` lub ustawić `.disabled = true`
- `init(label, hint?)` aktualizuje tekst w miejscu, zachowując wprowadzoną wartość i skupienie. Pominięcie podpowiedzi usuwa starą, ale zachowuje spację wymaganą do przełączania stanów CSS.
- `unmount()`: odmontowuje węzeł i wykonuje sprzątanie

## Klasy stylów i opis stanów

- `.Input`: domyślne pole wprowadzania w stylu płynnego szkła o wysokości `52px`, obsługujące logiczne pozycjonowanie RTL oraz świetlny efekt po uzyskaniu fokusa
- `.Input.Sm`: kompaktowa wersja o wysokości `42px` i zaokrągleniu `10px`, odpowiednia do pasków narzędzi i zgrupowanych wierszy formularzy
- `.Input.Mono`: wprowadzona treść przełącza się na czcionkę monospace `--font-mono`, etykieta pozostaje w standardowej czcionce bezszeryfowej
- `.Input.Err`: stan błędu walidacji – obramowanie, efekt świetlny po uzyskaniu fokusa, kursor i pływająca etykieta zmieniają kolor na ostrzegawczą czerwień
- `input:disabled`: automatycznie wyświetla stan wyłączenia z półprzezroczystym szarym tłem i kursorzem uniemożliwiającym interakcję

## Połączone pola wprowadzania

- `.InputStack` układa elementy formularza pionowo, dzięki czemu komunikaty o błędach pojawiają się bezpośrednio pod odpowiednimi polami. Odstępy można dostosować za pomocą `--input-gap`.
- `.InputRow` umieszcza pole wprowadzania obok selektora kodu kraju, przycisku kodu weryfikacyjnego i innych elementów, przy czym pole zajmuje pozostałą szerokość.
- Domyślnie importuj `inputAction` z `Input/action.js` i używaj go wraz z [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` zwraca `{ input, init, row, button, unmount }`. Przekaż nazwę klasy ikony przycisku, a następnie ustaw dla niego etykietę dostępności i obsługę kliknięcia. Przełącznik wyświetlania hasła oraz selektor daty korzystają z tego samego schematu.
- Po dodaniu `.InputGroup` do wiersza połączonego pola, komunikat o błędzie pojawi się pod całym wierszem. Selektor kodu kraju, przycisk kodu weryfikacyjnego i przełącznik wyświetlania hasła pozostaną na swoich miejscach.

## Komunikaty o błędach

Podczas wprowadzania ukrywaj stare komunikaty. Wypełnione dane są sprawdzane pod kątem formatu po utracie skupienia, a puste wymagane pola są zgłaszane podczas przesyłania formularza lub wywołania `reportValidity()`. Gdy wystąpią błędy w wielu polach, skupienie wraca do pierwszego z nich. Komunikat jest powiązany z polem wprowadzania za pomocą `aria-errormessage`, przy czym zachowywany jest istniejący atrybut `aria-describedby`.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Nazwa użytkownika nie może zawierać znaku @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nazwa użytkownika')
inputRequired(name)
```

- `inputRequired(input)` ustawia pole jako wymagane. W przypadku zwykłych pól tekstowych bez niestandardowego formatu blokuje również wprowadzanie wyłącznie spacji. W hasłach zachowywane są wprowadzone przez użytkownika spacje.
- `inputValidity(input, message, show?)` natychmiast aktualizuje natywną walidację i zwraca aktualnie wyświetlany komunikat. Podczas wprowadzania przekaż `false`, aby opóźnić wyświetlenie; w sytuacjach wymagających natychmiastowego powiadomienia, np. po wybraniu nieprawidłowego pliku, przekaż `true`. Przy zmianie języka pomiń trzeci parametr, aby zachować obecny stan wyświetlania. Pusty ciąg znaków usuwa niestandardowy błąd, ale natywne sprawdzenia wymagania i formatu nadal działają.
- `Input` automatycznie powiązuje komunikaty. W przypadku niezależnych natywnych elementów można po zamontowaniu wywołać `const unbind = inputFeedback(input)`, np. w selektorze plików awatara. Przed usunięciem wywołaj `unbind()`.
- Wyniki zależne od wielu pól można tworzyć za pomocą `errorBox('EditError')`, co generuje węzeł komunikatu na poziomie formularza. Formularz wpisuje w nim tekst w przypadku błędu, a komunikat jest czyszczony po ponownym wprowadzeniu danych lub ponowionej próbie. Błędy sieciowe i niepowodzenia zapisu nie wpływają na natywną poprawność poszczególnych pól.
