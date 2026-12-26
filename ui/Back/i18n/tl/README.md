# Bilog na frosted glass na back button

Bilog na frosted glass na back button na may parehong espesipikasyon sa mga global tool button, sumusuporta sa link navigation at custom na click callback.

## Mga pangunahing punto sa pag-integrate

Kapag nag-a-link, kailangan lang ipasa ang `Back(dom, href)`. Kapag ini-integrate ang routing, ipasa naman ang `onTap(event)`; pipigilan ng component ang default na pag-jump ng link, at ang callback ang magpapasya kung saan pupunta. Para sa purong button, gumamit ng walang laman na address. Kapag inaalis ang navigation, tawagin ang naibalik na unmount function.

## Halimbawa ng paggamit

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Mga parameter at return value

- `dom`：host node para sa mounting
- `href`：address ng link para sa navigation, default ay `'/'`；kapag empty string ang ipinasa, ir-render bilang clickable na button
- `onTap(e)`：opsyonal na click callback
- Return value：`unmount()` cleanup function, inaalis ang node at pinapakawalan ang mga event at language subscription
