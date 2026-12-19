# Captcha de seleção por traço de luz

Seguindo a ordem indicada acima, clique sequencialmente em três formas dentro da nebulosa em movimento. Clicar em um número já marcado desfaz esse clique e todos os seguintes; clicar no botão de atualização troca a questão.

Execute `webc add Captcha` para instalar o componente e fornecer as questões e os resultados da verificação por meio de callbacks. Ao usar o backend [hix](https://crates.io/crates/hix), execute diretamente `webc add Captcha.hix`. Consulte [Integração do Captcha](https://webc.site/zh/ui/Captcha.hix).

## Integração padrão

Após inicializar as requisições de todo o site usando [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` buscará automaticamente uma questão, abrirá o [Box](https://webc.site/zh/ui/Box) e tentará novamente a requisição original com a resposta. A página não precisará mais criar janelas pop-up nem registrar funções de envio.

## Integração independente

Buscar a questão e enviá-la são operações obrigatórias; cada verificação é inicializada de forma independente.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Valores de retorno de busca e verificação

Ambos os callbacks podem retornar diretamente um array ou retornar assincronamente o mesmo array. As constantes devem ser importadas de `./ui/Captcha/_.js`.

- `load(signal)` retorna uma questão na forma `[seed, round_li, width, height]`. `seed` é o identificador da questão, retornado exatamente como está no envio; a largura e a altura correspondem aos pixels da imagem original.
- Cada rodada em `round_li` é `[kind, hint_li, image]`. A `kind` da questão de seleção é `KIND_ICON` (número 1). `hint_li` contém, em ordem de clique, os SVG Blobs, e o número de cliques é `hint_li.length`. `image` é o Blob WebP da animação.
- `submit(seed, click_li, signal)` recebe as coordenadas da imagem original, mescladas por rodada, na forma `[[x, y], ...]`. Retorne `[PASS]` para aprovação. Ao retornar `[RETRY]` por resposta incorreta, o componente chama `load` novamente; ao retornar `[RETRY, next]`, exibe diretamente a próxima questão. `next` tem o mesmo formato de retorno de `load`.
- Em caso de erro na requisição, uma exceção é lançada; o componente ainda montado aguarda 3 segundos antes de buscar uma nova questão. Ambos os callbacks recebem um `AbortSignal` e interrompem a requisição em andamento ao serem desmontados.

## Montagem e janelas pop-up

- `mount(dom, onDone?, challenge?)` retorna uma função de desmontagem. Após a conclusão, `onDone()` é chamado.
- `open(signal?, challenge?, dom?)` abre a janela pop-up vinculada e retorna `true` após a conclusão; retorna `false` se for fechada ou interrompida. É possível passar uma questão já existente e um contêiner específico para a janela pop-up.
- Para incorporação, use `const unmount = mount(dom, onDone)` e, ao sair da página, chame `unmount()`.
- Se for necessária apenas a incorporação, também é possível usar a exportação padrão `Captcha(dom, load, submit, onDone?, challenge?)`, passando as funções de busca e envio na ordem correspondente.
- Passar um `challenge` já decodificado permite pular a primeira busca de questão.

## Demonstração local

A demonstração carrega arquivos estáticos do diretório `/captcha/` do site e executa, dentro de um Web Worker, o mesmo código Rust compartilhado com o servidor. O layout, o desenho das partículas, a codificação da animação WebP e a verificação por seleção são realizados inteiramente no navegador, sem necessidade de integração com interfaces de negócio.

Cada modo — incorporação e janela pop-up — mantém sua própria questão atual. Atualizar substitui a questão anterior; respostas incorretas ou expiração geram uma nova questão. Fechar a janela pop-up ou desmontar o componente encerra o Worker correspondente.

Ao atualizar a demonstração, execute `./wasm.sh` e `bun tests/wasm.js` no diretório `captcha_verify` e copie `captcha_verify.js` e `captcha_verify_bg.wasm` de `npm/` para `public/captcha/` do site.

Na integração oficial, o servidor gera a questão e a resposta de verificação, e o navegador reproduz diretamente a animação recebida. O componente apenas converte as coordenadas da imagem original com base na área da imagem da questão; redimensionamento ou quebra de linha não incluem a barra de dicas na posição do clique.
