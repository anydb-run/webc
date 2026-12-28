# Kombinacja ustawień konta według potrzeb

Użyj `init(load)`, aby utworzyć stronę ustawień, a następnie dodawaj pola za pomocą `push` w kolejności wyświetlania. Każda instancja jest konfigurowana niezależnie; pola, które nie zostaną dodane, nie będą wyświetlane. Minimalna konfiguracja wymaga tylko jednego pola.

```js
const settings = init(load).push(nameField(rename))
```

Po otwarciu strony ustawień najpierw wyświetlany jest komunikat `Load`. Gdy dane będą gotowe, pokazany zostaje przegląd. Menu oraz okno potwierdzenia usunięcia są ładowane dopiero po otwarciu listy kontaktów; w trakcie ładowania wyświetlany jest komunikat `Load`. Komponenty do wprowadzania numeru telefonu, kodu weryfikacyjnego, hasła lub przycinania obrazu są ładowane dopiero po przejściu do strony edycji. W trakcie oczekiwania można wrócić, a spóźnione wyniki nie nadpiszą bieżącej strony.

Przełącznik „Posiada awatar" w demonstracji służy do porównania dwóch sposobów dodawania awatara: przesyłania i przycinania. Po wyłączeniu i ponownym włączeniu przywracany jest ostatnio zapisany awatar. Przełącznik wpływa wyłącznie na demonstrację; w integracji stan wyświetlania jest określany przez adres awatara zawarty w danych.

## Pola kombinowane

`push(...field_li)` zwraca tę samą funkcję montującą, co umożliwia wywoływanie łańcuchowe. Dodawanie pól w trakcie otwartej strony powoduje zachowanie istniejących danych wprowadzanych oraz odliczania kodu weryfikacyjnego.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` to funkcja `init` z modułu [Auth](https://webc.site/zh/ui/Auth). Można również bezpośrednio wywołać `const unmount = settings(dom, uid, onSaved, onBack)`. Po przekazaniu `onBack` na stronie głównej wyświetlany jest przycisk powrotu. Po pomyślnym zapisaniu wywoływana jest opcjonalna funkcja `onSaved`, która informuje zewnętrzny system o konieczności odświeżenia listy kont. Przed opuszczeniem strony należy wywołać `unmount()`.

## Sposób edycji

- Gdy awatar nie jest ustawiony, wyświetlany jest napis „Awatar". Kliknięcie tekstu lub ikony ołówka umożliwia bezpośredni wybór obrazu. Gdy awatar już istnieje, kliknięcie obrazu lub ikony ołówka otwiera [ImgCrop](https://webc.site/zh/ui/ImgCrop), gdzie można ponownie przyciąć lub zmienić obraz. Awatar zostaje zaktualizowany dopiero po zapisaniu.
- Nazwa użytkownika jest edytowana w miejscu za pomocą [InlineEdit](https://webc.site/zh/ui/InlineEdit). Naciśnięcie Enter zapisuje zmiany, a Esc je anuluje.
- Hasło oraz dane kontaktowe są edytowane na osobnych stronach. Po powrocie niezatwierdzone treści są odrzucane. Strona główna ustawień wyświetla tylko główny adres e-mail i główny numer telefonu.

## Pobieranie danych

`load(uid, signal)` zwraca `[nazwa użytkownika, lista adresów e-mail, lista numerów telefonów, adres awatara, informacja, czy hasło zostało ustawione]`. Każdy element danych kontaktowych ma postać `[wartość, informacja, czy jest to główny element]`. Każdy typ danych kontaktowych ma co najwyżej jeden główny element; puste listy są reprezentowane przez `[]`, a brak awatara przez pusty ciąg znaków. Nie należy zwracać hasła.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` to identyfikator użytkownika wiersza, dla którego otwarto ustawienia; może różnić się od identyfikatora bieżącego konta. Serwer powinien na podstawie tego identyfikatora sprawdzić status logowania oraz uprawnienia do wykonywania operacji. W przypadku niepowodzenia ładowania można spróbować ponownie. Po opuszczeniu strony ustawień ładowanie jest anulowane, a spóźnione wyniki są ignorowane.

## Zapisywanie danych

Funkcja zwrotna może bezpośrednio zwrócić wynik lub zwrócić obiekt Promise. Z wyjątkiem przesyłania i wysyłania kodu weryfikacyjnego, w przypadku pomyślnego zapisu zwracany jest `1`, w przypadku odrzucenia — `0`, a w przypadku błędu żądania wywoływany jest wyjątek. W razie niepowodzenia wprowadzone dane są zachowywane. W trakcie zapisu zabrania się wielokrotnego przesyłania. Po zwróceniu wyniku lub zamknięciu okna dialogowego już rozpoczęte operacje są kontynuowane, a po pomyślnym zakończeniu nadal powiadamiane jest zewnętrzne środowisko o konieczności odświeżenia.

