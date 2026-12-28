# Kontejner minimal dhe reagues vlerash me abonime të nxjerra

Kontejner sinjalesh reagues me funksione të pastra dhe pa varësi, që ofron kontejner gjendjeje, llogaritje të nxjerra dhe lidhje me efekte anësore.

## Shembull përdorimi

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Interfaçet e eksportuara

- `hook(replay = false)` kthen `[on, emit]`. Kur e njëjta kthimorë abonohet disa herë, regjistrohet vetëm një herë. Kur `replay` aktivizohet, abonentët e rinj marrin menjëherë parametrat e aktivizimit të fundit
- `val(init)`: krijon një vlerë reaguese dhe kthen `[get, set, sub]`; kur vlera nuk ndryshon, njoftimet anashkalohen automatikisht përmes `Object.is`
- `calc(dep_li, fn)`: nxjerr një vlerë të llogaritur bazuar në listën e sinjaleve të varësisë dhe kthen `[get, unmount, sub]`
- `bind(src, fn)`: ekzekuton menjëherë një herë funksionin e kthimit dhe abonohet ndaj ndryshimeve; kthen funksionin për anulimin e abonimit

## Regjistrimi dhe çregjistrimi i kthimorëve opsionalë

`setter(apply)` krijon një funksion regjistrimi për një opsion ose për një grup kthimorësh që zëvendësohen së bashku, për shembull `let onError` dhe `const setOnError = setter((fn) => (onError = fn))`. Thirrja e `setOnError(fn)` kthen funksionin e çregjistrimit për këtë regjistrim. Kur e njëjta funksion caktohet përsëri, funksioni i vjetër i çregjistrimit nuk e heq regjistrimin e ri. `setOnError(null)` i fshin kthimorët. Për regjistrime me shumë parametra, `apply` i merr të gjithë parametrat në rendin fillestar, ndërsa gjatë çregjistrimit fshihet i gjithë grupi.

## Opsionet për thirrjet njëherëshe

`optionsNew(define, defaults)` krijon opsione të pavarura për çdo thirrje. `define(update)` kthen një grup metodash të emërtuara për konfigurimin, ndërsa `update` përditëson instancën aktuale dhe e kthen atë. Për përdorimin, shih [Renderimi i Markdown-it](https://webc.site/zh/ui/markdown).

## Transmetimi ndërmjet fletave

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` përdor `BroadcastChannel`-in vendas të shfletuesit. `post(data)` dërgon mesazhe te instancat e tjera të së njëjtës origjinë dhe të të njëjtit kanal. Kjo instancë nuk i merr mesazhet që dërgon vetë. `on(fn)` kthen funksionin e shkëputjes, ndërsa `close()` e mbyll kanalin.
