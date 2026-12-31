# Asynchroniczne montowanie modułów i ładowarka z ponawianiem prób

Natychmiast wyświetl [Load](../Load/) podczas ładowania; w razie niepowodzenia pokaż przycisk ponownej próby. Po odinstalowaniu spóźnione wyniki są ignorowane.

## Kluczowe punkty integracji

Wymagane parametry to host oraz `loader(signal)`. Ładowacz zwraca moduł, a domyślna funkcja modułu przyjmuje hosta i może zwrócić funkcję odinstalowującą. Opcjonalna funkcja `onReady()` jest wywoływana po pomyślnym załadowaniu lub wyświetleniu przycisku ponownej próby. Funkcja `errTextGet()` dostarcza tekst dla przycisku ponownej próby. Po wywołaniu funkcji odinstalowującej spóźnione moduły nie zostaną już zamontowane.

## Przykład użycia

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Ładowanie nie powiodło się, kliknij, aby spróbować ponownie'
)
```

## Parametry i wartość zwracana

- `host`：węzeł kontenera do montowania
- `loader`：funkcja ładowania modułu zwracająca `Promise` w postaci `() => import(...)`, która musi domyślnie eksportować `(dom) => unmount`
- `onReady`：opcjonalna funkcja wywoływana po zakończeniu（po pomyślnym zamontowaniu lub wyrenderowaniu przycisku ponowienia prób）
- `errTextGet`：opcjonalna funkcja pobierania tekstu błędu w postaci `() => string`
- Zwraca funkcję czyszczącą `unmount()`, która anuluje nieukończone ładowanie i odinstalowuje już zamontowane podwidoki

## Jednoczesne ładowanie modułów i danych

`lazyView(host, load, render, failed?, onReady?, target?)` wyświetla stan oczekiwania w dedykowanym kontenerze. Każda próba przekazuje nowy obiekt `AbortSignal` do `load`. Po sukcesie wywoływana jest funkcja `render(result)`, która może zwrócić funkcję czyszczącą. Aby dostosować własny przycisk ponownej próby, należy przekazać `failed(button, host)`. Parametr `target` określa węzeł oznaczający stan zajętości.

Wywołanie `lazyDialog(card, load, render, failed?)` w funkcji zwrotnej renderowania komponentu [Box](../Box/) natychmiast skupia fokus na oknie dialogowym i ustawia atrybut `aria-busy`. Przekaż zwróconą funkcję czyszczącą do okna dialogowego — przy jego zamknięciu żądanie zostanie anulowane.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Montowanie na żądanie do istniejącej zawartości

`lazyCached(host, un_li, [load, peek], render)` w połączeniu z [preload](../preload/). Przy istniejącej pamięci podręcznej renderowanie zachodzi synchronicznie; przy pierwszym załadowaniu w węźle tymczasowym wyświetlany jest postęp. Po nieudanym załadowaniu kliknięcie opcji ponowienia ponownie wywoła funkcję ładowania. Funkcję czyszczącą widoku podrzędnego należy umieścić w tej samej `un_li`, aby została zwolniona przy opuszczaniu strony. Gdy nie jest wymagane synchroniczne odczytanie pamięci podręcznej, można bezpośrednio użyć `lazySlot(host, un_li, load, render)`.

## Ładowanie równoległe

`lazyGroup(host, un_li, load_li, render)` wywołuje równolegle wszystkie funkcje ładowania, korzystając z jednego wspólnego wskaźnika postępu. Gdy wszystkie wyniki będą gotowe, `render` odbiera tablicę wyników w oryginalnej kolejności. Jeśli wszystkie funkcje ładowania zwracają wyniki synchronicznie, renderowanie następuje bezpośrednio. Po niepowodzeniu dowolnego elementu można ponowić próbę dla całej grupy; w połączeniu z [loadCached](../preload/) można ponownie wykorzystać wyniki, które już się powiodły. Po odinstalowaniu spóźnione wyniki są ignorowane.

W `lazyCached` i `lazySlot` ostatni opcjonalny parametr `progress` ma domyślną wartość `true`. W przypadku treści dodatkowych, które nie wpływają na główną operację, można przekazać `false`, aby pominąć wskaźnik postępu; w razie niepowodzenia przycisk ponowienia próby pozostanie widoczny.
