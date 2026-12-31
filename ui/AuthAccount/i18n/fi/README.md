# Monien tilien hallintalisäosa

Itsенäinen tililuettelon ja tilinvaihdon lisäosa [Auth](../Auth/):lle. Kun tätä lisäosaa ei ole rekisteröity, [ManageList](../ManageList/), [Avatar](../Avatar/), [Pop](../Pop/) ja [Scroll](../Scroll/) eivät ladata.

## Käyttö

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- Valinnainen parametri `renderAvatar(dom, avatar)` määrittää avataren piirron. Jos jätetään pois, oletuksena käytetään [Avatar](../Avatar/).
- Luettelossa näkyvien uloskirjautuneiden tilien uudelleenkirjautumistoiminto määritellään dynaamisesti nykyisten rekisteröityjen kanavojen ja kolmansien osapuolten lisäosojen perusteella.
- Kun tätä lisäosaa ei ole rekisteröity, `Auth` siirtyy suoraan kirjautumislomakkeelle, eikä tililuetteloa eikä listalle paluunappua näytetä.
