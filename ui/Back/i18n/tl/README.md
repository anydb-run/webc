# Bilog na frosted glass na back button

Bilog na frosted glass na back button na may parehong espesipikasyon sa mga global tool button, sumusuporta sa link navigation at custom na click callback.

## Halimbawa ng paggamit

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Mga parameter at return value

- `dom`：host node para sa mounting
- `href`：address ng link para sa navigation, default ay `'/'`；kapag empty string ang ipinasa, ir-render bilang clickable na button
- `onTap(e)`：opsyonal na click callback
- Return value：`unmount()` cleanup function, inaalis ang node at pinapakawalan ang mga event at language subscription
