# Logotipo tridimensional sincronizado com o ícone

Compartilha o dispositivo WebGPU, a entrada de ponteiro e o loop de quadros com o ícone principal. A marca nominativa e a descrição são desenhadas traço a traço em sincronia, primeiro com linhas diagonais sobre o esboço bidimensional; o esboço permanece no lugar, o espaçador intermediário e a estrutura tridimensional superior mais alta são erguidos como um esqueleto vazado, e então o preenchimento líquido é injetado lentamente, de forma escalonada. Quando o sólido retorna à posição original, o esboço desaparece gradualmente. Ao passar o cursor ou tocar levemente em qualquer uma das linhas, as duas linhas ondulam juntas no mesmo ponto, e o ícone se inclina junto.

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

No contêiner pai, defina apenas `--hero-aspect` (proporção largura/altura da viewport). O código-fonte SVG da marca nominativa é importado no JS via `?raw`; as cores e a espessura das linhas são passadas pelo parâmetro `theme`, e `--hero-word` não é mais usado. A diagramação do título e da descrição está em [Hero](../../../Hero/i18n/zh/README.md).

- Requisitos dos glifos SVG: todas as letras são unidas da esquerda para a direita em um único caminho, as contraformas acompanham de perto o contorno externo, usam apenas coordenadas absolutas `M/L/H/V/Q/Z` com caminhos fechados, e as faixas horizontais não se sobrepõem. Utilize um gradiente vertical de três cores com paradas em 0%, 55% e 100%; a primeira ocorrência de `<use>` usa `y` para definir a espessura da extrusão e a cor das paredes laterais, a segunda desenha a face frontal da letra, e todas as cores usam hexadecimal de seis dígitos.
- Função síncrona `track(out, pose)`: escreve os deslocamentos definidos em [parâmetros de letra](../../../wgpu/draft/letter.js) e retorna o progresso do [panorama 3D](../../../Text3d/i18n/zh/README.md) (de 0 a 1).
- O [progresso de formação](../../js/form.js) chama por padrão `form(out, t)`, em que `t` é o progresso total de 0 a 1. Para acompanhar a montagem ou desmontagem do ícone, chame as [funções de montagem](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` e `assembly(out, time, paper, face, written = 1)`. `assembly` retorna `FORM`, que pode ser passado diretamente ao panorama para sincronizar a escrita; `written` especifica o momento de conclusão da escrita.
- `HATCH` controla o progresso das linhas diagonais do rascunho, `GAP` e `SPACER` controlam o espaçamento do espaçador e a injeção de fluido da camada intermediária, `FRAME` controla a espessura da estrutura vazia sem diagonais na camada superior, `FILL` controla o nível principal do fluido e `LAYER` controla a distância entre a face da letra e o rascunho. O `CLEARANCE` nos [parâmetros de projeção](../../js/projection.js) apenas aumenta a altura de flutuação do título principal, em unidades de altura de letra.
- `SWEEP` controla a propagação do vinco. `PULL`, `DUST` e `CLOCK` controlam as forças e partículas no lado próximo ao ícone; em repouso, todos retornam a zero.
- A marca nominativa e a descrição tridimensional suportam inicialização paralela e param de enviar atualizações quando os parâmetros se estabilizam; ao desativar os efeitos dinâmicos, sair da viewport ou perder o dispositivo, os glifos ocultos e a descrição completa são restaurados.
