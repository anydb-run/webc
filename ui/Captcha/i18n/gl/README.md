# Captcha de selección con puntos luminosos

Seguindo a orde indicada arriba, fai clic sucesivamente en tres formas dentro da nebulosa en movemento. Podes facer clic sobre os números xa marcados para desfacer ese clic e todos os posteriores; fai clic no botón de actualizar para cambiar de pregunta.

Executa `webc add Captcha` para instalar o compoñente e proporcionar as preguntas e os resultados de verificación mediante callbacks. Cando uses o backend [hix](https://crates.io/crates/hix), executa directamente `webc add Captcha.hix`. Consulta [Integración do Captcha](https://webc.site/zh/ui/Captcha.hix).

## Integración predeterminada

Despois de inicializar as solicitudes de todo o sitio mediante [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` obterá automaticamente unha pregunta, abrirá [Box](https://webc.site/zh/ui/Box) e volverá intentar a solicitude orixinal coa resposta. A páxina xa non precisa crear ventás emerxentes nin rexistrar funcións de envío.

## Integración independente

Tanto a obtención da pregunta como o seu envío son obrigatorios; cada verificación iníciase de forma independente.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Valores de retorno da obtención e da verificación

Ambos os callbacks poden devolver directamente un array ou devolvelo de forma asíncrona. As constantes impórtanse desde `./ui/Captcha/_.js`.

- `load(signal)` devolve unha pregunta `[seed, round_li, width, height]`. `seed` é o identificador da pregunta que se devolve tal cal ao enviala; a anchura e a altura usan os píxeles orixinais da imaxe.
- Cada rolda de `round_li` contén `[kind, hint_li, image]`. Ao seleccionar unha pregunta, o `kind` é `KIND_ICON` (número 1). `hint_li` contén, por orde de clic, os SVG Blob; o número de clics é `hint_li.length`. `image` é o WebP Blob da animación.
- `submit(seed, click_li, signal)` recibe as coordenadas da imaxe orixinal fusionadas por rolda `[[x, y], ...]`. Devolve `[PASS]` para unha resposta correcta. Cando se devolve `[RETRY]` por unha resposta incorrecta, o compoñente volve chamar a `load`; se se devolve `[RETRY, next]`, amósase directamente a seguinte pregunta. `next` ten o mesmo formato de retorno que `load`.
- Se se produce unha excepción na solicitude, lánzase un erro; se o compoñente segue montado, agarda 3 segundos antes de obter outra pregunta. Ambos os callbacks reciben un `AbortSignal` e, ao desmontarse, interrompen a solicitude en curso.

## Montaxe e ventás emerxentes

- `mount(dom, onDone?, challenge?)` devolve unha función de desmontaxe. Unha vez completada, chámase a `onDone()`.
- `open(signal?, challenge?, dom?)` abre a ventá emerxente vinculada; se se completa correctamente, devolve `true`; se se pecha ou se interrompe, devolve `false`. Pódense pasar unha pregunta xa existente e un contedor específico para a ventá emerxente.
- Para a integración incrustada, usa `const unmount = mount(dom, onDone)` e chama a `unmount()` ao abandonar a páxina.
- Se só se necesita a integración incrustada, tamén se pode usar a exportación predeterminada `Captcha(dom, load, submit, onDone?, challenge?)`, pasando as funcións de obtención e envío segundo a súa posición.
- Se se pasa un `challenge` xa descodificado, pódese omitir a primeira obtención da pregunta.

## Demostración local

A demostración carga ficheiros estáticos desde o directorio `/captcha/` do sitio e executa nun Web Worker o código Rust compartido co servidor. A disposición, o debuxo de partículas, a codificación WebP da animación e a verificación por selección realízanse integramente no navegador, sen necesidade de integrar interfaces de negocio.

Cada integración, incrustada ou en ventá emerxente, conserva a pregunta actual. Actualizar substitúe a pregunta anterior; unha resposta incorrecta ou a expiración xeran unha nova. Pechar a ventá emerxente ou desmontar o compoñente interrompe o Worker correspondente.

Para actualizar a demostración, executa `./wasm.sh` e `bun tests/wasm.js` no directorio `captcha_verify` e copia xuntos `captcha_verify.js` e `captcha_verify_bg.wasm` de `npm/` ao directorio `public/captcha/` do sitio.

Na integración definitiva, o servidor xera as preguntas e as respostas de verificación, e o navegador reproduce directamente as animacións recibidas. O compoñente só converte as coordenadas da imaxe orixinal segundo a área da pregunta; o zoom ou os cambios de liña non inclúen a barra de pistas nas posicións dos clics.
