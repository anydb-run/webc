# Wielokrotny binarny captcha z zaznaczaniem

Komponent captcha oparty na protokole binarnych ramek bez zależności, obsługujący przełączanie wielojęzyczne w czasie rzeczywistym, generowanie konfiguracji oraz adresy interfejsów weryfikacyjnych; weryfikacja kliknięć jest w całości realizowana przez backend.

- Montowanie: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` zwraca funkcję odinstalowującą
- Wyskakujące okno: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` weryfikuje w szklanym wyskakującym oknie i zwraca binarny token dostępu `Uint8Array` z backendu
- Moduł dekodowania protokołu znajduje się w katalogu `js/`, zwraca tablicę pozycji bez alokacji obiektów dynamicznych

## Parametry

- `dom`: węzeł kontenera do montowania
- `create_url`: adres interfejsu `GET` do pobierania binarnej ramki wyzwania (wymagany)
- `verify_url`: adres interfejsu `POST` do przesyłania współrzędnych binarnych kliknięć (wymagany)
- `browser_id`: identyfikator powiązania z przeglądarką `string | Uint8Array` (wymagany, domyślnie nie jest generowany)
- `fetch_bin`: narzędzie do żądań binarnych (wymagane), sygnatura: `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: funkcja zwrotna po pomyślnej weryfikacji, przyjmuje zwrócony przez backend token dostępu `Uint8Array`
