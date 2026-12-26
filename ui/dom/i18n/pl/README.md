# Minimalistyczna natywna biblioteka prymitywów Web DOM

Zestaw narzędzi do natywnej obsługi DOM, wiązania zdarzeń i idempotentnego czyszczenia w przeglądarce, bez zależności od stron trzecich; zastępuje ręcznie pisany kod szablonowy i jest kompatybilny z testami DOM w trybie bezgłowym.

## Kluczowe punkty integracji

Po utworzeniu węzłów zapisz funkcje odłączające dla każdego zdarzenia za pomocą `$on`. Połącz je w jedną funkcję odinstalowującą za pomocą `$un(un_li, onDone)`; po wykonaniu zwalnia ona zasoby w odwrotnej kolejności, a następnie wywołuje `onDone`. Gdy trzeba podmienić widok lokalny, `$unClear(un_li)` czyści tylko bieżącą listę, dzięki czemu dalsze zbieranie odwołań pozostaje możliwe.

## Przykład użycia

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Potwierdź')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Eksportowane interfejsy

- Tworzenie węzłów: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (automatycznie ustawia `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Operacje odczytu i zapisu na węzłach: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Operacje na drzewie: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Zdarzenia i czyszczenie: `$on(el, evt, fn, opt)` (obsługuje mapowanie `tap -> click` oraz pasywny nasłuch przewijania), `$hub(target, evt, fn)` (na podstawie `WeakMap + Set` współdzieli pojedynczy natywny nasłuch dla zdarzenia celu i automatycznie go odowiązuje, gdy licznik spadnie do zera), `$esc(fn)`, `un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` zwraca wielokrotnie wywoływalną funkcję odinstalowującą. Przy pierwszym odinstalowaniu najpierw w odwrotnej kolejności wykonywane są funkcje czyszczące, a następnie usuwany jest węzeł główny.
- `$trimChildren(el, count)` zachowuje pierwsze `count` elementów podrzędnych i usuwa nadmiarowe elementy na końcu. Po aktualizacji listy można ponownie wykorzystać istniejące węzły.
- `$onEsc(el, close, enabled?)` po naciśnięciu klawisza Esc blokuje propagację zdarzenia i wywołuje `close()`, ignorując jednocześnie wprowadzanie tekstu w trybie IME. Jeśli przekazano funkcję warunkową, obsługa następuje tylko wtedy, gdy `enabled()` zwraca `true`; w przeciwnym razie zdarzenie jest przekazywane dalej, aby nadrzędne komponenty mogły na nie zareagować. Zwraca funkcję odłączającą.
- Domyślnie importuj `resizeBind` z `dom/resize.js`. `resizeBind(resize, ...el_li)` używa jednego `ResizeObserver` do obserwowania wielu węzłów i zwraca funkcję wyłączającą obserwację.
- Zaimportuj `watchLayout` jako import nazwany z `dom/resize.js`. `watchLayout(onChange, ...el_li)` jednocześnie nasłuchuje zmiany rozmiaru elementów oraz zdarzenie ukończenia ładowania `document.fonts`, zwracając idempotentną funkcję czyszczącą.
- Z `dom/detach.js` importuj nazwane `onDetach` i `onLeave`. `onDetach(el, onRemove)` wywołuje callback raz, gdy zamontowany węzeł odłączy się od dokumentu, za pośrednictwem współdzielonego leniwego `MutationObserver`; `onLeave(el, onRemove)` łączy odmontowanie węzła z `pagehide` na stronach innych niż BFCache, zapewniając jednorazowe wywołanie.

## Przewijanie, oczekiwanie i warstwowe zamykanie

- Z `dom/point.js` importuj domyślny eksport `pointOn`. Wywołanie `pointOn(document, fn)` subskrybuje ruch wskaźnika na całej stronie. Przekazanie elementu zamiast `document` ogranicza odbieranie ruchu do tego elementu oraz jego węzłów podrzędnych. Cała strona współdzieli jedno źródło wejściowe. Gdy obsługuje się surowe aktualizacje wskaźnika, nasłuchiwanie rejestruje się tylko raz; w pozostałych środowiskach wspólna warstwa jednolicie konwertuje wejście myszy i dotykowe. Funkcja zwrotna odczytuje te same współrzędne, identyfikator wskaźnika, typ i element docelowy. Funkcja zwracana przez wywołanie anuluje subskrypcję; nasłuchiwanie jest odłączane po opuszczeniu przez ostatniego subskrybenta.
- `$lang(el)` odczytuje etykietę językową własną lub najbliższego przodka. Jeśli etykieta nie jest zadeklarowana lub jest pusta, zwraca `undefined` — nadaje się do przekazania tokenizerowi.
- `$pointX(rect, event, width = 1)` i `$pointY(rect, event, height = 1)` bezpośrednio korzystają ze zmierzonego prostokąta, zwracając samodzielnie współrzędną poziomą lub pionową, bez ponownego odczytywania układu.
- `$point(el, event, width = 1, height = 1)` przelicza pozycję wskaźnika na współrzędne `[x, y]` wewnątrz elementu. Domyślnie zwracane są współrzędne względne; podanie oryginalnych wymiarów obrazu pozwala uzyskać współrzędne w skali obrazu. Zachowane zostają wartości dziesiętne oraz współrzędne wykraczające poza obszar elementu, co ułatwia ciągłe obliczenia podczas przeciągania.
- `$motionReduce()` zwraca obiekt zapytania medialnego odpowiadający systemowej preferencji „zmniejsz efekty dynamiczne". Odczyt `.matches` pozwala sprawdzić bieżące ustawienie, a nasłuchiwanie zdarzenia `change` umożliwia reagowanie na jego zmiany. Jeśli środowisko nie obsługuje `matchMedia`, funkcja zwraca `undefined`.
- `$reveal(view, item, block = 'nearest')` przewija tylko wskazany kontener pionowy, aby bieżąca opcja znalazła się w widocznym obszarze. Podanie `'center'` powoduje wyśrodkowanie opcji. Metoda nadaje się do menu, wyników wyszukiwania i list rozwijanych.
- `$busy(el, active)` ustawia lub usuwa atrybut `aria-busy`. `$loadBox(host, target?)` dodaje w elemencie nadrzędnym animację oczekiwania [Load](https://webc.site/zh/ui/Load) i zwraca węzeł zastępczy. Domyślnie oznaczany jako zajęty jest ten węzeł zastępczy; po przekazaniu `target` zajętość jest oznaczana dla podanego kontenera. Po zakończeniu ładowania węzeł zastępczy jest usuwany, a stan nadrzędnego kontenera jest czyszczony za pomocą `$busy(target, false)`.
- `$loadWait(task, signal)` wyświetla unoszącą się animację `Load` podczas oczekiwania na moduł wyskakujący i zwraca wynik oryginalnego zadania. Przed użyciem należy zaimportować `../Load/_.js`. Animacja jest usuwana po zakończeniu zadania lub otrzymaniu sygnału anulowania. Dynamiczne importowanie i tak zostanie zakończone, dlatego przed zamontowaniem należy sprawdzić `signal.aborted`.
- Domyślnie importuj `layerBind` z `dom/layer.js`. Po otwarciu warstwy wywołaj `layerBind(mask, close)`, a po jej zamknięciu lub odinstalowaniu wykonaj zwróconą funkcję czyszczącą. Komponenty [Box](https://webc.site/zh/ui/Box) i [Side](https://webc.site/zh/ui/Side) współdzielą kolejność zamykania; naciśnięcie klawisza Esc za każdym razem dotyczy tylko ostatnio otwartej warstwy. Pominięcie `close` blokuje daną warstwę, zapobiegając przypadkowemu zamknięciu niższych warstw.
