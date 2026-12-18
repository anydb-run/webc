# Vlerësimi i gjendjes së derimit nga tastiera dhe aktivizimi i aksesibilitetit

Ofren vlerësimin e elementeve me derim të redaktueshëm dhe lidhjen e aktivizimit nga tastiera me Enter / Space, për përdorim me butona të personalizuar dhe shkurtime globale.

## Shembull përdorimi

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfaqe eksportimi

- `isEditable(el)`: Përcakton nëse një nyje është `INPUT`, `TEXTAREA`, `SELECT` ose një zonë e redaktueshme
- `onKeyTap(el, fn)`: Lidh aktivizimin me tastet `Enter` dhe `Space` për nyjet që nuk janë butona vendorë dhe kthen funksionin e shkëputjes
