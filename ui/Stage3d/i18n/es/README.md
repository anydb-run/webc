# Lienzo tridimensional y imagen de respaldo estática

Por defecto, se inicia WebGPU directamente, sin renderizar una imagen de marcador de posición ni establecer una espera por tiempo de espera. Solo cuando se reduzcan los efectos dinámicos, WebGPU no esté disponible, falle la inicialización o el dibujo, o se pierda el dispositivo, JS montará dinámicamente `<img class="StageFallback">`, que se eliminará automáticamente tras recuperar el primer fotograma.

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

- `fallback_url`: dirección SVG de respaldo estática importada mediante `import` de JS. CSS ya no utiliza `::before` ni `--stage-image`.

- `poseMake()`: crea el estado de animación de esta instancia.
- `render(device, canvas, pose)`: devuelve de forma asíncrona `[draw, stop, drop]`. Si no es posible presentar el fotograma, `draw(force, rect)` devuelve `false`; `drop()` libera los adjuntos de renderizado temporales durante períodos de reposo.
- `animate(host, pose, frame, hide, connect)`: vincula el ciclo de animación y la entrada, y devuelve una función de limpieza. Cuando `frame(force, rect, idle)` devuelve un valor falso, el fotograma actual devuelve `SKIP`; los fotogramas en reposo devuelven `STOP`. `hide?.()` se usa para restablecer de forma síncrona al salir del viewport, ocultar la página o reducir los efectos de movimiento.
- `companion`: lienzo asociado opcional (por ejemplo [Logotipo 3D](../../../Word3d/i18n/zh/README.md)); recibe `(device, host, pose)` y devuelve `[sync, release, reset, connect, rest]` (los dos últimos son opcionales). Si el lienzo asociado falla, no impide que el lienzo principal siga ejecutándose.
- Si al montar por primera vez se tienen activados los efectos de movimiento reducidos, el componente no solicita el dispositivo; la inicialización se pospone hasta que se restablezcan los efectos de movimiento normales. Si el dispositivo no está disponible, la inicialización falla, se produce un error de renderizado o se pierde el dispositivo, se mantiene la imagen estática sin reintentar automáticamente.
- Devuelve una función de desmontaje idempotente `unmount()`; si se desmonta durante la inicialización asíncrona, el ciclo no se reiniciará.

## Cargar el escenario según demanda

En la vista de la página de inicio, importa `lazyStage` desde `Stage3d/lazy.js`. Coloca las importaciones del renderizador, la malla y los sombreadores dentro del módulo del escenario. La exportación predeterminada es una función de montaje que recibe un contenedor y devuelve una función de desmontaje. La vista importa con antelación los estilos de diseño estático.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Si el navegador no ofrece WebGPU o el usuario tiene activada la reducción de efectos dinámicos, solo se muestra la imagen de respaldo. Al restaurar los efectos dinámicos, comienza a cargar el escenario. Si la importación falla, se conserva la imagen de respaldo; una importación que se complete después del desmontaje no iniciará la animación.
