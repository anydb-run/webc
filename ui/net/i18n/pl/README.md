# Konfiguracja żądań witryny

Uruchom `webc add net`, aby zainstalować komponent; użyj `init(url)`, aby skonfigurować adres żądań strony.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` przyjmuje pełny ciąg adresu URL w formacie HTTP lub HTTPS. Ścieżka żądania zaczyna się od pojedynczego `/`, np. `apiUrl('/user')`. Wywołanie bez skonfigurowanego adresu kończy się błędem.
- `setFetch(fn)` wstrzykuje funkcję transportową `(url, init) => Promise<Response>`. `langFetch` dołącza nagłówki językowe przed wysłaniem żądania.
- Wywołanie zwrotne `setOnError(fn)` przyjmuje adres żądania oraz kod statusu lub obiekt błędu. Aktywne przerwanie nie wywołuje wywołania zwrotnego błędu.
- Przy opuszczaniu strony wywołaj `offError()`, aby odpiąć wywołanie zwrotne, oraz `unset()`, aby rozwiązać powiązanie adresu.

## Wartości zwracane przez interfejsy HTTP

`apiUrl(path)` zwraca połączony, pełny adres URL jako ciąg znaków. Wszystkie poniższe funkcje żądań przyjmują `(path, init?)` i domyślnie dołączają dane uwierzytelniające oraz nagłówek bieżącego języka. Wynik odczytuje się za pomocą `await`.

- `fReq` zwraca surowy obiekt `Response`, z którego można odczytać nagłówki lub strumień odpowiedzi.
- `fTxt` zwraca tekstowy ciąg znaków; w przypadku pustej treści zwraca pusty ciąg.
- `fJson` zwraca sparsowaną wartość JSON; w przypadku pustej treści zwraca `undefined`, a przy nieprawidłowym formacie rzuca wyjątek parsowania.
- `fBin` zwraca `Uint8Array`, co jest odpowiednie do odczytywania danych binarnych, takich jak kody weryfikacyjne.
- `fRaw` zwraca `[status, bytes]`, czyli odpowiednio numeryczny kod statusu oraz `Uint8Array`. Pomija standardową weryfikację statusu HTTP oraz obsługę błędów; w przypadku błędu sieciowego od razu rzuca wyjątek.

Pierwsze cztery funkcje współdzielą ten sam mechanizm obsługi błędów oparty na `fReq`. W przypadku niepowodzenia żądania sieciowego rzucany jest oryginalny błąd. Odpowiedź jest zwracana, gdy status HTTP wynosi 2xx, 0, 301 lub 304; w pozostałych przypadkach wywoływana jest funkcja zwrotna błędu, a następnie rzucany jest oryginalny obiekt `Response`.
