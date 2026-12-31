# Slog številčnih značk in statusnih kapsul

Čisto stilizirana polprosojna steklena mikro pastilna značka (`.Badge`), združuje svetlo barvano podlago, tanek rob in diskreten zgornji odsev; privzeto uporablja tipografijo `11px` s štilkami enakih širin ter vključuje pet semantičnih variacij: privzeto, primarno, uspešno, opozorilno in napaka.

## Ključne točke integracije

Po uvozu slogov preprosto dodate `Badge` na vozlišče za števanje. Ob posodabljanju števila preprosto spremenite besedilo, ob menjavi stanja pa zamenjajte razrede, kot sta `Ok`, `Err` itd. Inicializacije ali naročanja ni treba. Če stanje izražate z barvo, hkrati ohranite tudi besedilno pojasnilo.

## Primer uporabe

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Opis slogovnih razredov

- `.Badge`: osnovna steklena štetna pastila (`20px` višine, `11px` velikost pisave), z omogočenim `tabular-nums` za šttilke enakih širin
- `.Badge.Main`: oznaka s primarno barvno svetlo podlago in tanim robom
- `.Badge.Ok`: oznaka s zeleno svetlo podlago in tanim robom
- `.Badge.Warn`: oznaka z jantarno svetlo podlago in tanim robom
- `.Badge.Err`: oznaka z rdečo svetlo podlago in tanim robom
