# Marca tipográfica tridimensional sincronizada co icono

Comparte o dispositivo WebGPU, a entrada do punteiro e o bucle de cadros co icono principal. O logotipo e o resumo describense sincronizados, trazo a trazo: primeiro cúmprese de liñas diagonais no borrador bidimensional; este permanece no seu lugar mentres as xuntas intermedias e a estrutura tridimensional superior, máis elevada, levántanse como esqueleto baleiro, seguido dun recheo lento con desfase temporal. Cando os elementos sólidos asentan no seu sitio, o borrador esvaece. Ao pasar o cursor ou tocar levemente calquera liña, as dúas liñas móvense xuntas no mesmo punto e o icono inclínase en consecuencia.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

So no contén pai se define `--hero-aspect` (relación de aspecto da vista). O código fonte SVG do logotipo impórtase en JS a través de `?raw`; a paleta de cores e o grosor das liñas entran polo parámetro `theme`, e xa non se usa `--hero-word`. Para a tipografía do título e do resumo, ver [Hero](../../../Hero/i18n/zh/README.md).

- Requisitos do glifo SVG: todas as letras incorpóranse de esquerda a dereita nunha única traxectoria, as contras seguen de preto o contorno exterior, úsanse só coordenadas absolutas `M/L/H/V/Q/Z` pechadas, e os intervalos horizontais non se solapan. Empregase un degradado vertical de tres cores no 0 %, 55 % e 100 %; no primeiro `<use>` indícase co `y` o grosor do esmagamento e a cor da parede lateral, e no segundo dibúcase a cara da letra; todas as cores en hexadecimal de seis díxitos.
- Función de sincronización `track(out, pose)`: escribe os desplazamentos definidos nos [parámetros de glifos](../../../wgpu/draft/letter.js) e devolve o progreso da [introdución tridimensional](../../../Text3d/i18n/zh/README.md) (de 0 a 1).
- O [progreso de formación](../../js/form.js) chama por defecto a `form(out, t)`, onde `t` é o progreso total de 0 a 1. Cando se deba seguir a montaxe ou desmontaxe dun icono, chámanse a [función de montaxe](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` e a `assembly(out, time, paper, face, written = 1)`. `assembly` devolve `FORM`, que se pasa directamente á introdución para sincronizar a escritura; `written` especifica o momento no que se remata a escritura.
- `HATCH` controla o progreso das liñas diagonais do borrador base, `GAP` e `SPACER` controlan a separación e a inxeción de líquido da capa intermedia, `FRAME` controla a grosura da armazón oca da capa superior sen liñas diagonais, `FILL` controla o nivel principal de líquido e `LAYER` controla a distancia entre a cara da letra e o borrador base. O `CLEARANCE` dos [parámetros de proxección](../../js/projection.js) só aumenta a altura de flotación do título principal, en unidades de altura de letra.
- `SWEEP` controla a propagación das dobras. `PULL`, `DUST` e `CLOCK` controlan a forza e as partículas no lado próximo ao icono; en repouso, baixan a cero.
- O logotipo e o resumo tridimensional admiten inicialización en paralelo; cando os parámetros se estabilizan, cesa o envío. Ao desactivar os efectos dinámicos, ao saír do cadro de vista ou ao perder o dispositivo, restauranse os glifos ocultos e o resumo completo.
