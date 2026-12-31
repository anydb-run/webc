# Wstępne ładowanie modułu preload

`preload(loader)` zwraca `[load, peek]`. Ładowanie rozpoczyna się dopiero przy pierwszym wywołaniu `load()`; współbieżne wywołania tego samego modułu współdzielą jedno Promise. Po niepowodzeniu kolejne wywołanie uruchamia ładowanie ponownie. `peek()` synchronicznie zwraca załadowany moduł; jeśli ładowanie nie zostało zakończone, zwraca `undefined`.

`onIntent(button, load)` wykonuje wstępne ładowanie, gdy kursor najedzie, zostanie naciśnięty lub element uzyska fokus klawiatury, i zwraca funkcję odsubskrybowania. Zaleca się wstępne ładowanie wyłącznie modułu, a żądanie danych biznesowych dopiero po kliknięciu użytkownika; do wyświetlania stanu oczekiwania i ponownej próby należy użyć `lazyView` lub `lazyDialog`.

## Parametry i eksporty

- `loadCached(loader)` zwraca funkcję ładowania. Pierwsze wywołanie oraz wywołania współbieżne współdzielą ten sam obiekt Promise; po pomyślnym zakończeniu synchronicznie zwracana jest wartość z pamięci podręcznej, a w przypadku niepowodzenia można spróbować ponownie. Metoda ta jest odpowiednia w scenariuszach, w których wymagane jest synchroniczne zamontowanie już załadowanych komponentów.
- `loadOnce(loader)` zwraca wyłącznie funkcję ładowania; nadaje się do przycisków i okienek, które nie wymagają synchronicznego odczytu wyniku. Współbieżne wywołania współdzielą to samo Promise, a po niepowodzeniu można powtórzyć próbę.
- `preload(loader)`: `loader()` zwraca Promise lub wynik importu modułu, który można oczekiwać. `load()` zwraca współdzielone Promise ładowania; po niepowodzeniu pamięć podręczna jest czyszczona, aby umożliwić ponowną próbę, a `peek()` zwraca moduł, którego ładowanie zostało zakończone.
- `onIntent(el, load)`: nasłuchuje zdarzeń `pointerenter`, `pointerdown` i `focus` na elemencie `el` i wywołuje `load()`, zwracając funkcję odsubskrybowania. Przy wyzwoleniu zdarzenia błędy ładowania są ignorowane; podczas właściwego ładowania można ponownie wywołać `load()` i obsłużyć błędy.
