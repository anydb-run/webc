# Vlerësimi i gjendjes së derimit nga tastiera dhe aktivizimi i aksesibilitetit

Ofren vlerësimin e elementeve me derim të redaktueshëm dhe lidhjen e aktivizimit nga tastiera me Enter / Space, për përdorim me butona të personalizuar dhe shkurtime globale.

## Pika kryesore për integrimin

Kur integron aktivizimin nga tastiera për një kontroll të personalizuar, përdor `onKeyTap(el, fn)` për të lidhur tastet Enter dhe Hapësirë; gjatë çinstalimit, ekzekuto funksionin e shkëputjes që kthen. Butonat vendorë e kanë tashmë sjelljen e aktivizimit nga tastiera. Për shkurtesat e faqes, mund të përdorësh fillimisht `isEditable(event.target)` për të përjashtuar fushat e hyrjes së tekstit.

## Shembull përdorimi

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Interfaqe eksportimi

- `isEditable(el)`: Përcakton nëse një nyje është `INPUT`, `TEXTAREA`, `SELECT` ose një zonë e redaktueshme
- `onKeyTap(el, fn)`: Lidh aktivizimin me tastet `Enter` dhe `Space` për nyjet që nuk janë butona vendorë dhe kthen funksionin e shkëputjes

## Lista, rrjetat dhe tab-et

- `verticalStep(event)` kthen `-1` kur shtypet kyçi lart dhe `1` kur shtypet kyçi poshtë.
- `horizontalStep(event, root?)` trajton tastet majtas-djathtas sipas drejtimit të leximit. Si parazgjedhje përdor drejtimin e dokumentit; kur kalohet një enë, përcakton drejtimin sipas orientimit real të enës.
- Të dyja funksionet ndalojnë vetëm sjelljen parazgjedhëse të tasteve përkatëse. Për tastet e tjera, tastet gjatë formimit të karaktereve nga metoda e hyrjes dhe ngjarjet që janë trajtuar tashmë, kthejnë `0`.
- `cycleIndex(index, delta, size)` bën cikël nëpër skajet e listës sipas hapit `1` ose `-1`. Kur nuk ka asnjë element të përzgjedhur, fillon nga elementi i parë ose i fundit; për një listë bosh kthen `-1`.
