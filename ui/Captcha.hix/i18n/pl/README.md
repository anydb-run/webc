# Dodanie weryfikacji CAPTCHA do żądań hix

Backend w Rust dla [hix](https://crates.io/crates/hix) wykorzystuje [hix_captcha](https://crates.io/crates/hix_captcha) do obsługi żądań weryfikacji CAPTCHA, a [captcha_verify](https://crates.io/crates/captcha_verify) do generowania i sprawdzania zadań. Na froncie należy uruchomić `webc add Captcha.hix`, co zainstaluje zarówno komponent CAPTCHA, jak i zależności sieciowe.

## Demonstracja lokalna

W katalogu `demo` repozytorium Hix uruchom `./build.sh`, a następnie `PORT=18762 ./target/debug/hix_demo`. Interaktywna demonstracja na tej stronie pobiera rzeczywiste zadania za pomocą `POST /captcha` i wyświetla rozmiar obrazka oraz rozmiar pliku WebP. Po zaznaczeniu wszystkich punktów wywoływany jest `todo.verify`, a weryfikacji dokonuje kod w Rust. W przypadku błędnej odpowiedzi użytkownik otrzymuje nowe zadanie, a dane zadań do wykonania pozostają niezmienione.

Jeśli chcesz wypróbować rozwiązanie wyłącznie w przeglądarce, otwórz wersję offline [Captcha](https://webc.site/zh/ui/Captcha).

## Domyślne ustawienia dla całej witryny

Po uruchomieniu `webc add api` wywołaj [init(url)](https://webc.site/zh/ui/api). Plik `ui/Captcha.hix/default.js` jest już powiązany z oknem dialogowym CAPTCHA. Odpowiada on jedynie za konfigurację funkcji pobierania zadań; odpowiedź jest przekazywana z powrotem do oryginalnego RPC przez adapter.

Żądania wymagające weryfikacji są kolejno umieszczane w kolejce. Okno dialogowe i komponent CAPTCHA są ładowane dopiero, gdy nadejdzie kolej na bieżące żądanie; w tym czasie wyświetlany jest tekst `Load`. Po anulowaniu żądania lub wylogowaniu się z witryny nie są montowane przestarzałe weryfikacje CAPTCHA.

## Włączanie CAPTCHA pojedynczo

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Własne pobieranie zadań

Edytuj plik `ui/Captcha.hix/default.js`. `init(fetchChallenge)` rejestruje funkcję pobierania zadań i zwraca funkcję anulującą. Domyślny `load(signal)` przyjmuje `AbortSignal` i zwraca `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Zaznaczanie w animowanym strumieniu

Domyślnie każde zadanie składa się z jednej rundy. Komponent przekazuje bezpośrednio do przeglądarki animację WebP zwróconą przez serwer, która sekwencyjnie wyświetla trzy ikony podpowiedzi. Po zaznaczeniu wszystkich punktów adapter koduje identyfikator zadania oraz współrzędne na oryginalnym obrazie jako odpowiedź i ponawia bieżące wywołanie. Zmiana zadania zwalnia tymczasowe adresy poprzedniej animacji i obrazków z podpowiedziami.

## Wyniki pobierania i przesyłania zadań

- Ciałem odpowiedzi z `POST /captcha` jest binarny format zadania hix. Adapter dekoduje go do `[seed, round_li, width, height]` i przekazuje do [Captcha](https://webc.site/zh/ui/Captcha). W przypadku niepowodzenia żądania zgłaszany jest błąd.
- `send(answer)` ponawia oryginalne RPC przy użyciu zakodowanej odpowiedzi. Jeśli ponownie napotkano weryfikację CAPTCHA, zwracane są bajty zadania; pusta tablica bajtów oznacza, że należy pobrać nowe zadanie. Wartość `true` oznacza zakończenie procesu weryfikacji; wynik lub błąd oryginalnego RPC nadal otrzymuje pierwotny wywołujący.
- W przypadku zwykłych żądań lub żądań strumieniowych okno dialogowe pojawia się automatycznie po otrzymaniu pierwszego obrazka ze stanem `STATE_CAPTCHA`. Jeśli zadanie już istnieje, jest od razu wyświetlane; żądanie `POST https://api.example.com/v1/captcha` jest wysyłane tylko wtedy, gdy zadanie jest nieobecne lub po kliknięciu odświeżenia.
- Klient może samodzielnie ponowić oryginalne wywołanie, zapisując odpowiedź w polu `extra_li` ciała żądania jako typ `EXTRA_CAPTCHA_ANSWER`. Odpowiedź jest przekazywana bezpośrednio w formie binarnej, a pozostałe rozszerzenia pozostają niezmienione. W przypadku błędnej odpowiedzi w tym samym oknie dialogowym wyświetlane jest nowe zadanie. Gdy weryfikacja musi zostać przeprowadzona przed wysłaniem żądania biznesowego, należy wywołać `reqCap` lub `streamCap`.
- Wiele żądań kolejno wywołuje okna dialogowe, a każde z nich przesyła własną odpowiedź. Po zamknięciu okna dialogowego odpowiadające mu żądanie kończy się błędem `AbortError`. Przed przełączeniem witryny wywołaj `unset()`, aby zamknąć okna dialogowe, anulować kolejkę i wylogować konfigurację.
