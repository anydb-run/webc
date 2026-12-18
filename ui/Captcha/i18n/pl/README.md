# Wielokrotny binarny captcha z zaznaczaniem

Komponent weryfikacji captcha typu „click-to-solve" oparty na protokole kodowania binarnego `@i18n.site/icode`, z wbudowanym pobieraniem wyzwań przez `POST /captcha`, odświeżaniem w miejscu w razie niepowodzenia, przełączaniem języka w czasie rzeczywistym oraz kolejką FIFO kolejnych wyskakujących okienek. Kompatybilny z middleware'iem serwera weryfikacji captcha dla frameworka `hix` oraz z aktywną weryfikacją `reqCap`.

- Montowanie: `Captcha(dom, onSubmit, opt_li?)` zwraca funkcję odinstalowującą. Poprzez żądanie `POST` do `CAP_PATH` (domyślnie `/captcha`) pobierana jest klatka `Challenge`; po zakończeniu klikania zakodowane dane `(Seed, Vec<(u16, u16)>)` są przekazywane do `onSubmit(frame, signal)`: zwrócenie `Uint8Array` powoduje odświeżenie wyzwania w miejscu, zwrócenie `false` ponowne pobranie wyzwania, a zwrócenie `true` lub `undefined` przejście do stanu zakończenia i wywołanie `CAP_DONE`.
- Wyskakujące okienko: `captchaOpen(onSubmit, opt_li?)` uruchamia weryfikację captcha w szklanym okienku i przekazuje `onSubmit`; po zakończeniu zwraca `true`, a po zamknięciu okienka lub przerwaniu przez zewnętrzny `CAP_SIGNAL` zwraca `undefined`.
- Integracja: `captchaSolver(opt_li?)` zwraca `[handler, abort]` – procesor FIFO obsługujący kolejne wyskakujące okienka; `captchaSolve` jest domyślną instancją i może być bezpośrednio przekazane jako `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Przy jednoczesnym wywołaniu wielu żądań weryfikacji captcha okienka są wyświetlane kolejno w porządku FIFO; jeśli wywołanie oczekujące w kolejce zostanie przerwane przez `AbortSignal`, natychmiast kończy działanie bez przerywania bieżącego okienka. Przerwanie aktywnego wywołania lub zamknięcie okienka powoduje przejście do następnego elementu w kolejce.
- Kodowanie i dekodowanie: `js/codec.js` ponownie wykorzystuje eksportowane z `@i18n.site/icode` funkcje `challengeDecode` i `clickEncode`; współrzędne są przekazywane bezpośrednio jako tablica liczb.

## Stałe opcji (`[[klucz, wartość], ...]`)

- `CAP_PATH`: ścieżka lub adres żądania `POST` w celu pobrania klatki wyzwania, domyślnie `/captcha`.
- `CAP_CHALLENGE`: opcjonalny, wstępnie załadowany `Uint8Array` z binarną klatką wyzwania; w przypadku błędu parsowania następuje automatyczne przełączenie na `CAP_PATH`.
- `CAP_DOM`: opcjonalny węzeł kontenera do montowania okienka.
- `CAP_SIGNAL`: opcjonalny `AbortSignal`; po aktywacji zamyka okienko i anuluje oczekujące żądania.
- `CAP_DONE`: opcjonalna funkcja wywoływana po zakończeniu wyświetlania stanu pomyślnego zakończenia.
- `SOLVER_FN` / `SOLVER_ABORT`: stałe indeksujące elementy krotki zwracanej przez `captchaSolver()`.
