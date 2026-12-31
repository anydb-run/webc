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

## Cargar o escenario segundo sexa necesario

Na vista da páxina de inicio, importa `lazyStage` desde `Stage3d/lazy.js`. Coloca as importacións do renderizador, da malla e dos sombreadores no módulo do escenario; a exportación por defecto é unha función de montaxe que recibe o contedor e devolve unha función de desinstalación. A vista importa con antelación os estilos de disposición estática.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Cando o navegador non ofrezca WebGPU ou o usuario active a redución de efectos dinámicos, só se mostra a imaxe de reserva. Ao restablecer os efectos dinámicos, comeza a cargar o escenario. Se a importación falla, mantense a imaxe de reserva; unha importación que se complete despois da desinstalación non inicia a animación.
