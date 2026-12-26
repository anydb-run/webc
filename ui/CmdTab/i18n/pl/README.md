# Panel przełączania poleceń z wielu źródeł

Panel do wyświetlania złożonych poleceń łączących `Tab`, `Select`, `Code` i `store`, obsługujący osadzanie rozwijanych opcji w nagłówkach kart, powiązanie z wyjściem poleceń w czasie rzeczywistym oraz trwałe przechowywanie lokalnych preferencji.

## Kluczowe punkty integracji

Każda zakładka musi udostępniać funkcję `renderCmd(value)`, zwracającą ciąg znaków z poleceniem odpowiadającym bieżącej opcji. W przypadku braku opcji rozwijanej należy przekazać pustą listę. Zakładki i listy rozwijane używają niezależnych kluczy do przechowywania danych. Po zmianie parametrów zewnętrznych należy wywołać `refresh()`, aby ponownie obliczyć polecenia, a podczas odinstalowywania wywołać `unmount()`.

## Przykład użycia

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Online',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokalny',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parametry i wartości zwracane

- `dom`: węzeł nadrzędny do zamontowania
- `tab_li`: lista krotek zakładek `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, gdzie `opt_li` to lista krotek `[[value, label, meta?], ...]`
- `active_val`: domyślna wartość aktywnej karty
- `store_key`: opcjonalny klucz do trwałego przechowywania wybranej karty
- Zwraca `[setLabels, refresh, unmount]`: funkcje do dynamicznej aktualizacji nagłówków kart, wymuszenia odświeżenia zawartości poleceń oraz czyszczenia przy odmontowaniu
