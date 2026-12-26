# Louta tridimensional e imaxe de reserva estática

Por defecto, iníciase WebGPU directamente, sen renderizar imaxes de marcador nin establecer tempos de espera. Só nos casos de efectos dinámicos reducidos, WebGPU non dispoñible, fallo na inicialización ou no renderizado, e perda de dispositivo, JS engade dinamicamente `<img class="StageFallback">`, que se retira automaticamente unha vez recuperada a primeira frame.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: dirección estática dun SVG de reserva, introducida a través de `import` en JS. CSS xa non utiliza `::before` nin `--stage-image`.

- `poseMake()`: crea o estado de animación desta instancia.
- `render(device, canvas, pose)`: devolve asíncronamente `[draw, stop, drop]`. Cando non sexa posible enviar a imaxe, `draw(force, rect)` devolve `false`; `drop()` permite liberar os recursos temporais de renderización durante os períodos de inactividade.
- `animate(host, pose, frame, hide, connect)`: vincula o bucle de accionamento e as entradas e devolve a función de limpeza. Se `frame(force, rect, idle)` devolve un valor falso, o fotograma actual devolve `SKIP`; os fotogramas de inactividade devolven `STOP`; `hide?.()` úsase para restablecer de forma síncrona ao saír do campo de visión, ocultar a páxina ou reducir os efectos dinámicos.
- `companion`: lenzo opcional complementario (por exemplo, [logotipo en 3D](../../../Word3d/i18n/zh/README.md)), que recibe `(device, host, pose)` e devolve `[sync, release, reset, connect, rest]` (os dous últimos poden omitirse). Se o lenzo complementario falla, non afecta á execución do lenzo principal.
- Se ao montar por primeira vez están activados os efectos dinámicos reducidos, o compoñente non solicita o dispositivo, senón que agarda a que se restablezan os efectos dinámicos para inicializarse. Cando o dispositivo non esté dispoñible, a inicialización falle, se produza algún erro de debuxado ou o dispositivo se perda, mantense a imaxe estática e non se realizan reintentos automáticos.
- Devolve a función de desmontaxe idempotente `unmount()`; mesmo se se desmonta durante a inicialización asíncrona, o bucle non se volverá iniciar.
