# Logowanie, rejestracja i przełączanie między kontami

Uruchom `webc add Auth`, a jeśli potrzebujesz wbudowanej strony ustawień, uruchom również `webc add UserConf`. Najpierw powiąż interfejs zarządzania kontami, a następnie wybierz, które metody logowania mają być dostępne. E-mail, hasło do numeru telefonu, SMS oraz uwierzytelnianie przez usługi zewnętrzne można włączać niezależnie.

Status konta można subskrybować niezależnie. Formularz i lista kont są ładowane dopiero po otwarciu okna logowania lub zamontowaniu widoku osadzonego; w czasie oczekiwania wyświetlany jest `Load`. Po zamknięciu wyskakującego okna spóźnione moduły nie zostaną zamontowane.

## Inicjalizacja zarządzania kontami

Pierwsze pięć parametrów funkcji `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` to funkcje dostarczone przez aplikację. W przykładzie `initSettings` to funkcja `init` z [UserConf](https://webc.site/zh/ui/UserConf). Szósty parametr to funkcja montująca stronę ustawień; jeśli zostanie pominięty, przystęp do ustawień jest ukrywany. Siódmy parametr to adres Markdown umowy użytkownika. Jeśli potrzebna jest tylko umowa, jako szósty argument należy przekazać `undefined`.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Ustawienia konta

W menu operacyjnym zarówno bieżącego konta, jak i innych zalogowanych kont można wyświetlić opcję „Ustawienia". Po kliknięciu w tej samej warstwie otwarte zostaną dane wybranego konta, przy jednoczesnym zachowaniu bieżącej tożsamości logowania. W lewym górnym rogu powrót przywraca listę, a znajdujący się na dole przycisk zamknięcia kończy działanie wyskakującego okna. Konta wylogowane nie posiadają przystępu do ustawień.

`settings(dom, uid, refresh, onBack)` montuje ustawienia na podstawie identyfikatora użytkownika i zwraca funkcję odinstalowującą. Własna strona ustawień wywołuje `onBack()`, aby powrócić do listy kont. Po pomyślnym zapisaniu danych należy wywołać `refresh()`, aby zaktualizować listę kont. Korzystając z [UserConf](https://webc.site/zh/ui/UserConf), można kolejno dodać awatar, nazwę użytkownika, wiele adresów e-mail, wiele numerów telefonów, hasło oraz niestandardowe pola. W demonstracji użyto kodu weryfikacyjnego `123456`, a poprzednie hasło wynosiło `demo`. Zmiany są zachowywane tylko na bieżącej stronie.

## Co jest zwracane po pomyślnym zalogowaniu

Po pomyślnym zalogowaniu za pomocą e-maila i hasła, numeru telefonu i hasła, kodu SMS lub usługi zewnętrznej zwracane jest `[uid, name]`. Rejestracja z jednoczesnym logowaniem oraz przełączanie konta również zwracają te dwie wartości. `uid` to dodatni całkowity identyfikator użytkownika przydzielony przez serwer, a `name` to ciąg znaków stanowiący pseudonim. Interfejs wyświetla pseudonim, natomiast operacje na koncie zawsze używają `uid`.

- `loginEmail(email, password)` po pomyślnym wykonaniu zwraca `[1, 'Mira']`.
- `loginPhone(phone, password)` oraz `loginSms(phone, code)` logujące do tego samego konta zwracają `[4, 'Noah']`.
- `authorize(type_id, uid)` po pomyślnym uwierzytelnieniu przez WeChat zwraca na przykład `[1042, '林夏']`.

Powyższe dane mają charakter demonstracyjny. Wszystkie wywołania zwrotne backendu mogą bezpośrednio zwracać wynik lub zwracać obiekt Promise rozwiązuwalny do tego wyniku. Po pomyślnym zalogowaniu serwer powinien już utworzyć sesję, a kolejne wywołanie `accountLi()` będzie w stanie odczytać te same `uid` i `name`, przy czym status tego wiersza będzie wynosił `CURRENT`.

## Co zwraca lista kont

`accountLi()` zwraca tablicę wierszy kont, z których każdy ma format `[uid, name, state, method, account?, avatar?]`. Gdy nie ma żadnych rekordów, zwracana jest `[]`. W przypadku błędu zapytania wywoływany jest błąd, a interfejs oferuje ponowienie próby.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` i `name` są zgodne z wartościami zwracanymi po zalogowaniu. Każdy użytkownik ma jeden wiersz. Gdy ten sam numer telefonu zmienia metodę logowania z hasła na SMS, aktualizowany jest parametr `method` w oryginalnym wierszu.
- `state` określa status konta. `CURRENT` (2) oznacza bieżące konto, `SIGNIN` (1) inne zalogowane konto, a `EXITED` (0) wylogowane konto. Co najwyżej jeden wiersz może być bieżącym kontem.
- `method` to numeryczny identyfikator metody logowania. E-mail to `EMAIL` (1), hasło do numeru telefonu to `PHONE` (5), a SMS to `SMS` (4). W przypadku logowania przez usługi zewnętrzne należy bezpośrednio podać identyfikator platformy z `setProvider`.
- `account` to ciąg znaków z adresem e-mail lub numerem telefonu, wyświetlany na liście i uzupełniany przy ponownym logowaniu. W numerach telefonów zachowywany jest numer kierunkowy oraz wiodące zero. Gdy konto i pseudonim są takie same, wyświetlana jest tylko jedna wartość.
- `avatar` to opcjonalny adres obrazu [awatara](https://webc.site/zh/ui/Avatar). W przypadku kont zewnętrznych posiadających awatar w piątej kolumnie należy podać pusty ciąg znaków; jeśli awatar nie jest dostępny, można zakończyć wiersz już w czwartej kolumnie. Jeśli adres nie został przekazany lub ładowanie nie powiodło się, nie wyświetla się awatar, pierwsza litera pseudonimu ani grafika zastępcza. Awatar znajduje się na końcu wiersza, a w przypadku wylogowanych kont jest wyświetlany w kolorze szarym.

Na przykład w `[1042, 'Lin Xia', CURRENT, 15]` wartość `1042` identyfikuje użytkownika, a `15` — WeChat. Backend zwraca tylko ID platformy, a lista i przycisk logowania współdzielą nazwę platformy z `setProvider`: w wersji chińskiej wyświetlana jest nazwa „Weixin”, a w wersji angielskiej „WeChat”. Interfejs nie wyświetla ID użytkownika ani ID platformy.

## Przełączanie, wylogowywanie i usuwanie

- `switchAccount(uid)` przełącza na zalogowane konto lub wchodzi na bieżące konto; po pomyślnym wykonaniu zwraca `[uid, name]`.
- `signout(uid)` wylogowuje jedno konto; po pomyślnym wykonaniu zwraca `ACCEPTED`, zachowuje wiersz i zmienia jego status na `EXITED`.
- `signoutAll()` wylogowuje wszystkie konta na danym urządzeniu; po pomyślnym wykonaniu zwraca `ACCEPTED`, zachowując wszystkie rekordy.
- `forget(uid)` usuwa z lokalnej listy rekordy wyświetlania wylogowanych kont na serwerze; po pomyślnym wykonaniu zwraca `ACCEPTED`. Użytkownik nadal może ponownie się zalogować.

Wartość `ACCEPTED` wynosi `1`. W przypadku odrzucenia powyższych operacji zwracany jest `REJECTED` (0), a w przypadku wyjątku żądania wywoływany jest błąd. W trakcie wykonywania operacji w miejscu przycisku wyświetlana jest animacja [Load](https://webc.site/zh/ui/Load). Po pomyślnym zakończeniu lista jest odpytywana ponownie, a w przypadku niepowodzenia można spróbować ponownie.

Zamknięcie wyskakującego okna kończy jedynie oczekiwanie w interfejsie. Złożone operacje logowania, rejestracji, resetowania hasła, przełączania, wylogowywania i usuwania będą kontynuowane. Po pomyślnym zakończeniu zmian w sesji Auth odświeży listę kont, która nadal jest subskrybowana, oraz powiadomi inne karty. Jedynie wywołanie zwrotne `send` wysyłające kod weryfikacyjny akceptuje `AbortSignal`.

## Włączanie metod logowania na żądanie

Każdy kanał jest konfigurowany raz. Nieudane logowanie zwraca `REJECTED` (0), niezarejestrowany rachunek zwraca `NOT_REGISTERED` (-1), w przypadku błędu requestu rzuca wyjątek. Wszystkie stałe są importowane z `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` włącza logowanie hasłem przez e-mail.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` konfiguruje łącznie logowanie SMS i logowanie hasłem telefonicznym.
- Tylko hasło telefoniczne: wywołanie `setSms(undefined, loginPhone)`. Tylko SMS: wywołanie `setSms(loginSms, undefined, sendSms)`. Strona logowania używa [TabLine](https://webc.site/zh/ui/TabLine) do przełączania kanałów. Gdy oba sposoby logowania telefonicznego są włączone, przełączanie odbywa się przez [DropChoice](https://webc.site/zh/ui/DropChoice) obok „Logowanie telefoniczne". Tytuł pozostaje bez zmian, strzałka wskazuje bieżący sposób. Numer telefonu jest zachowany, hasło i kod weryfikacyjny są wyczyszczone.
- Ponowna konfiguracja zastępuje cały kanał. Wywołanie `offEmail()`, `offSms()` lub `offProvider()` odpowiednio odrejestrowuje całą grupę callbacków.

## Kod strefy telefonicznej

Logowanie hasłem telefonicznym, logowanie przez SMS, rejestracja i reset hasła współdzielą [InputPhone](https://webc.site/zh/ui/InputPhone). Można wpisać kod strefy, nazwę regionu lub dwuliterowy kod regionu do filtrowania, a także wkleić pełny numer w polu numeru telefonu. Przy przełączaniu sposobu logowania lub języka interfejsu zachowuje się wypełniony numer i kod strefy.

Auth wywołuje `setName('auth')` i zapisuje ostatnio wpisane numer telefonu, kod strefy i region w lokalnym localStorage pod kluczem `webc:phone:auth`. Synchronizacja między kartami tej samej domeny; hasło i kod weryfikacyjny nie są zapisywane. Przy ponownym logowaniu na wskazane konto priorytetowo wypełnia się dane tego konta. Brak rekordu – domyślny kod strefy wyznaczany na podstawie bieżącego języka interfejsu. Po wyczyszczeniu numeru telefonu kod strefy pozostaje. Inne osoby korzystające z tego samego urządzenia mogą zobaczyć zapisany numer.

Wszystkie callbacki telefoniczne przyjmują ciąg znaków z plusem i kodem strefy. Np. po wybraniu +86 i wpisaniu `13800000000` przy wysyłaniu wywoływane jest `sendSms(SMS, '+8613800000000', signal)`, a przy weryfikacji `loginSms('+8613800000000', '123456')`. Lista kont również używa tego formatu. Po zmianie kodu strefy kod weryfikacyjny jest wyczyszczony; powrót do poprzedniego numeru wznawia pierwotny odliczanie ponownej wysyłki.

## Rejestracja i reset hasła

E-mail i telefon współdzielą poniższy format callbacków. `account` to adres e-mail lub numer telefonu bieżącego kanału, `code` to ciąg kodu weryfikacyjnego zachowujący wiodące zera. Nieudana weryfikacja zwraca `REJECTED`, w przypadku błędu requestu rzuca wyjątek.

- `send(kind, account, signal)` po udanej operacji zwraca liczbę sekund do następnego dozwolonego wysłania. W wersji demo domyślnie zwraca `60`; wdrożenie produkcyjne opiera się na liczbie sekund zwracanej przez serwer. `kind` to logowanie SMS `SMS` (4), rejestracja `SIGNUP` (2) lub reset hasła `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) liczy czas osobno według przeznaczenia, kanału i konta; podczas wysyłania i w trakcie odliczania przycisk wysyłki jest nieaktywny.
- `reset(account, newPassword, code)` po sukcesie zwraca `ACCEPTED`. W tym kanale muszą być skonfigurowane zarówno wysyłka kodu weryfikacyjnego, jak i logowanie hasłem. Po sukcesie wraca do strony logowania hasłem dla tego kanału.
- `signup(account, name, password, code)` rejestruje i loguje; po sukcesie zwraca `[uid, name]`. W tym kanale musi być skonfigurowana wysyłka kodu weryfikacyjnego. Gdy logowanie zwraca `NOT_REGISTERED`, można przejść do procesu rejestracji. Przy włączonej tylko rejestracji można wywołać `setEmail(loginEmail, send, undefined, signup)`.
- Przy kliknięciu rejestracji lub resetu hasła dostępne wejście jest określane przez kanały dostępne w bieżącej operacji. Gdy oba są obsługiwane, najpierw wybiera się numer telefonu lub e-mail; gdy tylko jeden – wypełnia się bezpośrednio; gdy brak dostępnych kanałów – wejście jest ukryte. Po powrocie do strony wyboru e-mail i numer telefonu są zachowane osobno. Pole hasła korzysta z [InputPassword](https://webc.site/zh/ui/InputPassword).
- Przy podaniu `agreementUrl` pod przyciskiem rejestracji wyświetlane jest „Umowa użytkownika". Po kliknięciu dokument otwiera się przez [BoxMd](https://webc.site/zh/ui/BoxMd); `$LANG` w adresie jest zastępowany bieżącym językiem. Po zamknięciu umowy zachowana jest oryginalna forma i odliczanie kodu weryfikacyjnego. Brak adresu ukrywa cały wiersz.

## Logowanie przez platformy zewnętrzne

`setProvider(authorize, provider_li)` wyświetla platformy w kolejności listy. Callback autoryzacji to `authorize(type_id, uid)`.

- Przy kliknięciu przycisku platformy `uid` wynosi `0`. Przy ponownej autoryzacji wylogowanego konta przekazuje się numeryczny ID użytkownika danego wiersza, aby rozróżniać wiele kont na tej samej platformie.
- Udany proces autoryzacji zwraca `[uid, name]`. Np. gdy użytkownik „Lin Xia" zaloguje się przez WeChat, główny wiersz wyświetla „Lin Xia", a drugi wiersz „WeChat".
- Gdy użytkownik anuluje autoryzację, należy bezpośrednio `return` lub zwrócić `null`. Okno dialogowe zachowuje oryginalną stronę, wypełnioną treść i oryginalny komunikat – można ponowić próbę. Dopiero jawne zwrócenie `NOT_REGISTERED` uruchamia proces rejestracji zgodnie z konfiguracją.
- ID typu platformy jest zgodny z `method` w rekordach kont na serwerze; używaj niepowtarzalnych liczb całkowitych dodatnich, unikając zakresu `1`–`5`.

```js
const offProvider = setProvider(authorize, [
  ['Konto firmowe', 'CompanyLogin', 21],
  ['Partner', 'PartnerLogin', 22]
])
```

Każdy wiersz ma postać `[nazwa wyświetlana, nazwa klasy CSS, ID typu]`. Ikony używają obrazów tła SVG. Ta sama klasa jest stosowana jednocześnie do przycisku inline w [DropBar](https://webc.site/zh/ui/DropBar) i do panelu rozwijanego w [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` udostępnia przykładową listę dziewięciu platform i importuje dołączone style. Można wybierać, sortować i modyfikować identyfikatory typów zgodnie z potrzebami biznesowymi. W przypadku pełnej personalizacji wystarczy zaimportować `setProvider` i dostarczyć własne style.

## Sesje i synchronizacja

- `onAuth(renderUser, showError?)` wykonuje zapytanie o konto przy pierwszym zasubskrybowaniu, a następnie przekazuje bieżący identyfikator użytkownika i listę do `renderUser(uid, rows)`. Jeśli nie ma bieżącego konta, identyfikator wynosi `0`. Niepowodzenie zapytania wywołuje wyłącznie `showError(error)`. Żadne z wywołań zwrotnych nie wymaga zwrócenia wartości.
- `setBroadcast('app:auth')` włącza synchronizację kart o tym samym originie. Kanał przesyła wyłącznie powiadomienia o odświeżeniu; każda strona sama zapytuje o konta. Po zmodyfikowaniu sesji w innym miejscu aplikacji wywołaj `await authRefresh()`. Czekanie na ukończenie bieżącego odświeżenia; lista jest dostarczana przez `onAuth`.
- `init`, `onAuth` oraz każdy `setXxx` zwracają niezależną funkcję czyszcząca. Przy opuszczaniu strony wywołaj `offWatch()`, aby anulować subskrypcję. Przy przełączaniu aplikacji wywołaj `offAccounts()`, `offEmail()` itp., aby zwolnić konfiguracje.
- Przy izolowanych instancjach logowania użyj eksportu nazwanego `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` zwraca tablicę wywołań zwrotnych dla danego kanału, `providerLi()` zwraca `[funkcja autoryzacji, lista platform]`, `renderAvatar` renderuje awatar konta, a `phone_name` to nazwa notatki numeru telefonu. Zwraca niezależną instancję `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]`. Domyślny eksport modułu współdzieli instancję aplikacyjną z `setEmail`, `setSms` i `setProvider`.

## Okna dialogowe i osadzenie

`authOpen(dom?)` jest już powiązane z [Box](https://webc.site/zh/ui/Box), domyślnie montowane do węzła głównego strony. Po udanym logowaniu lub przełączeniu zwraca `[uid, name]`; po zamknięciu, anulowaniu lub przed zainicjowaniem zwraca `false`. Po zamknięciu przywracany jest fokus. Aby ręcznie zamknąć okno dialogowe przy wyładowaniu strony, wywołaj `const [result, close] = authDialog(dom)` i użyj `await result`, aby uzyskać ten sam wynik.

Przy osadzaniu użyj domyślnego eksportu `Auth`. Wywołaj `const unmount = Auth(dom, onDone)`, aby zamontować; po sukcesie wykonuje się opcjonalne wywołanie zwrotne `onDone([uid, name])`. Przy opuszczaniu strony wywołaj `unmount()`.

## Automatyczne okno dialogowe, gdy zapytanie wymaga logowania

Uruchom `webc add api` i wykonaj [init(url)](https://webc.site/zh/ui/api) w punkcie wejściowym aplikacji. Domyślna konfiguracja obsługuje `NeedSignin` przez [Auth.hix](https://webc.site/zh/ui/Auth.hix). Jednoczesne zapytania współdzielą jedno okno dialogowe; każde zapytanie zachowuje swój pierwotny błąd. Po zalogowaniu to logika biznesowa decyduje, czy ponowić zapytanie. Nie ma potrzeby konfigurowania RPC, gdy używa się wyłącznie niezależnego okna logowania.

Przy powiązywaniu wygenerowanego RPC logowania z interfejsem konta zachowaj pierwotną wartość zwróconą. Interfejs logowania powinien pozwalać na wywołania przez gości.

```js
setEmail(loginRpc)
```

## Konta demo i hasła

Demo nie łączy się z prawdziwymi usługami — nie wprowadzaj prawdziwych haseł. Kliknij «Resetuj demo», aby przywrócić początkowe konta.

- Mira · `mira@example.com` · hasło `demo` · bieżące konto
- Kai · `kai@example.com` · hasło `demo` · zalogowany, kliknij, aby przełączyć
- Alex · `demo@example.com` · hasło `demo` · wylogowany, kliknij, aby zalogować ponownie
- Na stronie logowania e-mailowym wpisz `new@example.com` i dowolne hasło demo, wyślij i wybierz «Zarejestruj przez e-mail» — e-mail jest już wypełniony, pseudonim i hasło do samodzielnego wyboru. Przy logowaniu przez telefon wybierz +86 i wpisz `13800000000`, hasło `demo`; możesz też przełączyć się na logowanie SMS-em. Kod weryfikacyjny demo dla rejestracji, resetu hasła i logowania SMS-em to `123456`. Podczas wysyłki wyświetlana jest wyłącznie animacja Load; przycisk wysyłania jest nieaktywny podczas wysyłki oraz w 60-sekundowym odliczaniu ponownej wysyłki. Po udanej wysyłce przycisk wyświetla «Kod wysłany» i pozostałe sekundy, pole wejściowe może nadal być wypełniane.
- Logowanie kontami trzeciostronnymi oferuje Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab i Facebook. Kliknij strzałkę rozwijaną, aby doświadczyć więcej metod logowania. Użytkownik demo WeChat to «Lin Xia». Zmiana języka zmienia wyłącznie wyświetlane nazwy platform. Wszystkie autoryzacje są symulowane lokalnie.

## Synchronizacja wielu kart

Otwórz dwie strony demo w tej samej przeglądarce, w każdej z listą kont. Na pierwszej stronie przełącz się na Kaja; bieżące konto na drugiej stronie zostanie zsynchronizowane na szczyt. Spróbuj również wylogować lub usunąć konto. Wypełniane formularze logowania i rejestracji zachowają wprowadzone dane.

Demo używa lokalnego magazynu o tym samym originie do symulowania zaplecza; lista kont współdzieli wyłącznie numeryczne identyfikatory, status logowania i metodę logowania. Numer telefonu korzysta osobno z `webc:phone:auth-demo`; kliknięcie «Resetuj demo» wyczyści go. Pseudonim i hasło są przechowywane wyłącznie w pamięci bieżącej strony; inne strony wyświetlają samodzielnie utworzone konta jako «Użytkownik demo». Przy podłączaniu produkcyjnym skonfiguruj kanały rozgłoszenia przez `setBroadcast`.

## Logowanie i zarządzanie kontami

- Bieżące konto jest zawsze na pierwszym miejscu. Kliknij wiersz konta lub strzałkę w prawo, aby przejść do danego konta. Kliknij wylogowane konto, aby zalogować się ponownie.
- Na komputerze przy najechaniu kursora lub focusie klawiatury na wiersz konta awatar jest zastępowany przyciskami akcji. Na urządzeniach dotykowych przyciski akcji są zawsze widoczne. Kliknij trójkąt rozwijany po prawej stronie konta i wybierz «Wyloguj», aby wylogować dane konto. Kliknij ikonę kosza, aby usunąć zapis wyświetlania wylogowanego konta.
- Przycisk «Wyloguj wszystkie» w prawym dolnym rogu pod listą wylogowuje wszystkie konta lokalne, zachowując zapisy. Po wylogowaniu wszystkich widoczny jest wyłącznie «Dodaj konto».
- Przy większej liczbie kont lista zajmuje maksymalnie 40% wysokości okna; przewijanie możliwe kółkiem, dotykiem lub paskiem przewijania.
- Kliknij «Dodaj konto» po lewej, aby przejść do formularza logowania; kliknij strzałkę powrotu w lewym górnym rogu, aby wrócić do listy kont. Gdy rejestracja lub reset ma dwie opcje, strzałka powrotu w formularzu najpierw wraca do strony wyboru, a potem do poprzedniej metody logowania. Po przełączeniu z logowania SMS-em na rejestrację powrót zachowuje numer telefonu, a kod weryfikacyjny jest czyszczony.
- Przyciski logowania trzeciostronnego są ułożone w jednym wierszu zgodnie z dostępną szerokością. Przy braku miejsca kliknij «Więcej metod logowania», aby rozwinąć panel ikon; używaj strzałek do wyboru platformy i wciśnij Enter, aby zalogować.
- Można przełączać między logowaniem przez e-mail a logowaniem przez numer telefonu. Przy przełączaniu adres e-mail i numer telefonu są zachowywane, a hasło oraz kod weryfikacyjny są wyczyszczane. Po pomyślnym zresetowaniu hasła następuje powrót do logowania hasłem na odpowiednim kanale.
