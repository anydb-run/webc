# Pływające etykiety – pole wprowadzania w stylu płynnego szkła

Pole wprowadzania z pływającymi etykietami, zrealizowane wyłącznie w CSS. Gdy nie wprowadzono danych, etykieta jest wyśrodkowana i pełni rolę podpowiedzi; po uzyskaniu fokusa lub przy istniejącej treści płynnie zmniejsza się i przesuwa w górę, stając się etykietą górną. Jednocześnie eksportowana jest lekka funkcja montująca, która przy zmianie języka odświeża etykiety i podpowiedzi w miejscu, bez utraty wprowadzonej treści i fokusa.

## Przykład użycia

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

W statycznej stronie HTML można również bezpośrednio zapisać następującą strukturę, aby ponownie wykorzystać style oparte wyłącznie na CSS:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfejs i parametry

- `Input(dom, val = '', type = 'text', cls = '')`: montuje w `dom` element `<label class="Input">` i zwraca `[ipt, set, unmount]`
- `ipt`: natywny element `<input>`, do którego można bezpośrednio odczytywać i zapisywać `.value` lub ustawić `.disabled = true`
- `set(label, hint?)`: aktualizuje w miejscu tekst pływającej etykiety; po przekazaniu `hint` synchronicznie aktualizuje podpowiedź drugorzędną po uzyskaniu fokusa (gdy wartość nie została przekazana lub jest pusta, automatycznie zachowywany jest `' '`, aby wymusić zmianę stanu w CSS)
- `unmount()`: odmontowuje węzeł i wykonuje sprzątanie

## Klasy stylów i opis stanów

- `.Input`: domyślne pole wprowadzania w stylu płynnego szkła o wysokości `52px`, obsługujące logiczne pozycjonowanie RTL oraz świetlny efekt po uzyskaniu fokusa
- `.Input.Sm`: kompaktowa wersja o wysokości `42px` i zaokrągleniu `10px`, odpowiednia do pasków narzędzi i zgrupowanych wierszy formularzy
- `.Input.Mono`: wprowadzona treść przełącza się na czcionkę monospace `--font-mono`, etykieta pozostaje w standardowej czcionce bezszeryfowej
- `.Input.Err`: stan błędu walidacji – obramowanie, efekt świetlny po uzyskaniu fokusa, kursor i pływająca etykieta zmieniają kolor na ostrzegawczą czerwień
- `input:disabled`: automatycznie wyświetla stan wyłączenia z półprzezroczystym szarym tłem i kursorzem uniemożliwiającym interakcję
