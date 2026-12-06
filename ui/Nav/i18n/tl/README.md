# Transparent na floating ceiling navigation bar

Transparent at borderless na navigation bar na may dual-side slots, sumusuporta sa awtomatikong pag-collapse kapag nag-i-scroll pababa ang container at paglabas kapag nag-i-scroll pataas.

## Halimbawa ng paggamit

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Mga parameter at return value

- `dom`: host node para sa mounting
- `scroll_view`: opsyonal na container para sa pag-monitor ng scroll; kapag ipinasa, ie-enable ang pag-collapse pababa at pagpapakita pataas
- Magbabalik ng `[left, right, unmount]`: mga container para sa kaliwa at kanang slot, kasama ang cleanup function para sa unmounting
