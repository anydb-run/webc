# Sistema unificado de botóns de vidro líquido

Baseado nos tokens de deseño `Lg`, proporciona botóns estándar, botóns de acción principal, botóns de advertencia, botóns de ferramenta circulares e botóns de icona en liña cunha especificación unificada.

## Puntos clave de integración

Importe `./ui/Btn/_.js` no punto de entrada do compoñente. Os eventos do botón vincúlanse na parte que o chama. Ao enviar a solicitude, estableza `button.disabled = true` e, ao rematar, restaure o estado segundo a lóxica de negocio. Debe manterse desactivado mentres continúe a conta atrás do código de verificación. Os botóns con icona requiren unha etiqueta lexible.

## Exemplos de uso

```js
const primary = $btn('Btn Main'),
  circle = $btn('BtnC')
```

## Descrición das clases de estilo

- `.Btn`: botón estándar de cápsula de vidro, compatible cos modificadores `.Main` (azul principal), `.Err` (vermello de advertencia) e `.Pill` (pílula de vidro líquido arredondada)
- `.Btn.Add` mostra un signo de máis diante do texto, cuxa cor segue a do texto; permanece visible ao pasar o rato e ao premer. Pódese combinar con `.Main` e `.LgBtn`.
- `.Btn.Multiline`: o texto longo axústase automaticamente a nova liña e o botón aumenta de altura segundo o contido; indicado para operacións en paralelo en pantallasestreitas.
- `.BtnC`: botón de ferramenta flotante circular de `44x44px`, compatible con `.Sm` (botón circular compacto de `28x28px`), cun marcador de posición `.Ico` para iconas incorporado
- `.BtnP`: comparte con `.BtnC` o mesmo conxunto de botóns de píldora con texto sobre base de cápsula de vidro (`44px` de alto, ancho adaptativo), `.A` indica o elemento actual (sombra cóncava)
- `.BtnIco`: botón de icona en liña de `32x32px` (prevención automática de compresión)
