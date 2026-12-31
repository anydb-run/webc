# Animación de carga en CSS puro

Só hai que importar `Load` para mostrar a animación de carga circular. Se a páxina xa importou `Lg`, reutilizará a súa paleta de cores e o fondo de vidro; tamén se pode usar `--c-load` para definir a cor do anel. O compoñente axústase automaticamente á configuración do sistema que reduce os efectos dinámicos e non require un tempo de execución en JS.

## Puntos clave de integración

Coloca o nodo `Load` na zona que está a esperar. Cando comece a solicitude, establece `aria-busy` no contenedor; ao rematar, elimina o indicador e restaura ese estado. Dentro do botón, usa `Load Sm` e establece tamén o atributo nativo `disabled`; é a parte que o chama quen debe controlar cando se restablece.

## Exemplos de uso

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Descrición das clases de estilo

- `.Load`: indicador de carga circular de `24x24px` por defecto
- `.Load.Sm`: indicador compacto de `16x16px`, axeitado para uso en liña ou como tamaño de botón
- `.Load.Big`: indicador de carga chamativo de `36x36px`
- `.LoadBox` mostra a animación de carga centrada dentro da área de contido, cunha altura mínima predeterminada de `120px`.
- `.LoadBox.LoadFloat` mostra a animación de carga no centro da xanela de visualización, o que resulta axeitado para a etapa na que o código da xanela emerxente aínda non se descargou e a páxina aínda non dispón dun contedor para ela. Non bloquea os clics.
