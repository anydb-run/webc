# Minimalistisk responsiv värdecontainer med härledda prenumerationer

En responsiv signalcontainer med rena funktioner och noll beroenden, som erbjuder tillståndscontainrar, härledda beräkningar och prenumerationer för sidoeffekter.

## Användningsexempel

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Exporterade gränssnitt

- `hook(replay = false)` returnerar `[on, emit]`. Om samma callback prenumereras om registreras den endast en gång. När `replay` är aktiverat får nya prenumeranter omedelbart de parametrar som användes vid den senaste utlösningen
- `val(init)`: Skapar ett responsivt värde och returnerar `[get, set, sub]`, och om värdet inte ändras hoppas notiser automatiskt över via `Object.is`
- `calc(dep_li, fn)`: Härleder ett beräknat värde baserat på listan med beroendesignaler och returnerar `[get, unmount, sub]`
- `bind(src, fn)`: Exekverar kallbacken omedelbart en gång och prenumererar på ändringar, och returnerar en funktion för att avbryta prenumerationen

## Registrering och avregistrering av valfria callbacks

`setter(apply)` skapar en registreringsfunktion för ett alternativ eller en grupp callbacks som ersätts tillsammans, till exempel `let onError` och `const setOnError = setter((fn) => (onError = fn))`. Anrop av `setOnError(fn)` returnerar avregistreringsfunktionen för den aktuella registreringen. Om samma funktion ställs in upprepade gånger tas den äldre avregistreringsfunktionen inte bort, och den nya registreringen behålls. `setOnError(null)` rensar bort callbacken. Vid registrering med flera parametrar tar `apply` emot alla parametrar i ursprunglig ordning, och vid avregistrering rensas hela gruppen.

## Alternativ för enskilda anrop

`optionsNew(define, defaults)` skapar oberoende alternativ för varje anrop. `define(update)` returnerar en grupp namngivna inställningsmetoder, där `update` uppdaterar den aktuella instansen och returnerar den. Se [Markdown-rendering](https://webc.site/zh/ui/markdown) för exempel på användning.

## Sändning mellan flikar

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` använder webbläsarens inbyggda `BroadcastChannel`. `post(data)` skickar meddelanden till andra instanser på samma kanal med samma namn och ursprung. Denna instans tar inte emot meddelanden som den själv skickar. `on(fn)` returnerar en funktion för att avbryta bindningen, och `close()` stänger kanalen.
