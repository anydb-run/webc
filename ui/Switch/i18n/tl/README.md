# I-toggle ang isang setting

Maaaring i-toggle sa pamamagitan ng pag-click sa teksto, pag-click sa switch, o pag-focus at pagpindot ng spacebar. Gumagamit ang switch ng native na checkbox at sumusuporta sa pag-submit ng form, pag-reset, at operasyon gamit ang keyboard.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Mayroon nang avatar')
```

- Ang `Switch(dom, checked, onChange)` ay naka-off bilang default. Kapag nag-toggle ang user, tatawagin ang opsyonal na `onChange(checked)` na may ipinapadalang boolean value.
- Itinatakda ng `init(text)` ang nakikitang label at pangalan para sa screen reader. Maaari itong tawagin muli kapag nagpapalit ng wika, habang nananatili ang estado ng switch.
- Gamitin ang `input.checked` para basahin o itakda ang estado. Hindi mag-trigger ng callback ang pag-assign sa code. Itakda ang `input.disabled = true` para pansamantalang i-disable ang switch.
- Tawagin ang `unmount()` para alisin ang node at mga event listener.
