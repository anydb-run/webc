# Stackējama viegla paziņojumu josla (atbalsta parasto un kļūdas stāvokli)

Ekrāna augšējā labajā stūrī sarakstā tiek parādītas ziņojumu joslas, kuras var aizvērt manuāli vai kuras pazūd automātiski.

## Piekļuves galvenie punkti

Vienu teksta ziņojumu parāda, izmantojot `toast(msg)` vai `toastErr(msg)`. Ja nepieciešams iekļaut darbības, izmantojiet `toastRender(render)`; `render(body, close)` var atgriezt tīrīšanas funkciju. Nepārtrauktam paziņojumam iestatiet taimautu uz 0 un saglabājiet atgriezto aizvēršanas funkciju, ko izsaukt, kad uzdevums ir pabeigts.

## 1. izmantošanas piemērs

```js
2. toast('Izmaiņas saglabātas', 3)
toastRender((body, close) => {
  body.textContent = 'Pielāgots saturs'
  close()
})
Tīkla pieprasījums neizdevās
```

## Parametri un izvade

- `toast(msg, timeout_s = 5, dom = null)`：parāda tīra teksta paziņojuma joslu un atgriež `close()` slēgšanas funkciju; ja `timeout_s = 0`, tā automātiski neaizveras
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` pielāgo saturu un atgriež tīrīšanas funkciju
- `toastErr(msg, timeout_s = 5, dom = null)`：izmanto kopīgu pamatimplementāciju, lai parādītu sarkanā kļūdas stila teksta paziņojuma joslu
- noklusējuma eksports ir tāds pats kā `toast`
