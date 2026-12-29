# Plug-in voor inloggen via externe accounts

Onafhankelijke plug-in voor inloggen met externe accounts, ontwikkeld voor [Auth](../Auth/). Injecteert op verzoek autorisatiecallback en platformlijst, en laadt [DropBar](../DropBar/) dynamisch in bij het openen van het inlogformulier.

## Gebruik

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parameters worden positioneel doorgegeven: `(authorize, provider_li)`.
- Het formaat van elk item is `[weergavenaam, CSS-klasse, numeriek platform-ID]`; ID's moeten de waarden `1` tot `8` vermijden.
- `provider_li.js` bevat negen veelgebruikte platforms met bijbehorende iconstijlen; bij het gebruik van aangepaste platforms is het importeren van dit bestand facultatief.
