# Herrialde edo eskualdearen telefono-kodea bilatzeko aukera ematen duen telefono-zenbakiaren sarrera-koadroa

[SelectSearch](https://webc.site/zh/ui/SelectSearch) erabili kodearen, uneko hizkuntzako eskualde-izenaren, ingelesezko izenaren edo eskualdearen bi hizkizko kodearen arabera iragartzeko. Gora-beherako teilekin hautatu, Enterrekin berretsi eta Esc-rekin bertan behera utzi. Telefono-zenbakiaren atalean, gehigarriarekin baterako zenbaki osoa ere itsatsi daiteke.

```js
const phone = InputPhone(form)
phone.init('Telefono-zenbakia')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Telefono-zenbakia', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` funtzioaren hirugarren parametroak eskualdea eta telefono-kodea zehazten ditu. Hasierako balioa tokiko zenbaki bat edo +rekin hasten den zenbaki osoa izan daiteke; zenbaki osoa, luenean dauden telefono-kodearen arabera, zatitzen da.
- `init(label, hint?)` funtzioak telefono-zenbakiaren etiketa eta iradokizuna bere tokuan eguneratzen ditu. Interfazaren hizkuntza aldatzean, eskualde-izenak arakatzailearen `Intl.DisplayNames` bidez eguneratzen dira.
- `input` tokiko zenbakiaren sarrera-koadroa da. Telefono-kodea aldatzean, sarrera-koadro honen `input` gertaera ere aktibatzen da.
- `number()` funtzioak gehigarria eta telefono-kodea dituen zenbaki-kate bat itzultzen du; hutsuneak, parentesiak eta uztaiak kentzen ditu, baina hasierako zeroak gordetzen ditu. Kodea baliogabea bada, tokiko zenbakia hutsik badago, zenbakizkoak ez diren karaktereak baditu edo guztira 15 digitutik gorakoa bada, kate hutsa itzultzen du. Eskualde bakoitzeko zenbakien arauak aplikazioak egiaztatu behar ditu.
- `selection()` funtzioak eskualdearen kodea eta telefono-kodea elkarrekin osatzen duten aukera-identifikatzaile bat itzultzen du, adibidez, `CA+1`. Berriro muntatzean balio hori itzulten bada, telefono-kodea partekatzen duten eskualdeak bereizi daitezke.
- `preference()` funtzioak hautatutako eskualdearen identifikatzailea itzultzen du; automatikoki ondorioztatzen denean, kate hutsa itzultzen du. Berriro muntatzean balio hori itzulten bada, automatikoko parekatzea gordetzen da.
- `unmount()` funtzioak beherako menua ixten du, biltegiratzearekin lotura kentzen du, eta nodoa, entzuleak eta hizkuntzaren harpidetza ezabatzen ditu.

## Lehenetsitako telefono-kodea eta tokiko memoria

Hasierako zenbakia eta eskualdea zehazten ez badira, izen bereko erregistroa irakurtzen da lehentasunez. Erregistrorik ez badago, [$i18n](https://webc.site/zh/ui/$i18n) sistemaren uneko `LANG` hizkuntza erabiltzen da, eta [country](https://webc.site/zh/ui/country) bidez ohiko eskualdea ondorioztatzen da. Adibidez, `zh` kasuan +86 aukeratzen da; `zh-TW` kasuan, +886; eta `ja` kasuan, +81. Eskualdea SMS zerrendan ez badago, +86 erabiltzen da. Hizkuntza aldatzean, editatu gabeko sarrera hutsak bakarrik jarraitzen du lehenetsitako kodea.

Lehenetsiz, ez da tokiko biltegiratzean idazten edo hanetik irakurtzen. `setName('checkout')` deitu ondoren, sarrera-koadroaren `name` balioa `checkout` izango da, eta [storeBind](https://webc.site/zh/ui/storeBind) bidez `webc:phone:checkout` erregistroan gordetzen dira azken aldian sartutako eskualdea, telefono-kodea eta tokiko zenbakia. Izen bereko instantziak orrialde berean eta jatorri bereko leihoetako fitxetan sinkronizatzen dira. Hartzailea eta kontaktua bezalako eremu independenteek izen desberdinak izan behar dituzte.

Zenbakia garbitzean, telefono-kodea gorde egiten da. `setName('')` deitzean, sinkronizazioa gelditzen da, eta uneko balioa nahiz lehendik dauden erregistroak gordetzen dira. Zenbakiak testu arruntean gordetzen dira arakatzailean; beraz, gailu partekatuetan kontu handiz aktibatu behar da.

## Telefono-kodeen iturria

Telefono-kodeak [Alibaben nazioarteko telefono-kodeetan](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) oinarrituta antolatuta daude, eta [SMSen helmugen zerrendan](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) [Karibe Herbehereetako +599 kodea](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) gehituta. Zerrenda tokian gordeta dago; baina benetan bidali daitezkeen helmugak SMS zerbitzua aktibatuta dagoenaren araberakoak dira.
