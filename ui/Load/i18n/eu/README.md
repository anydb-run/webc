# CSS hutsezko karga-animazioa

`Load` bakarrik inportatzen bada, kargatze-animazio biribila erakusten da. Orrian `Lg` inportatuta badago, haren kolore-paleta eta beira-ondoak jarraitzen ditu; `--c-load` erabil daiteke eraztunaren kolorea ezartzeko. Osagaiak automatikoki egokitzen zaizkio efektu dinamikoak murrizteko sistema-egokitzapenari, eta ez du JS exekuzio-unean inportatzen.

## Integratzeko puntu nagusiak

`Load` nodoa itxaroten ari den eremuan jarri; eskaera hasi denean, edukiontziri `aria-busy` ezarri, eta amaitu ondoren, kendu adierazlea eta berrezarri egoera hori. Botoi barruan `Load Sm` erabili, eta jatorrizko `disabled` ere ezarri; deitzaileak kontrolatuko du noiz berrezarri.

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
- `.LoadBox` kargatze-animazioa eduki-eremuaren erdian erakusten du; berez, gutxieneko altuera `120px` da.
- `.LoadBox.LoadFloat` kargatze-animazioa ikus-eremuaren erdian erakusten du; egokia da pop-uparen kodea oraindik osorik deskargatuta ez dagoen eta orrian pop-up edukiontzirik ez dagoen fasean. Ez ditu klikak eragozten.
