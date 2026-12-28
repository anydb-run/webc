# Problemfri matglas-kort og -lister

Halvtransparente kort med glaseffekt til links/aktioner samt en responsiv gitterliste, der viser en tynd pil i højre side ved hover og understøtter fremhævelse i aktiveret tilstand.

## Adgangspunkter

Kald `Card(dom)` for at montere komponenten. Når du viser almindelige links med `init(item_li, index?)`, er det browseren, der håndterer omdirigeringen. Når du overfører `onPick(item, index)`, skiftes den valgte post først ved klik, hvorefter den oprindelige post og indeks sendes til callback-funktionen, så applikationen kan håndtere navigationen. Brug `setActive(-1)` til at fjerne markeringen, og kald `unmount()`, når du forlader siden.

## Brugseksempel

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Komponent til kopiering med ét klik', '/Copy']], 0)
```

## Parametre og eksport

- `Card(dom, onPick?)` returnerer `[init, setActive, unmount]`. Hvert element er på formatet `[name, brief, href?]`. Når indeks udelades i `init`, bevares en stadig gyldig valgt position.
- Navngivet eksport `cardOne(dom, name, brief, href, onTap)`: Monterer et enkelt kort og returnerer `unmount()`
- `.Card > .Name` bruger et vandret flex-layout og tillader linjeskift, så statusetiketter kan vises side om side ved siden af titlen
- `.Card.Draft`: udkastvariant, der bruger en streget, tynd amber kant med lys, varm glas-agtig baggrundsfarve, til at skelne mellem ikke-udgivne poster i udviklingsmodus
