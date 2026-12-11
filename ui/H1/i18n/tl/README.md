# Sentralisadong Embossed na Gradient na Header ng Pamagat

Para sa sentralisadong kumbinasyon ng pangunahing pamagat at subheading sa itaas ng pahina, na nakakamit ang malinaw na tekstura ng pag-ukit sa pamamagitan ng `background-clip: text` at Crisp inner shadow.

## Halimbawa ng paggamit

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimal na cross-platform component library')
```

## Mga parameter at return value

- `dom`：Ang host node kung saan ikakakabit
- `title`：Teksto ng pangunahing pamagat
- `brief`：Teksto ng subtitle
- Magbabalik ng `[setTitle, setBrief, unmount]`：Mga function para i-update ang pamagat, i-update ang paglalarawan, at i-cleanup sa unmount
