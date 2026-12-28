# Eragiketa exekutatu aurretik erabiltzailearen berrespena itxaron

Tokenak freskatzeko, erregistroak ezabatzeko edo berriro berrestea behar duten beste eragiketa batzuetarako da. Berresten baduzu, `true` itzultzen du; bertan behera uzten baduzu, Esc teklarekin, gainazalarekin edo beheko itxi-botoiarekin, `false` itzultzen du. Leihoa itxi eta jatorrizko fokua berreskuratu ondoren, deitzaileak erabaki beharko du eskaera abiarazi ala ez.

```js
if (await Confirm('Tokena freskatu?')) await refresh()
```

## Botoiak eragiketaren arabera izendatu

```js
const accepted = await Confirm(
  'Tokena ezabatu?',
  'Ezabatzean ezin izango da berreskuratu, eta lotutako aplikazioek sarbide-baimenak galduko dituzte.',
  'Ezabatu tokena',
  'Mantendu'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` funtzioak `Promise<boolean>` bat itzultzen du. Izenburua nahitaezkoa da; azalpena, berriz, lehenetsiz ezkutatuta dago, eta botoiek «Berretsi» eta «Bertan behera utzi» dituzte lehenetsiz.
- Testu guztiak testu hutsean erakusten dira. Irekitzean, fokua «Bertan behera utzi» botoian jartzen da; Tab tekla bidez aldatu daitezke botoiak, eta Sartu edo Espazio teklarekin exekutatzen da uneko eragiketa.
- Deialdi bakoitza bere kabuz itxaroten du. Leihoak pilatuta daudenean, Esc teklak goiko mailako leihoa baino ez du bertan behera uzten.

## Testuak eguneratu eta goiz itxi

```js
const [result, init, close] = confirmOpen('Tokena ezabatu?')
init('Tokena ezabatu?', 'Ezabatzean ezin izango da berreskuratu.', 'Ezabatu', 'Mantendu')
```

- Orriko `$i18n` itzulera-funtzioan deitu `init(title, detail?, accept?, cancel?)` funtzioari, testuak lekuan bertan eguneratu eta fokua mantenduz. Botoien testu lehenetsiak hizkuntzaren arabera eguneratzen dira.
- Orria deskargatzean, deitu `close()` funtzioari; berrespen honen deialdia baino ez du bertan behera uzten, eta behin baino gehiagotan deitzeak ez du inolako eraginik. `await result`-ek itzultzen duen balioa `await Confirm(...)`-ek itzultzen duenaren berdina da.
- `[Box](https://webc.site/zh/ui/Box)` antolaera pertsonalizatzean, `confirmMount(card, done)` funtzioak `[init, unmount]` itzultzen du. Botoi batean klik egiteak `done(true)` edo `done(false)` deitzen du; kanpoko geruzak kudeatzen ditu itxi eta deskargatzeak.
