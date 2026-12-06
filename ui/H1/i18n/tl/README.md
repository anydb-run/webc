# Sentralisadong metalic gradient na header ng pamagat

Ginagamit para sa sentralisadong malaking pamagat at subtitle na kombinasyon sa itaas ng pahina, na may pinong metalic gradient at magaan na font weight para sa paglalarawan.

## Halimbawa ng paggamit

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimal na cross-platform component library')
```

## Mga parameter at return value

- `dom`：Ang host node kung saan ikakakabit
- `title`：Teksto ng pangunahing pamagat
- `brief`：Teksto ng subtitle
- Magbabalik ng `[setTitle, setBrief, unmount]`：Mga function para i-update ang pamagat, i-update ang paglalarawan, at i-cleanup sa unmount
