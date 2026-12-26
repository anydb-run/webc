# Komponent do przełączania kart (obsługuje płynne wklęsłe rogi i trwałość)

Wieloplatformowy komponent paska kart, obsługujący czyste przełączanie nawigacji, niestandardowe renderowanie kart oraz płynny widok kart o wklęsłych rogach z panelami treści.

Gdy potrzebny jest pasek z etykietami składający się z krótkich podkreślników, należy użyć [TabLine](https://webc.site/zh/ui/TabLine). Oba komponenty współdzielą stan zaznaczenia oraz obsługę klawiatury. Klawisze strzałek w lewo i w prawo przełączają kolejno elementy, a klawisze `Home` i `End` przenoszą do pierwszego lub ostatniego elementu.

## Kluczowe punkty integracji

Każdy element musi posiadać co najmniej wartość i etykietę. W przypadku potrzeby dostosowania zawartości należy przekazać funkcje `renderPanel(panel)` oraz `labelRender(button)`. Wywołanie `setVal(value)` domyślnie uruchamia `onChange(value)` przy zmianie wartości; do synchronizacji tylko interfejsu należy użyć `setVal(value, false)`. Podczas odinstalowywania należy wywołać `unmount()`.

## Przykład użycia

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Parametry i wartości zwracane

- `dom`: węzeł nadrzędny do zamontowania
- `item_li`: tablica konfiguracji kart `[[val, label, renderPanel?, labelRender?], ...]`, `label` jest stałym ciągiem znaków, `labelRender(btn)` służy do osadzania niestandardowej zawartości w przycisku.
- `active_val`: wartość domyślnie zaznaczonego elementu
- onChange(val): funkcja wywoływana po zmianie zaznaczonego elementu
- `store_key`: opcjonalna nazwa klucza do trwałego przechowywania w `localStorage`
- Szósty parametr `lazy` domyślnie ma wartość `false`. Po przekazaniu `true` funkcja `renderPanel` jest wykonywana dopiero przy pierwszym zaznaczeniu danego panelu, a po powrocie do niego zachowywana jest wprowadzona treść. W przypadku konieczności ładowania asynchronicznego funkcja zwrotna panelu może bezpośrednio zwrócić funkcję czyszczącą z [lazyMount](../lazyMount/).
- Zwraca `[setVal, setLabels, unmount]`: funkcję aktywnego przełączania, funkcję aktualizacji tekstu kart według pozycji `setLabels([label, ...])` oraz funkcję czyszczącą.
