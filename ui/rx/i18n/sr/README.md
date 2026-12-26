# Minimalistički responsivni kontejner vrednosti i izvedene pretplate

Responsivni kontejner signala na čistim funkcijama, bez zavisnosti; pruža kontejner stanja, izvedeno računanje i vezivanje sporednih efekata.

## Primeri korišćenja

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Izvezeni interfejsi

- `hook(replay = false)` враћа `[on, emit]`. Када се исти повратни позив поново претплати, региструје се само једном. Након укључивања `replay`, нови претплатници одмах добијају параметре последњег окидања
- `val(init)`: Kreira responsivnu vrednost i vraća `[get, set, sub]`; kada vrednost ostane nepromenjena, obaveštavanje se automatski preskače putem `Object.is`
- `calc(dep_li, fn)`: Izračunava izvedenu vrednost na osnovu liste zavisnih signala, vraća `[get, unmount, sub]`
- `bind(src, fn)`: Odmah izvršava povratnu funkciju jednom i pretplaćuje se na promene, vraća funkciju za otkazivanje pretplate

## Регистрација и одјављивање опционалних повратних позива

`setter(apply)` ствара функцију за регистрацију за једну опцију или групу повратних позива који се заједно замењују, на пример `let onError` и `const setOnError = setter((fn) => (onError = fn))`. Позивање `setOnError(fn)` враћа функцију за одјављивање ове регистрације. Када се иста функција поново подеси, стара функција за одјављивање не брише нову регистрацију. `setOnError(null)` обрисава повратни позив. Код регистрације са више параметара, `apply` прима све параметре у првобитном редоследу, а при одјављивању се брише цела група.

## Опције за једнократно позивање

`optionsNew(define, defaults)` ствара засебне опције за свако позивање. `define(update)` враћа групу метода за именована подешавања, а `update` ажурира тренутну инстанцу и враћа је. Начин употребе погледајте у [рендеровању Markdown-а](https://webc.site/zh/ui/markdown).

## Броадкаст између картица

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` користи изворни `BroadcastChannel` прегледача. `post(data)` шаље поруке другим инстанцама истог порекла и истог канала. Ова инстанца не прима поруке које је сама послала. `on(fn)` враћа функцију за одвезивање, а `close()` затвара канал.
