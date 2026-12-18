# Gdy RPC wymaga logowania, automatycznie otwórz okno logowania

Uruchom `webc add Auth.hix`, aby zainstalować [Auth](https://webc.site/zh/ui/Auth) oraz adapter RPC. Gdy na całej stronie wywołano już [api init(url)](https://webc.site/zh/ui/api), wystarczy zainicjować zarządzanie kontami i wybrać metodę logowania — nie trzeba ponownie powiązywać wyskakującego okna.

## Pojedyncze podłączenie

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## Wartość zwracana przez interfejs kont

Adapter bezpośrednio korzysta z [interfejsu kont Auth](https://webc.site/zh/ui/Auth). Po podłączeniu wygenerowanego RPC poniżej przedstawiono wyniki poszczególnych funkcji po pomyślnym wykonaniu.

- `accountLi()` zwraca tablicę `[uid, name, state, method, account?, avatar?]`; w przypadku pustej listy zwracany jest `[]`. W przypadku kont zewnętrznych `method` to identyfikator platformy, a nazwa platformy jest tłumaczona przez frontend. Opcjonalne `avatar` to adres awatara.
- `loginEmail(email, password)` oraz `switchAccount(uid)` zwracają `[uid, name]`. Logowanie za pomocą hasła do numeru telefonu, kodu SMS oraz kont zewnętrznych również używa tego formatu.
- `signout(uid)`, `signoutAll()` oraz `forget(uid)` zwracają `ACCEPTED` (1). Odmowa wykonania operacji zwraca `REJECTED` (0), a brak rejestracji konta podczas logowania zwraca `NOT_REGISTERED` (-1). W przypadku błędu żądania wyjątek jest rzucany bezpośrednio.

## Okno logowania a żądanie źródłowe

- `authHix()` wiąże `authDialog` z RPC. W przypadku niestandardowego okna wywołaj `init(dialog)`; oba sposoby zwracają funkcję anulującą powiązanie.
- `dialog()` zwraca `[result, close]`. Po pomyślnym zalogowaniu `await result` zwraca `[uid, name]`, a po zamknięciu — `false`. `close()` jedynie zamyka interfejs; już wysłane żądanie logowania jest kontynuowane.
- Po otrzymaniu `NeedSignin` współdzielone jest jedno okno dla równoległych żądań. Każde żądanie nadal kończy się niepowodzeniem w swoim pierwotnym stanie; po pomyślnym zalogowaniu logika biznesowa decyduje, czy żądanie należy wznowić. Jeśli zarządzanie kontami nie zostało zainicjowane, okno nie jest wyświetlane.
- Przy zmianie witryny wywołaj `offDialog()`, aby zamknąć okno i usunąć powiązania, a następnie wywołaj `offEmail()`, `offAccounts()` oraz `offRpc()`, aby zwolnić pozostałe konfiguracje.
