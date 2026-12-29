# Wtyczka logowania przez autoryzację firm trzecich

Samodzielna wtyczka logowania na konta firm trzecich, przeznaczona dla [Auth](../Auth/), wstrzykująca na żądanie wywołania zwrotne autoryzacji i listę platform oraz dynamicznie ładująca [DropBar](../DropBar/) po otwarciu formularza logowania.

## Użycie

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- Parametry przekazywane są w kolejności pozycyjnej: `(authorize, provider_li)`.
- Każdy element ma format `[Nazwa wyświetlana, nazwa klasy CSS, numeryczny identyfikator platformy]`; identyfikator nie może należeć do zakresu od `1` do `8`.
- Plik `provider_li.js` zawiera wbudowane dziewięć popularnych platform wraz z odpowiadającymi im stylami ikon; w przypadku definiowania własnych platform można pominąć import tego pliku.
