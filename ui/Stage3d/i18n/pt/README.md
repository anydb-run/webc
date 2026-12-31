# Canvas 3D e imagem de reserva estática

Por padrão, inicia a WebGPU diretamente, sem renderizar uma imagem placeholder nem definir tempo limite de espera. Somente em caso de redução de efeitos dinâmicos, indisponibilidade da WebGPU, falha de inicialização ou de renderização, ou perda do dispositivo, o JS monta dinamicamente `<img class="StageFallback">`, removendo-o automaticamente após a recuperação do primeiro quadro.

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

- `fallback_url`: endereço SVG estático de reserva introduzido por meio de `import` no JS. O CSS não utiliza mais `::before` nem `--stage-image`.

- `poseMake()`: cria o estado de animação desta instância.
- `render(device, canvas, pose)`: retorna assincronicamente `[draw, stop, drop]`. Quando um quadro não pode ser submetido, `draw(force, rect)` retorna `false`; `drop()` pode liberar anexos de renderização temporários durante o estado ocioso.
- `animate(host, pose, frame, hide, connect)`: vincula o loop de drive e a entrada, retornando uma função de limpeza. Quando `frame(force, rect, idle)` retorna um valor falso, o quadro atual retorna `SKIP`; quadros ociosos retornam `STOP`; `hide?.()` é usado para redefinir de forma síncrona ao sair da viewport, ocultar a página ou em caso de redução de movimento.
- `companion`: canvas de acompanhamento opcional (por exemplo, [wordmark 3D](../../../Word3d/i18n/zh/README.md)), recebe `(device, host, pose)` e retorna `[sync, release, reset, connect, rest]` (os dois últimos são opcionais). A falha do canvas de acompanhamento não impede a continuidade do canvas principal.
- Na primeira montagem, se a redução de movimento estiver ativada, o componente não solicita o dispositivo e adia a inicialização até que o movimento seja restaurado. Quando o dispositivo não está disponível, a inicialização falha, a renderização lança exceção ou o dispositivo é perdido, a imagem estática é mantida e não há nova tentativa automática.
- Retorna uma função de desmontagem idempotente `unmount()`; desmontar durante a inicialização assíncrona não reinicia o loop.

## Carregar o cenário sob demanda

Na visualização da página inicial, importe `lazyStage` de `Stage3d/lazy.js`. Coloque as importações do desenhador, da malha e dos shaders no módulo do cenário; a exportação padrão é uma função de montagem que recebe o contêiner e retorna uma função de desmontagem. A visualização introduz previamente os estilos de layout estático.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Se o navegador não disponibilizar o WebGPU ou se o usuário ativar a redução de efeitos dinâmicos, exiba apenas a imagem de fallback. Após reativar os efeitos dinâmicos, comece a carregar o cenário. Se a importação falhar, mantenha a imagem de fallback; uma importação concluída após a desmontagem não inicia a animação.
