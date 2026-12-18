# Sistema unificado de botóns de vidro líquido

Baseado nos tokens de deseño `Lg`, proporciona botóns estándar, botóns de acción principal, botóns de advertencia, botóns de ferramenta circulares e botóns de icona en liña cunha especificación unificada.

## Exemplos de uso

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descrición das clases de estilo

- `.Btn`: botón estándar de cápsula de vidro, compatible cos modificadores `.Main` (azul principal), `.Err` (vermello de advertencia) e `.Pill` (pílula de vidro líquido arredondada)
- `.BtnC`: botón de ferramenta flotante circular de `44x44px`, compatible con `.Sm` (botón circular compacto de `28x28px`), cun marcador de posición `.Ico` para iconas incorporado
- `.BtnP`: comparte con `.BtnC` o mesmo conxunto de botóns de píldora con texto sobre base de cápsula de vidro (`44px` de alto, ancho adaptativo), `.A` indica o elemento actual (sombra cóncava)
- `.BtnIco`: botón de icona en liña de `32x32px` (prevención automática de compresión)
