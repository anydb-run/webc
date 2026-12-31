# Enkelkopieringsknapplikomponent med ikon (med bubbeltext och automatisk återställning)

Visa "Kopiera" vid hovring. Visa "Kopierad" efter att texten har skrivits till urklippet. Visa "Kopiering misslyckades" om webbläsaren nekar skrivningen. Meddelandet återställs automatiskt efter två sekunder.

## Viktiga anslutningspunkter

Skicka funktionen som hämtar texten till `Copy(dom, textGet)`. Använd till exempel `Copy(dom, () => input.value)` för att kopiera innehållet i en inmatningsruta, så att det aktuella värdet först läses vid klick. Ingen ommontering behövs när texten ändras. Anropa den returnerade avmonteringsfunktionen när sidan lämnas.

## Användningsexempel

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrivning

- dom: Målnoden som ska monteras
- `textGet()`：funktion som vid varje klick läser texten som ska kopieras och måste returnera en sträng
- Returvärde: `unmount()` städningsfunktion som tar bort händelser, timers och språkprenumerationer
