# Kartên şûşeyî mat û lîstikên bê-dûr

Kartên girêdanê/çalakiyê bi hesta şûşeyî nîv-zelal û lîstikên torê xwe-guncav; dema hilgirtinê tîrêkeke tenik li aliyê rastê xuya dibe û ronahiya rewşa çalak jî piştgirî dike.

## Xalên girêdanê

Bi gazîkirina `Card(dom)` ew tê montekirin, û dema ku `init(item_li, index?)` ji bo nîşandana girêdanên asayî tê bikaranîn, gerîbar berpirsiyariya derbasbûnê digire. Piştî ku `onPick(item, index)` tê derbas kirin, klîk pêşî hêmanê hilbijartî diguherîne, paşê hêmanê orîjînal û indeksê didile callbackê, û sepandin rêberiyê pêk tîne. Bi `setActive(-1)` ronahiya bilindkirî tê paqijkirin, û dema ji rûpelê derkevin `unmount()` tê gazî kirin.

## Mînakên bikaranînê

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Pêkhateya kopîkirina bi yek klîkê', '/Copy']], 0)
```

## Parametre û derxistin

- `Card(dom, onPick?)` `[init, setActive, unmount]` vedigere. Her hêman ji `[name, brief, href?]` pêk tê. Dema ku indeks di `init`ê de nayê diyarkirin, cihê hilbijartinê yê hîn jî derbasdar tê parastin.
- Derxistina bi nav `cardOne(dom, name, brief, href, onTap)`: karteke tenê girêdide û `unmount()` vedigere
- `.Card > .Name` bi şêbeya flex-a alîyî asayî ve tê bikaranîn û destûra nûvebaskirina xetê dide, da ku etîketên rewşê li cem navê bi awayekî li cem hev werin nîşandan
- `.Card.Draft`：veguherîna rewşa çentîkê, çarçoveyê tenik ê şikestî bi rengê amber û paşxaneyekî şûşeyî ya germ û sivik bikar tîne, ji bo cudakirina nûnerên ne-weşandî di moda pêşveçûnê de
