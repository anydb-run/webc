# Global kommandopanel-sökkomponent

Cirkulär frostad söknadsknapp med popup-filterpanel, stöd för `/`- och `Cmd+K`-kortkommandon, automatisk uppdatering av sökdatas källa utan omstart vid språkbyte, piltangentval samt anpassningsbar layout för mjukvarutanangentatur på mobila enheter.

## Viktiga punkter för anslutning

Öppna panelen för att börja skriva. Komponenten laddar söklistmodulen och data samtidigt; vid väntan visas `Load`, och vid misslyckande kan du återförsöka. När ett resultat väljs tar `onPick(item)` emot hela posten, och applikationen avgör hur navigeringen ska ske. Om du bara vill öppna panelen en gång, anropa `searchOpen` och spara den stängningsfunktion som returneras.

## Användningsexempel

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Om datan kommer från komponentens ordbok kan du initiera direkt i ordbokens callback. När språket ändras, anropa `init` på nytt. En redan öppen panel uppdaterar resultaten med den nya listan och behåller söktermen.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

När sidan stängs, anropa först `un_i18n()` för att avregistrera externa prenumerationer, och sedan `unmount()` för att stänga panelen och frigöra genvägarna.

## Parametrar och export

- Kalla `Search(dom, pop_dom, onPick?)` för att montera sökningsknappen och snabbtasterna, returnerar `[init, unmount]`. Använd `init(sourceGet)` för att ställa in eller byta ut laddningsfunktionen.
- Nämd export `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: öppnar direkt sökningspanelen och returnerar stängfunktionen
- `sourceGet(lang, signal)` tar emot en språkkod och en valfri avbrottssignal, returnerar en postarray eller en Promise som löser till denna array. Varje post är `[name, brief, href?]` — namn, kort beskrivning respektive valfri länk. Returnerar `[]` när det saknas resultat. Vid språkbyte, byte av datakälla eller stängning av panelen avbryts den gamla signalen, och sena resultat kommer inte att överskriva den nya listan.
- `onPick(item)` tar emot den valda kompletta posten, kräver ingen returvärde. Komponenten stänger panelen omedelbart efter anropet.
