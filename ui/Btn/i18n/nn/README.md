# Einingssystem for knappar i flytande glas

Basert på `Lg`-designvariarane tilbyr systemet standardiserte vanlege knappar, hovudhandlingsknappar, advarselknappar, runde verktøyknappar og ikonknappar på linje.

## Brukardøme

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Forklaring av stilklassar

- `.Btn`：Vanleg glas-kapselknapp, støttar modifikatorane `.Main`（hovudblå）, `.Err`（advarselraud） og `.Pill`（avlangt flytande glas-pille）
- `.BtnC`：`44x44px` rund flytande verktøyknapp, støttar `.Sm`（`28x28px` kompakt rund knapp）, innebygd `.Ico`-ikonplasshaldar
- `.BtnP`：Delar same glas-kapselbase som `.BtnC` – tekstknapp i pilleform（`44px` høg, breidda adaptiv），`.A` markerer gjeldande element（inneskugge）
- `.BtnIco`：`32x32px` ikonknapp på linje（automatisk hindrar klemming）
