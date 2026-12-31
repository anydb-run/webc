# Aizkavētas parādīšanās augšējā atjaunināšanas progresrinda (atbalsta singletona idempotenci un paralēlo skaitīšanu)

Skatloga augšdaļā parāda aizkavētas parādīšanās ielādes progresrindu; pēc noklusējuma aizkave ir 200 ms, lai izvairītos no ātro pieprasījumu zibspuldzes; vairāki paralēli izsaukumi tiek automātiski apvienoti vienā progresrindā.

## Pievienošanas pamatpunkti

Atsevišķu asinhrono uzdevumu var tieši nodot `barRun(fn)` — pēc pabeigšanas vai kļūdas izmešanas laika mērīšana tiks apturēta. Pievienojoties manuāli, ikreiz, kad izsaukts `barStart()`, jāsaglabā sava `done` funkcija. Piemēram, ja `() => barStart()` nododat [maršrutētāja](https://webc.site/zh/ui/router) `setOnStart`, maršrutētājs to izsauks, kad šī navigācija būs pabeigta.

## Lietošanas piemērs

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametri un eksporti

- `barStart(delay_ms = 200, host = null)`：sāk ielādes skaitīšanu un atgriež idempotentu `done()` pabeigšanas funkciju; atkārtots `done()` izsaukums ir drošs
- `barRun(fn, delay_ms = 200, host = null)`：apvieno asinhronu uzdevumu, automātiski aktivizējot un deaktivizējot progresrindu, un atgriež uzdevuma rezultātu
- `barDone(host)`：piespiedu kārtā pabeidz un noņem progresrindu norādītajā konteinerā
- `delay_ms`：aizkaves laits milisekundēs; `0` nozīmē nekavēšanos parādīšanos
- `host`：piestiprināšanas konteinera mezgls; pēc noklusējuma `document.body`
- Noklusētais eksports ir tāds pats kā `barStart`
