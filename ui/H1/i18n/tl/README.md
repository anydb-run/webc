# Sentralisadong Embossed na Gradient na Header ng Pamagat

Para sa sentralisadong kumbinasyon ng pangunahing pamagat at subheading sa itaas ng pahina, na nakakamit ang malinaw na tekstura ng pag-ukit sa pamamagitan ng `background-clip: text` at Crisp inner shadow.

## Mga Pangunahing Punto sa Pag-integrate

Pagkatapos i-mount, tawagin ang `init(title, brief?)` upang sabay na itakda ang pamagat at subpamagat. Kapag nilaktawan ang pangalawang parameter, burahin ang subpamagat. Kapag nagpalit ng wika, panatilihin ang orihinal na node; kapag dinisenyo ang page, tawagin ang `unmount()`.

## Halimbawa ng paggamit

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalist na cross-platform component library')
```

## Mga parameter at return value

- `dom`：Ang host node kung saan ikakakabit
- `title`：Teksto ng pangunahing pamagat
- `brief`：Teksto ng subtitle
- Ibinabalik ang `[init, unmount]`, na ginagamit upang i-update ang content at i-unmount ang component.
