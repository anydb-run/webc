# Slog številčnih značk in statusnih kapsul

Čisto stilovalna steklena mini tableta-značka (`.Badge`), ki skupaj z `.BtnC`/`.BtnP` deli stekleno površino (`--bg-ctl`), izjemno tanki obrob in mehke sence; privzeta postavitev z enakomernimi številkami, vgrajene različice za običajno, glavno, uspešno in opozorilno semantiko.

## Ključne točke integracije

Po uvozu slogov preprosto dodate `Badge` na vozlišče za števanje. Ob posodabljanju števila preprosto spremenite besedilo, ob menjavi stanja pa zamenjajte razrede, kot sta `Ok`, `Err` itd. Inicializacije ali naročanja ni treba. Če stanje izražate z barvo, hkrati ohranite tudi besedilno pojasnilo.

## Primer uporabe

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Opis slogovnih razredov

- `.Badge`: osnovna steklena številčna tabletka (visoka `20px`), omogoča enakomerne številke s `tabular-nums`
- `.Badge.Main`: oznaka z besedilom in obrobo v glavni barvi
- `.Badge.Ok`: oznaka z besedilom in zeleno obrobo
- `.Badge.Err`: oznaka z besedilom in rdečo obrobo
