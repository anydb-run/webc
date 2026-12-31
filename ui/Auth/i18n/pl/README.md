# Wtyczkowe logowanie i powłoka kont

`Auth` odpowiada za logowanie, rejestrację, wyskakujące okienka do resetowania hasła oraz wewnętrzną orkiestrację procesów. Sam w sobie nie zawiera żadnych konkretnych kanałów, platform zewnętrznych ani implementacji listy kont. Zarządzanie stanem, komunikacja rozgłoszeniowa i stałe protokołu znajdują się w czystym module skryptowym [user](../user/), a konkretne funkcjonalności są rejestrowane na żądanie za pomocą `use(...)`:

- [AuthAccount](../AuthAccount/): lista wielu kont, przełączanie, wylogowywanie i usuwanie
- [AuthMail](../AuthMail/): logowanie hasłem e-mail, rejestracja i resetowanie hasła
- [AuthSms](../AuthSms/): logowanie hasłem telefonicznym, logowanie kodem SMS, rejestracja i resetowanie hasła
- [AuthOauth](../AuthOauth/): logowanie przez autoryzację konta zewnętrznego

## Ładowanie i przełączanie

- Po otwarciu równolegle odczytywane są dane konta i ładowany jest interfejs. Jeśli dostępna jest migawka istniejącego konta, przechodzi się bezpośrednio do odpowiedniego kroku.
- Pasek kart, podmenu i pola wprowadzania bieżącego kroku są ładowane równolegle, korzystając z tego samego [Load](../Load/). Podczas przełączania metody logowania załadowany pasek kart pozostaje dostępny do obsługi; po opuszczeniu kroku spóźnione wyniki są ignorowane.
- Po włączeniu logowania przez usługi zewnętrzne przycisk autoryzacji i formularz logowania są ładowane równolegle. Formularz jest gotowy do wprowadzania danych natychmiast po załadowaniu; w przypadku niepowodzenia ładowania przycisku autoryzacji można go spróbować ponownie. Wskazówkę o ładowaniu wyświetla logowanie przez usługi zewnętrzne tylko wtedy, gdy jest ono jedyną dostępną metodą.
- Kod kraju telefonu, kod weryfikacyjny i treść regulaminu są ładowane w miarę potrzeb. Przy ponownym przełączaniu na już załadowaną metodę logowania dane są bezpośrednio pobierane z pamięci podręcznej.

## Podstawowe użycie

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Jeśli włączony jest tylko jeden sposób logowania (np. zarejestrowano wyłącznie `AuthMail`), na górze nie wyświetla się pasek przełączania `TabLine`.
- Jeśli podczas rejestracji lub resetowania hasła dostępny jest tylko jeden kanał, po kliknięciu następuje bezpośrednie przejście do odpowiedniego formularza, z pominięciem strony wyboru kanału. Przy dwóch lub więcej kanałach wyświetlana jest dynamiczna strona wyboru; jeśli nie ma dostępnych kanałów, przycisk wejścia jest ukrywany.
- Jeśli `AuthAccount` nie został zarejestrowany, po otwarciu następuje bezpośrednie przejście do formularza logowania, bez wyświetlania przycisku powrotu do listy kont.
- W przypadku niezależnych, odizolowanych instancji należy użyć `authBind()`, które zwraca `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Prezentacja i przełączanie funkcjonalności

Strona demonstracyjna oferuje pięć przełączników: „Zarządzanie kontami", „E-mail", „Hasło telefoniczne", „SMS" oraz „Logowanie przez konta zewnętrzne". Pozwalają one w czasie rzeczywistym wywoływać `use(...)` w celu przełączania zarejestrowanych wtyczek, co służy weryfikacji zmian w pasku nawigacyjnym, stronie wyboru kanału rejestracji/resetowania hasła oraz liście kont.
