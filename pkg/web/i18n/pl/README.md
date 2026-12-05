# @webc.site/web

Biblioteka minimalnych prymitywów natywnej obsługi DOM w przeglądarce, bez wirtualnego DOM ani kosztu parsowania szablonów w czasie uruchomienia.

Wszystkie interfejsy w trybie budowania [Lynx](https://lynxjs.org/) mogą być automatycznie mapowane przez [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) na równoważne prymitywy węzłów [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx).

## Użycie

Demonstracja pochodzi z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js):

```js
import { $add, $attr, $b, $cls, $div, $on, $style, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// Montuje pasek stanu z akcją kopiowania po kliknięciu i zwraca funkcję demontażu
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $b('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $attr(btn, 'role', 'button')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $cls(root, 'Copy Done')
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    root.parentNode?.removeChild(root)
  }
}

export default mount
```

## Interfejs

### Tworzenie węzłów

Poniższe funkcje tworzą elementy o odpowiedniej etykiecie i ustawiają `className`, gdy przekazano niepuste `cls`:

- `$new(tag, cls)`: tworzy element o dowolnej nazwie etykiety
- `$div(cls)`, `$b(cls)`, `$span(cls)`, `$a(cls)`, `$img(cls)`: tworzy powszechnie używane węzły semantyczne
- `$scroll(cls)`: tworzy element kontenera przewińczego
- `$root()`: zwraca `document.body`

### Operacje na węzłach

- `$txt(el, text)`: ustawia `textContent`; przy przekazaniu `null` lub `undefined` ustawia pusty łańcuch znaków
- `$cls(el, cls)`: nadpisuje `className` elementu
- `$attr(el, key, val)`: zapisuje wartość atrybutu; gdy `val` wynosi `true`, zapisuje pusty atrybut, a gdy `false`, `null` lub `undefined`, usuwa atrybut
- `$style(el, style_obj)`: obsługuje łańcuch znaków stylu inline lub bezpośrednie scalanie obiektu stylu
- `$add(parent, ...child_li)`: dołącza partię węzłów potomnych na końcu
- `$ins(parent, child, ref)`: wstawia węzeł potomny przed węzeł `ref` (przy pominięciu `ref` dołącza na końcu)
- `$rm(parent, child)`: usuwa wskazany węzeł potomny z węzła nadrzędnego

### Nasłuchiwanie zdarzeń

- `$on(el, evt, fn)`: wiąże nasłuch zdarzenia i zwraca funkcję odwiązywania; w celu jednolitego działania w wielu środowiskach nazwa zdarzenia `tap` jest automatycznie mapowana na `click` przeglądarki
- `$esc(fn)`: nasłuchuje klawisza `Escape` w zdarzeniu `keyup` na `document.body`; jeśli aktualny fokus jest wewnątrz `INPUT` lub `TEXTAREA`, najpierw powoduje utratę fokusa, w przeciwnym razie wywołuje `fn()` i zwraca funkcję odwiązywania

### css i cssLoad

Importowane z `@webc.site/web/css.js`, służą do automatycznego montowania i deduplikacji stylów w niezależnym pakiecie oraz komponentach importowanych przez URL online:

- `css(txt, root = document)`: deduplikuje na podstawie treści tekstowej względem `root`, w pierwszej kolejności iniektuje przez `CSSStyleSheet` i `adoptedStyleSheets`, a w razie braku wsparcia degraduje do zapisu do węzła `<style>`
- `cssLoad(url, doc = document)`: deduplikuje na podstawie znormalizowanego URL i dołącza `<link rel="stylesheet">` do `document.head`

### clipWrite

Importowane z `@webc.site/web/clip.js`, wywołuje `navigator.clipboard.writeText(text)` przeglądarki w celu zapisania tekstu.

### scrollBind

Importowane z `@webc.site/web/scroll.js`:

- `scrollBind(root, view, inner, bar, si, is_h = false)`: wiąże wirtualny pasek przewińczenia `bar` / suwak `si` z możliwością przeciągania po najechaniu na `view` i `inner`, automatycznie synchronizuje rozmiary za pomocą `ResizeObserver` i mikrozadań, zwraca krotkę sterującą `[sync, unmount]`.
