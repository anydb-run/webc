# Lokalt persistenta nyckel-värde-läsning och -skrivning

Säker inkapsling av webbläsarens `localStorage` för läsning och skrivning av strängar, kompatibel med SSR eller miljöer utan lagringsbehörighet.

## Viktiga punkter vid anslutning

Skicka in en icke-tom lagringsnyckel och en värdesträng. `storeRead(key)` returnerar en tom sträng när det inte finns någon post eller när lagringen är otillgänglig. Vid behov av att spara strukturerad data väljer anroparen kodningsmetod. Olika komponenter använder separata nycklar för att undvika att skriva över varandras inställningar.

## Användningsexempel

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Exporterade gränssnitt

- `storeRead(key)`: Läser en strängnyckel; returnerar en tom sträng om lagring inte finns tillgänglig eller om värdet är tomt
- `storeWrite(key, val)`: Skriver en strängnyckel; hoppar tyst över om `key` är tom eller om miljön inte stöder det
