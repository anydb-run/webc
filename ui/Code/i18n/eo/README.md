# Hela koda-montra kontenero kaj unuklaka kopiado

Hela mikrogradienta vitra-aspekta kodbloko kaj unlinia komandkadro, kun enkonstruita `Copy`-ikona kopibutono.

## Ĉefaj punktoj por aliro

Kiam oni montras nur unu tekstoparton, uzu `Code(dom, text)`. La lingvan indikon kaj enlinian ŝablonon oni povas preterlasi. Kiam la komando ŝanĝiĝas, rekte alvoku `setText(next)`, kaj la kopibutono legos la ĝisdatigitan enhavon. Kiam oni forigas la kodblokon, alvoku `unmount()` por forigi ankaŭ la kopian interagadon.

## Ekzemploj de uzo

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametroj kaj valoroj returnataj

- `dom`: la gastiga nodo por montado
- `text`：Komenca kodaĵa ĉeno, kiu poste estas enloke ĝisdatigita per `setText(text)`
- `lang`: opcia lingva identigilo
- `inline`: ĉu aktivigi unlinian kompaktan komandreĝimon, defaŭlte `false`
- Returnas `[setText, unmount]`: funkcio por ĝisdatigi la enhavon kaj funkcio por demunti kaj purigi
- Kiam jam ekzistas kodnodo, uzu la nomitan eksporton `codeCopy(root, code)` por aldoni kopibutonon al la ujo. La redonita foriga funkcio forigas la butonon kaj konservas la originalan kodon.
