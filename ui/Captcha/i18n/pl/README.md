# CAPTCHA typu „zaznacz kształt w wirującej mgławicy"

Postępuj zgodnie z instrukcjami na górze i po kolei kliknij trzy kształty w wirującej mgławicy. Kliknięcie oznaczonej liczby cofnie bieżące i wszystkie kolejne kliknięcia; kliknięcie przycisku odświeżania zmieni zadanie.

Uruchom `webc add Captcha`, aby zainstalować komponent, który za pomocą callbacków dostarcza zadania i wyniki weryfikacji. W przypadku backendu [hix](https://crates.io/crates/hix) uruchom bezpośrednio `webc add Captcha.hix`. Zobacz [Integracja CAPTCHA](https://webc.site/zh/ui/Captcha.hix).

## Integracja domyślna

Pojedyncze żądania w całej witrynie zainicjowane za pomocą [api](https://webc.site/zh/ui/api) powodują, że `Captcha.hix/default.js` automatycznie pobiera zadanie, otwiera [Box](https://webc.site/zh/ui/Box) i ponawia oryginalne żądanie z poprawną odpowiedzią. Strona nie musi już tworzyć wyskakujących okienek ani rejestrować funkcji przesyłania.

## Integracja niezależna

Pobieranie zadania i jego przesyłanie są obowiązkowe; każda weryfikacja jest inicjowana niezależnie.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Wartości zwracane przez pobieranie i weryfikację

Oba callbacki mogą zwracać tablicę bezpośrednio lub asynchronicznie zwracać tę samą tablicę. Stałe należy importować z `./ui/Captcha/_.js`.

- `load(signal)` zwraca zadanie w postaci `[seed, round_li, width, height]`. `seed` to identyfikator zadania, który jest zwracany bez zmian podczas przesyłania; szerokość i wysokość podawane są w oryginalnych pikselach obrazu.
- Każda runda w `round_li` ma postać `[kind, hint_li, image]`. Kliknięty element ma `kind` o wartości `KIND_ICON` (numer 1). `hint_li` zawiera w kolejności kliknięć obiekty SVG Blob, a liczba kliknięć wynosi `hint_li.length`. `image` to animowany obraz w formacie WebP Blob.
- `submit(seed, click_li, signal)` przyjmuje skoordynowane w rundach współrzędne z oryginalnego obrazu `[[x, y], ...]`. Poprawną odpowiedź należy zwrócić jako `[PASS]`. W przypadku błędu zwróć `[RETRY]`, a komponent ponownie wywoła `load`. Zwrócenie `[RETRY, next]` spowoduje bezpośrednie wyświetlenie następnego zadania. `next` musi mieć ten sam format co wynik `load`.
- W razie błędu żądania generowany jest wyjątek; nadal zamontowany komponent odczeka 3 sekundy, a następnie pobierze nowe zadanie. Oba callbacki otrzymują `AbortSignal`, który przerywa bieżące żądanie podczas odmontowywania.

## Montowanie i wyskakujące okienka

- `mount(dom, onDone?, challenge?)` zwraca funkcję odmontowującą. Po pomyślnym zakończeniu wywoływane jest `onDone()`.
- `open(signal?, challenge?, dom?)` otwiera powiązane wyskakujące okienko. Po pomyślnym otwarciu zwraca `true`, a po zamknięciu lub przerwaniu — `false`. Można przekazać już istniejące zadanie oraz określony kontener okienka.
- W przypadku osadzenia użyj `const unmount = mount(dom, onDone)`, a przed opuszczeniem strony wywołaj `unmount()`.
- Jeśli potrzebne jest tylko osadzenie, można również użyć domyślnego eksportu `Captcha(dom, load, submit, onDone?, challenge?)`, przekazując funkcje pobierania i przesyłania w odpowiedniej kolejności.
- Przekazanie zdekodowanego `challenge` pozwala pominąć pierwsze pobieranie zadania.

## Lokalna demonstracja

Demonstracja ładuje statyczne pliki z katalogu `/captcha/` witryny i uruchamia w Web Workerze ten sam kod Rust, co po stronie serwera. Układ, rysowanie cząstek, kodowanie animacji WebP oraz weryfikacja kliknięć odbywają się w przeglądarce, bez potrzeby integracji z interfejsami biznesowymi.

Wersja osadzona i wyskakujące okienko przechowują osobno bieżące zadanie. Odświeżenie zastępuje poprzednie zadanie, a błąd lub wygaśnięcie powoduje wygenerowanie nowego. Zamknięcie okienka lub odmontowanie komponentu kończy działanie odpowiedniego Workera.

Aby zaktualizować demonstrację, uruchom w katalogu `captcha_verify` polecenia `./wasm.sh` i `bun tests/wasm.js`, a następnie skopiuj pliki `captcha_verify.js` i `captcha_verify_bg.wasm` z katalogu `npm/` do `public/captcha/` na swojej witrynie.

W oficjalnej integracji to serwer generuje zadania i odpowiedzi weryfikacyjne, a przeglądarka odtwarza bezpośrednio otrzymane animacje. Komponent jedynie przelicza współrzędne z oryginalnego obrazu na podstawie obszaru zadania; skalowanie lub zmiana wierszy nie uwzględnia paska podpowiedzi przy określaniu pozycji kliknięcia.
