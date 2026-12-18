# Sistema unificato di pulsanti in vetro liquido

Basandosi sui token di design `Lg`, vengono forniti pulsanti standard, pulsanti di azione principale, pulsanti di avviso, pulsanti strumenti circolari e pulsanti con icone inline conformi a specifiche unificate.

## Esempi di utilizzo

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descrizione delle classi di stile

- `.Btn`: pulsante standard a capsula in vetro, supporta i modificatori `.Main` (blu principale), `.Err` (rosso di avviso) e `.Pill` (pillola in vetro liquido arrotondata)
- `.BtnC`: pulsante strumento flottante circolare da `44x44px`, supporta `.Sm` (pulsante circolare compatto da `28x28px`) e include uno spazio per l'icona `.Ico`
- `.BtnP`: condivide con `.BtnC` lo stesso set di pulsanti a pillola testuali su base a capsula di vetro (`44px` di altezza, larghezza adattiva); `.A` indica l'elemento corrente (ombreggiatura concava)
- `.BtnIco`: pulsante con icona inline da `32x32px` (protezione automatica dalla compressione)
