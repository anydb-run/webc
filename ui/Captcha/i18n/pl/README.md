# CAPTCHA: Neblinowy lot

Spójrz na pomarańczową dynamiczną legendę na białej karcie. Przeciągnij znajdujący się niżej myśliwiec, aby wycelować w latający spodek z takim samym wzorem, i przytrzymaj, aby otworzyć ogień. Ciągłe trafiać w ten sam spodek przez 300 milisekund odejmuje jeden segment pasku zdrowia. Po puszczeniu, odwróceniu wzroku lub zmianie celu, nieukończona część pasku odbija się. Przy drugim odjęciu spodek losowo wybierze jeden z pozostałych czterech i zamieni z nim pozycję. Śledź podświetloną krawędź, aby ponownie wycelować w oryginalny wzór; po odjęciu czterech segmentów spodek zostanie zniszczony. Każda runda trwa 25 sekund. Pasek odliczania zmienia kolor z zielonego na żółty, a w ostatnich 5 sekundach na czerwony z delikatnym pulsowaniem. Po zniszczeniu złego celu, nieudanym zweryfikowaniu lub przekroczeniu czasu, biała karta wyświetla „Weryfikacja nieudana". Kliknij „Kliknij tutaj, aby zagrać jeszcze raz", aby pobrać nowe zadanie.

- Na ekranie dotykowym użyj dwóch palców, aby jednocześnie wycelować i otworzyć ogień. Na komputerze przeciągnij myśliwiec myszką i przytrzymaj F lub przycisk ognia, aby strzelać.
- Pobieranie zadania, dekodowanie legendy lub oczekiwanie na wysyłkę trwające ponad 8 sekund przerwie bieżącą operację; kliknięcie „Ponów" pobierze nowe zadanie. Zrealizowane operacje nie są ponawiane automatycznie.
- Utrata fokusa przerywa próbkowanie i renderowanie. Gdy okno czeka na aktywację, wyświetlony jest przycisk startu; po ponownym uzyskaniu fokusa gra wznawia się automatycznie. Odliczanie biegnie dalej – jeśli czas się już skończył, powrót na stronę nadal zaprowadzi do ekranu ponowienia.
- Pomarańczowa strzałka wskazuje dwuwymiarową legendę w SVG. Trójwymiarowy wzór cząstek wewnątrz spodka rozpoczyna obrót o pełne 360° wokół osi pionowej z losowego kąta, prezentowany w pętli. Gra jest renderowana za pomocą [Captcha3d](../Captcha3d); zmiana języka zachowuje bieżące zadanie, pozycję celowania i postęp.

## Integracja

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` zwraca `[id, hint, field]`. Identyfikator zadania ma 16 bajtów, legenda jest obiektem SVG Blob, a dane gry to Uint8Array.
- `submit(id, commands, trace, signal)` zwraca `[PASS]` lub `[RETRY]`. Odpowiedź przy niepowodzeniu nie zawiera nowego zadania. Wyjątki sieciowe są rzucane bezpośrednio.
- `commands` – jeden bajt co 50 ms. Ślad ma postać `[typ_wkładu, czas_ms, próbki]`; każda próbka zawiera milisekundy od zgłoszenia, współrzędne X i Y względem płótna oraz znacznik przerwania. Wskaźniki na całej stronie są rejestrowane wyłącznie w okresie trwania bieżącego zadania, z maksymalną liczbą 63 próbek. W razie braku zdarzeń ruchu kolumna próbek jest pusta.
- Wywołanie `unmount()` czyści nasłuchiwanie, animacje, adres legendy oraz niedokończone żądania. Zamknięcie okna dialogowego zwraca `false`; w przypadku pozytywnego zweryfikowania zwraca `true`.

Lokalny pokaz wywołuje Wasm w Workerze – przydatny do wypróbowania interakcji. Do weryfikacji po stronie serwera należy użyć [Captcha.api](../Captcha.api).
