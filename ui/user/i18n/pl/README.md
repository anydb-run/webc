# Stan logowania i rejestracja wtyczek

`user` to bezinterfejsowa, bezstylowa infrastruktura skryptowa, udostępniana przez [Auth](../Auth/) oraz poszczególne wtyczkowe komponenty logowania ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) w celu współdzielenia stanu konta, rozgłaszania danych między kartami oraz stałych protokołu.

## Globalny stan i interfejs sesji

- `USER_ID`: identyfikator zalogowanego użytkownika; w przypadku braku logowania wynosi `0`
- `USER`: tablica z danymi bieżącego użytkownika `[uid, name, state, via, account?, avatar?]`; w przypadku braku logowania wartość `null`
- `USER_LI`: migawka lokalnej listy kont
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: powiązuje interfejsy backendowe kont
- `onAuth(renderUser, showError?)`: subskrybuje zmiany stanu konta; przy pierwszej subskrypcji natychmiastowo uruchamia zapytanie i odtwarza najnowszą migawkę
- `authRefresh()`: odświeża bieżącą migawkę konta i powiadamia karty z tego samego źródła
- `setBroadcast(name)`: włącza lub wyłącza powiadomienia o wygaśnięciu sesji między kartami za pomocą `BroadcastChannel`
- `use(...plugin_li)`: rejestruje lub zastępuje wtyczki według identyfikatora; zwraca funkcję czyszczącą, która odinstalowuje wyłącznie tę konkretną rejestrację
- `pluginLi()` / `onPlugin(fn)`: odczytuje lub subskrybuje bieżącą listę zarejestrowanych wtyczek
- `sessionNew(onState?)`: tworzy całkowicie izolowaną sesję oraz instancję rejestracji wtyczek, przeznaczoną do celów demonstracyjnych i scenariuszy z wieloma instancjami

## Stałe protokołu

Wszystkie stałe kodów stanu, numerów trybów i indeksów tablic importuje się jednolicie z `./ui/user/_.js`; komunikacja opiera się wyłącznie na krotkach tablicowych, bez interfejsów obiektowych:

- Wyniki i stany: `NOT_REGISTERED` (-1), `REJECTED` (0), `ACCEPTED` (1), `EXITED` (0), `SIGNIN` (1), `CURRENT` (2)
- Tryby i numery wtyczek: `EMAIL` (1), `SIGNUP` (2), `RESET` (3), `SMS` (4), `PHONE` (5), `PROVIDER` (6), `MANAGE` (7), `ACCOUNT` (8)
- Typy wtyczek: `PLUG_CHANNEL` (1), `PLUG_OAUTH` (2), `PLUG_ACCOUNT` (3)
- Indeksy wierszy konta: `U_ID`, `U_NAME`, `U_STATE`, `U_VIA`, `U_ACCOUNT`, `U_AVATAR`
