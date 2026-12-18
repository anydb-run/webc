# Komponent wyszukiwania w globalnym panelu poleceń

Okrągły przycisk wyszukiwania z efektem matowego szkła w połączeniu z wyskakującym panelem filtrów, obsługuje skróty klawiszowe `/` i `Cmd+K`, automatyczną aktualizację źródła danych wyszukiwania bez odświeżania strony przy zmianie języka, wybór za pomocą strzałek w górę i w dół oraz adaptacyjny układ dostosowany do klawiatury ekranowej na urządzeniach mobilnych.

## Przykład użycia

```js
// Sposób 1: Przekazanie (lang) => loadera listy, który przy zmianie języka automatycznie aktualizuje dane bez odświeżania strony
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Metoda 2: Aktywne przesyłanie najnowszej funkcji ładowania w połączeniu z $i18n (skuteczne natychmiast podczas otwarcia panelu)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametry i eksport

- Domyślny eksport `Search(dom, source, pop_dom, onPick)`: montuje przycisk wyszukiwania oraz globalne skróty klawiszowe, zwraca `[setList, unmount]`, a `setList(nextSource)` również przyjmuje funkcję ładowania
- Eksport nazwany `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: bezpośrednio otwiera panel wyszukiwania i zwraca funkcję zamykającą
- `source(lang)`: funkcja ładowania zwracająca listę `[name, brief, href?]` lub Promise; automatycznie wywoływana ponownie przy zmianie języka
