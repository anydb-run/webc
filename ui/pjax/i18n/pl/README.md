# Miękkie przekierowania bez odświeżania dla stron SSG oraz cykl życia izolowanych fragmentów

Silnik PJAX z progresywnym rozszerzeniem, oparty na `ui/link` oraz Fetch + DOMParser (wyłącznie po stronie klienta): automatycznie pobiera docelowy HTML z tego samego źródła, synchronizuje style nagłówków i skrypty modułów na żądanie, odinstalowuje stary izolowany fragment strony i montuje nowy.

## Przykłady użycia

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Eksportowane interfejsy i stałe konfiguracyjne

- `pjaxInit(conf_li)`: przyjmuje konfigurację w formacie `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`) i zwraca `[go, unmount]`
- `pjaxHook(key, mountFn)`: idempotentnie rejestruje funkcję zwrotną montowania izolowanego fragmentu strony w wielu Bundle'ach wejściowych: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: programowo inicjuje przekierowanie wewnątrz witryny bez odświeżania strony
