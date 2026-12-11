# CSS hutsezko karga-animazioa

`Lg` diseinu-tokenetan oinarritutako estilo hutsezko karga-animazio eraztun-osagai arina; lehenetsiz, tonu gris neutro eta moderatuak erabiltzen ditu (`--c-load` bidez gainidatz daitezke), sentikortasun murrizteko animazio-ezarpenetara automatikoki egokitzen da, eta ez du JS esportaziorik exekuzio-denboran.

## Erabilera-adibideak

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Estilo-klaseen deskribapena

- `.Load`: lehenetsiz `24x24px`-ko karga-eraztun-adierazlea
- `.Load.Sm`: `16x16px`-ko adierazle trinkoa, lerro barruko edo botoi-tamainakoa
- `.Load.Big`: `36x36px`-ko karga-adierazle nabarmena
- `.LoadBox`: erdian kokatutako leku-izendatzaile-kontainerra (lehenetsiz gutxieneko altuera `120px`), eduki asinkronoa muntatu aurretik leku-izendatzeko erabili ohi dena
