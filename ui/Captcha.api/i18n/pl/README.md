---
publish: false
---

# Interfejs binarny lotniczego kodu weryfikacyjnego

W katalogu głównym WebC uruchom `bun run captcha`, aby uruchomić lokalną usługę Bun. Demonstracja i serwer korzystają z wspólnego modułu Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Pobranie zadania wysyła POST do `/captcha`. Odpowiedź zawiera kolejno 16-bajtowy identyfikator zadania, 2-bajtową długość SVG, SVG i 4333 bajty danych gry. Dane gry składają się z 8-bajtowego ziarna ruchu, 5-bajtowego początkowego kierunku i 4320 bajtów splatanych danych cząstek. Każde UFO ma 288 cząstek, a każdą cząstkę opisują trzy bajty: pozycja w 3D i jasność. Serwer na podstawie ziarna zapisanego w bilecie odtwarza patrolowanie, ciągłe trafienia i skoki; klient nie musi przesyłać pozycji ani zdarzeń teleportacji.
- Weryfikacja wysyła do `/captcha/verify` identyfikator zadania, 2-bajtową liczbę operacji, 4-bajtowy deskryptor trajektorii, operacje klatkowe i trajektorię. Stałe 20 kroków na sekundę, maks. 500 kroków i 63 punkty trajektorii. Nagłówek 22 bajtów plus operacje i trajektoria, cały pakiet maks. 837 bajtów. Klient wysyła niekompresowane binarne ciało żądania, wymagane `Content-Length`. Najwyższy bit każdej operacji oznacza strzał, pozostałe 7 bitów wskazują pozycję suwadła.
- Wielobajtowe liczby całkowite są w formacie little-endian, typ to `application/octet-stream`. Gdy wspierane jest gzip, odpowiedź jest kompresowana. Po pozytywnej weryfikacji zwracane jest 204, po negatywnej 422. Obie odpowiedzi nie mają treści. Klient pobiera nowe zadanie dopiero po kliknięciu ponowienia. Każdy bilet jest weryfikowany tylko raz.
- Serwis Bun ustawia `maxRequestBodySize` na 837. Trasa weryfikacji odrzuca żądania bez długości (411), żądania przekraczające limit (413) i żądania z kodowaniem treści (415). Wasm przed odtworzeniem sprawdza liczbę kroków, czas i całkowitą długość.
- Serwer odczytuje `{ id, commands, trace, passed }` za pomocą opcjonalnego wywołania zwrotnego `onTrace`. W demonstracji bilety są przechowywane w pamięci procesu i nie są podłączone do sesji biznesowej.
