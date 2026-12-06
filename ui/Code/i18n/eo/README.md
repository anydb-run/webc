# Hela koda-montra kontenero kaj unuklaka kopiado

Hela mikrogradienta vitra-aspekta kodbloko kaj unlinia komandkadro, kun enkonstruita `Copy`-ikona kopibutono.

## Ekzemploj de uzo

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametroj kaj valoroj returnataj

- `dom`: la gastiga nodo por montado
- `textGet`: koda ĉeno aŭ funkcio por preni ĉenon `() => string`
- `lang`: opcia lingva identigilo
- `inline`: ĉu aktivigi unlinian kompaktan komandreĝimon, defaŭlte `false`
- Returnas `[setText, unmount]`: funkcio por ĝisdatigi la enhavon kaj funkcio por demunti kaj purigi
