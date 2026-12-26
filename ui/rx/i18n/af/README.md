# Minimumle reaksiewe waardehouer en afgeleide intekeninge

'n Afhanklikheidsvrye, suiwer funksie-gebaseerde reaksiewe seinhouer wat 'n toestandhouer, afgeleide berekeninge en newe-effek-koppeling bied.

## Gebruiksvoorbeelde

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Geëksporteerde koppelvlakke

- `hook(replay = false)` gee `[on, emit]` terug. Wanneer dieselfde terugroepfunksie herhaaldelik inteken word, word dit net een keer geregistreer. Wanneer `replay` aangeskakel word, ontvang nuwe intekenare onmiddellik die parameters van die mees onlangse ontsteking
- `val(init)`: Skep 'n reaksiewe waarde en gee `[get, set, sub]` terug; indien die waarde onveranderd bly, word kennisgewings outomaties oorgeslaan deur `Object.is` te gebruik
- `calc(dep_li, fn)`: Bereken 'n afgeleide waarde op grond van 'n lys van afhanklike seine en gee `[get, unmount, sub]` terug
- `bind(src, fn)`: Voer die terugroepfunksie onmiddellik een keer uit en teken in op veranderinge; gee die kanselleerfunksie terug

## Registrasie en onttrekking van opsionele terugroepfunksies

`setter(apply)` skep 'n registrasiefunksie vir een opsie of 'n groep terugroepfunksies wat saam vervang word, byvoorbeeld `let onError` en `const setOnError = setter((fn) => (onError = fn))`. Wanneer `setOnError(fn)` aangeroep word, gee dit die onttrekkingsfunksie vir dié registrasie terug. Wanneer dieselfde funksie herhaaldelik ingestel word, word die ou onttrekkingsfunksie nie gebruik om die nuwe registrasie te verwyder nie. `setOnError(null)` skoonmaak die terugroepfunksie. Wanneer verskeie parameters geregistreer word, ontvang `apply` al die parameters in hul oorspronklike volgorde; tydens onttrekking word die hele groep skoongemaak.

## Opsies vir eenmalige oproepe

`optionsNew(define, defaults)` skep onafhanklike opsies vir elke oproep. `define(update)` gee 'n stel benoemde instellingsmetodes terug, en `update` werk die huidige instansie by en gee dit terug. Sien [Markdown-weergawe](https://webc.site/zh/ui/markdown) vir gebruik.

## Uitsending oor blaaieroortjies heen

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` gebruik die blaaier se ingeboude `BroadcastChannel`. `post(data)` stuur boodskappe na ander instansies op dieselfde oorsprong en kanaal. Hierdie instansie ontvang nie boodskappe wat dit self uitgestuur het nie. `on(fn)` gee die ontbindingsfunksie terug, en `close()` sluit die kanaal.
