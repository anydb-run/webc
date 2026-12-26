# Balio-kontainer minimalista erreaktibo eta deribaturiko harpidetzak

Mendetasunik gabeko funtzio hutsen seinale-kontainer erreaktiboa; egoera-kontainerrak, kalkulu deribatuekin eta alde-efektuen loturak eskaintzen ditu.

## Erabilera-adibidea

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Esportaturiko interfazeak

- `hook(replay = false)`-ek `[on, emit]` itzultzen du. Callback bera behin eta berriz harpidetzen denean, behin bakarrik erregistratzen da. `replay` aktibatuta, harpidedun berriek berehala jasotzen dute azkeneko bideratzearen parametroak
- `val(init)`: balio erreaktiboa sortzen du eta `[get, set, sub]` itzultzen du; balioa aldatzen ez denean, `Object.is` bidez jakinarazpena automatikoki saltatzen du
- `calc(dep_li, fn)`: menpe dauden seinaleen zerrendan oinarrituz balio deribatua kalkulatzen du, eta `[get, unmount, sub]` itzultzen du
- `bind(src, fn)`: deialdia berehala behin exekutatzen du eta aldaketen harpidetza egiten du; harpidetza bertan behera uzteko funtzioa itzultzen du

## Aukeragarriko callbacken erregistroa eta baliogabetzea

`setter(apply)`-ek erregistro-funtzioa sortzen du aukera baterako edo batera ordezkatzen diren callback multzo baterako; adibidez, `let onError` eta `const setOnError = setter((fn) => (onError = fn))`. `setOnError(fn)`-ek oraingo erregistroaren baliogabetze-funtzioa itzultzen du. Funtzio bera behin eta berriz ezartzean, aurreko baliogabetze-funtzioak ez du berriko erregistroa ezabatzen. `setOnError(null)`-ek callbacka garbitzen du. Parametro anitzeko erregistroetan, `apply`-k jatorrizko ordenan parametro guztiak jasotzen ditu, eta baliogabetzean multzo osoa garbitzen da.

## Behin bakarrik deitzeko aukerak

`optionsNew(define, defaults)`-ek deialdi bakoitzerako aukera independenteak sortzen ditu. `define(update)`-k izendatutako konfigurazio-metodo multzo bat itzultzen du; `update`-k uneko instantzia eguneratzen du eta bera itzultzen du. Erabilerarako, ikus [Markdown errendatzea](https://webc.site/zh/ui/markdown).

## Fitxa arteko zabalkuntza

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)`-k nabigatzailearen jatorrizko `BroadcastChannel` erabiltzen du. `post(data)`-k mezuak bidaltzen ditu jatorri bereko eta izen bereko kanalaren beste instantziei. Instantziak ez du berek bidalitako mezuak jasotzen. `on(fn)`-k deskonektatzeko funtzioa itzultzen du, eta `close()`-k kanala ixten du.
