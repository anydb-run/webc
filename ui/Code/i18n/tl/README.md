# Container para sa Light-Mode Code Display at One-Click Copy

Light-mode na code block at single-line command box na may subtle gradient at glass-like texture, na may built-in na `Copy` icon copy button.

## Mga Pangunahing Puntos sa Pag-integrate

Kung isang talata lamang ang ipapakita, gamitin ang `Code(dom, text)`. Maaaring i-skip ang language identifier at inline mode. Kapag nagbago ang command, tawagin agad ang `setText(next)` — babasahin ng copy button ang naka-update na nilalaman. Kapag inalis ang code block, tawagin ang `unmount()` para sabay-sabay ma-cleanup ang copy interaction.

## Halimbawa ng Paggamit

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Mga Parameter at Mga Return Value

- `dom`: host node kung saan i-mount
- `text`: Paunang string ng code, na i-a-update sa lugar gamit ang `setText(text)` sa susunod
- `lang`: opsyonal na language identifier
- `inline`: kung i-e-enable ang single-line compact command mode, default ay `false`
- Nagbabalik ng `[setText, unmount]`: content update function at unmount cleanup function
- Kung mayroon nang code node, gamitin ang named export na `codeCopy(root, code)` upang idagdag ang copy button sa container. Ang naibalik na cleanup function ay maaaring alisin ang button habang pinapanatili ang orihinal na code.
