# Capa superposta de anotación de cotas en deseño enxeñeril

Capa vectorial superposta que amosa anotacións numéricas en tempo real no plano de renderización de WebGPU. Mantén a nitidez en pantallas de alta densidade de píxeis, sen sobrecarga adicional de memoria de textura nin de shaders; unha vez contraída a regra, descarganse os nodos automaticamente.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` é o contedor que acolle a capa superposta; `spec_li` é un array de tuplas de anotación `[x, y, value_units, align, prefix]`, onde `align` adoitae `0` (axuste á esquerda), `1` (centrado), `2` (axuste á dereita), e `prefix` é opcional (por exemplo, o símbolo de diámetro `Ø `).
- Opcións `opt`: `span` (lonxitude do lado do encadramento, valor por defecto `128`), `font_size` (tamaño de letra en unidades de usuario SVG, valor por defecto `3.25`), `ink` (vector normalizado RGB), `flip_y` (se se inverte o eixe Y para axustar á convención de WebGPU onde o positivo é cara arriba, valor por defecto `true`), `count` (se se conta co desprazamento do progreso, valor por defecto `true`), `slide` (desprazamento de deslizamento, valor por defecto `1.6`), `decimals` (número de decimais, valor por defecto `2`).
- `update(prog_li, unit?, alpha?)`: actualiza os números e posicións segundo o progreso `0..1` de cada elemento e o factor de escala en tempo real; cando o progreso se achega a `1`, adhérese automaticamente ao valor final exacto; se non hai cambios, omítense as escrituras ao DOM; devolve se se produciu actualización no actual cadro.
- Conditións límite: non se amosan sufixos de unidade; úsanse cifras monoespaziadas para evitar oscilacións na contaxe; se a opacidade de todas as anotacións non supera `0.002`, retírase automaticamente o nodo `<svg>`; `unmount()` pode chamarse de forma idempotente.