- `rename(uid, name)` zapisuje nazwę użytkownika po usunięciu białych znaków z początku i końca; odpowiada ona wyświetlanej nazwie na liście kont.
- `upload(uid, file)` przyjmuje przycięty plik PNG o wymiarach 512 × 512. W przypadku sukcesu zwraca adres awatara możliwy do wyświetlenia; w przypadku niepowodzenia zwraca pusty ciąg znaków. Można użyć `avatarField(upload, renderAvatar)` do niestandardowego wyświetlania awatara; `renderAvatar(dom, url)` zwraca funkcję odinstalowującą. Adres awatara musi być możliwy do odczytania przez płótno. Jeśli wyświetlaną wartością jest identyfikator zasobu, można przekazać trzeci parametr `source(value, container)`, który zwraca adres obrazu możliwy do odczytania.
- `avatarField(upload, renderAvatar, source, min_size)` — czwarty parametr określa minimalną długość boku obszaru przycięcia na oryginalnym obrazie. Domyślnie obraz jest wyświetlany dwukrotnie, zachowując 256 pikseli. W przypadku użycia domyślnego renderowania można zapisać: `avatarField(upload, undefined, undefined, 320)`. Nie można zapisać, jeśli dekodowanie obrazu się nie powiedzie lub jego wymiary są niewystarczające.
- `changePassword(uid, current, next)` zmienia hasło. Podczas pierwszego ustawiania hasła `current` jest pustym ciągiem znaków. Interfejs dwukrotnie weryfikuje nowe hasło, a serwer sprawdza zarówno obecne, jak i nowe hasło.

## Wiele adresów e-mail i numerów telefonów

Oba rodzaje danych kontaktowych obsługiwane są w ten sam sposób. Przy pierwszym kliknięciu ikony ołówka dane są dodawane bezpośrednio. Jeśli istnieją już zapisy, kliknięcie ikony ołówka otwiera listę zarządzania, na której przycisk plus na dole umożliwia dodanie kolejnych wpisów. Każdy wpis można edytować. W menu pozostałych pozycji można ustawić pozycję jako główną lub potwierdzić usunięcie. Aby usunąć pozycję główną, należy najpierw ustawić inną jako główną.

- `send(uid, value, signal)` wysyła kod weryfikacyjny na nowy adres e-mail lub numer telefonu i zwraca liczbę sekund oczekiwania przed ponownym wysłaniem. W przypadku niepowodzenia wysyłania wywoływany jest wyjątek. Anulowanie edycji przerywa wysyłanie. Numery telefonów zawierają numer kierunkowy, na przykład `+8613900000000`.
- `save(uid, previous, value, code)` weryfikuje oraz dodaje lub zastępuje dane kontaktowe. Podczas dodawania `previous` jest pustym ciągiem znaków, a pierwszy wpis automatycznie staje się wpisem głównym. Podczas zastępowania zachowywany jest poprzedni status głównego wpisu.
- `primary(uid, value)` ustawia podaną wartość jako jedyny główny wpis tego typu. Poprzedni główny wpis pozostaje jako zwykły wpis.
- `remove(uid, value)` usuwa wpis, który nie jest główny.

## Rozszerzenia

`settings.push(customField)` dodaje niestandardowy komponent. `customField(dom, uid, profile, onSaved, open)` otrzymuje węzeł montujący, identyfikator użytkownika, aktualny profil, funkcję zwrotną odświeżania oraz funkcję otwierającą podstronę. Komponent może wykorzystywać [EditRow](https://webc.site/zh/ui/EditRow); po pomyślnym zapisie wywołuje `onSaved?.()` i zwraca funkcję odinstalowującą, która zwalnia jego nasłuchiwacze oraz zasoby.

Wywołanie `open(view)` przenosi do podstrony. `view(body, setTitle, back)` montuje zawartość w `body`, wywołanie `setTitle(text)` aktualizuje tytuł, a zwracana funkcja odinstalowująca zwalnia zasoby. Po pomyślnym zapisie lub anulowaniu wywoływane jest `back()`. W przypadku wielopoziomowych stron można użyć `open(view, previous)`, aby określić sposób odtworzenia poprzedniej strony; jeśli ten parametr zostanie pominięty, powrót nastąpi do strony głównej.
