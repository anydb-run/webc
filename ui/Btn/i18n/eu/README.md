# Beira likidoaren botoi-sistema bateratua

`Lg` diseinu-tokenetan oinarrituta, estaldura bateratuko botoi arruntak, ekintza nagusietako botoiak, abisu-botoiak, botoi biribil tresnak eta lerro barruko ikono-botoiak eskaintzen ditu.

## Integrazioaren puntu nagusiak

Osagaiaren sarrera-puntuan importatu `./ui/Btn/_.js`. Botoiaren gertaerak deitzaileak lotzen ditu. Eskaera bidaltzean, ezarri `button.disabled = true`; amaitzean, negozio-egoeraren arabera berreskuratu. Balidazio-kodearen kontrako kronometroa martxan dagoen bitartean, desgaituta mantendu behar da. Ikono-botoiek irakur daitekeen etiketa ematea behar dute.

## Erabilera-adibideak

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Estilo-klaseen azalpena

- `.Btn`：beira-kapsularen botoi arrunta; `.Main`（urdin nagusia）、`.Err`（gorri larria）eta `.Pill`（beira likidozko pilula biribilduak）modifikatzaileak onartzen ditu
- `.Btn.Add`-ek testuaren aurrean testuaren kolorearekin aldatzen den gehikuntza-seinal bat erakusten du; gainean pasatzean eta sakatzean ikusgarri mantentzen da. `.Main` eta `.LgBtn` osagaiekin konbina daiteke.
- `.Btn.Multiline`: testu luzeek automatikoki lerratu egiten dute; botoia edukia handitzen denez altuera handitzen da; pantaila estuetako aldameneko eragiketak egokia da.
- `.BtnC`：`44x44px`-ko botoi biribil flotatzailea tresnetarako; `.Sm`（`28x28px`-ko botoi biribil trinkoa）onartzen du, eta `.Ico` ikonoaren kokalekua barne hartzen du
- `.BtnP`：`.BtnC`-ekin kapsula kristal baten oinarri berea partekatzen duten testu-botoi pilulak dira (`44px`-ko altuera, zabalerak auto-egokitzen du); `.A`-k uneko elementua adierazten du (sailkatutako itzalarekin)
- `.BtnIco`：`32x32px`-ko lerro barruko ikono-botoia（presioaren aurkako egokitzapen automatikoa）
