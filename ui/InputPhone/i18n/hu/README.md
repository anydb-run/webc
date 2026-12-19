# Kereshető ország- vagy régiószámú telefonszám-beviteli mező

Használja a [SelectSearch](https://webc.site/zh/ui/SelectSearch) komponenst a szűréshez régiószám, az aktuális nyelv szerinti régióneve, angol név vagy kétszámjegyű régiókód alapján. A nyíllal fel-le válasszon, Enterrel erősítse meg, Esc-cel pedig törölje a választást. A telefonszám mezőbe a pluszjellel kezdődő teljes számot is beillesztheti.

```js
const phone = InputPhone(form)
phone.init('Telefonszám')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefonszám', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Az `InputPhone(dom, value = '', selected = '')` harmadik paraméterével adható meg a régió és a régiószám. A kiindulási értékként helyi szám vagy + jellel kezdődő teljes szám is megadható; a teljes számot a leghosszabb régiószám szerint bontja fel.
- Az `init(label, hint?)` a telefonszám címkéjét és segédletét frissíti a helyszínen. A kezelőfelület nyelvének váltásakor a régióneveket a böngésző `Intl.DisplayNames` szolgáltatása frissíti.
- Az `input` a helyi szám beviteli mezője. A régiószám váltása e beviteli mező `input` eseményét is kiváltja.
- A `number()` a pluszjellel és régiószámmal ellátott számstringet adja vissza, kihagyva a szóközöket, zárójeleket és kötőjeleket, de megtartva az előtti nullákat. Érvénytelen régiószám, üres helyi szám, nem számjegyek vagy összesen több mint 15 számjegy esetén üres stringet ad vissza. Az egyes régiók számformátumát az alkalmazás felelőse validálja.
- A `selection()` a régiókódból és a régiószámból álló opcióazonosítót adja vissza, például `CA+1`. Újrapróbáláskor ennek az értéknek az átadása lehetővé teszi a közös régiószámot használó régiók megkülönböztetését.
- A `preference()` a kiválasztott régióazonosítót adja vissza; automatikus következtetéskor üres stringet ad. Újrapróbáláskor ennek az értéknek az átadása lehetővé teszi az automatikus megfeleltetés viselkedésének megőrzését.
- A `unmount()` bezárja a legördülő listát, megszünteti a tárolóhoz való kötést, valamint eltávolítja a csomópontot, a figyelőket és a nyelvfigyelést.

## Alapértelmezett régiószám és helyi mentés

Ha nincs megadva kiindulási szám és régió, elsősorban az azonos nevű rekordot olvassa be. Ilyen rekord hiányában a [$i18n](https://webc.site/zh/ui/$i18n) aktuális nyelvét, a `LANG` értéket használja, és a [country](https://webc.site/zh/ui/country) segítségével következtet a gyakran használt régióra. Például `zh` esetén a +86, `zh-TW` esetén a +886, `ja` esetén pedig a +81 kerül kiválasztásra. Ha a régió nem szerepel az SMS-listában, a +86 kerül használatba. Csak az üres, szerkesztetlen beviteli mező alapértelmezett régiószáma változik a nyelv váltásakor.

Alapértelmezés szerint nem olvas és nem ír a helyi tárolóba. A `setName('checkout')` meghívása után a beviteli mező `name` tulajdonsága `checkout` lesz, és a [storeBind](https://webc.site/zh/ui/storeBind) segítségével a `webc:phone:checkout` rekordban tárolja a legutóbb megadott régiót, régiószámot és helyi számot. Az azonos nevű példányok szinkronizálva vannak ugyanazon az oldalon, valamint az azonos forrású lapok között. A címzett, a kapcsolatok és más független mezők esetén külön nevet kell használni.

A szám törlésekor a régiószám megmarad. A `setName('')` meghívása leállítja a szinkronizálást, de megőrzi az aktuális értéket és a meglévő rekordokat. A számok tisztaszövegként kerülnek mentésre a böngészőben, ezért közös használatú eszközön körültekintően kell engedélyezni ezt a funkciót.

## A régiószámok forrása

A régiószámok az [Alibaba Cloud nemzetközi telefonszám-kódjai](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) alapján kerültek összeállításra, és kiegészültek az [SMS-célországok listájában](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) szereplő [Holland Karib-szigetek +599-es régiószámával](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26). A lista helyileg kerül mentésre; a ténylegesen küldhető régiókat az SMS-szolgáltatás elérhetősége határozza meg.
