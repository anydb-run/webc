# Caixa de entrada com rótulo flutuante de vidro líquido

Caixa de entrada com rótulo flutuante implementada apenas em CSS: quando não há conteúdo, o rótulo fica centralizado e serve como placeholder; ao receber foco ou quando já há conteúdo, ele encolhe suavemente e sobe para o topo como rótulo superior. Também exporta uma função de montagem leve que atualiza o rótulo e a dica no próprio local ao trocar de idioma, sem perder o conteúdo digitado nem o foco.

## Pontos-chave de integração

A montagem requer apenas o contêiner. Por padrão, é gerada uma caixa de texto vazia. `init(label, hint?)` define de uma só vez o rótulo flutuante e a dica de foco; o valor inserido, a obrigatoriedade e o estado de desativação são controlados diretamente pelo campo de entrada nativo. Chame `unmount()` antes de remover o formulário.

Para senhas, use [InputPassword](https://webc.site/zh/ui/InputPassword); para códigos de verificação, use [InputCode](https://webc.site/zh/ui/InputCode). Tanto a caixa de senha quanto a caixa de código vinculada a uma conta existente retornam `[input, init, unmount]`.

## Exemplo de uso

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

Páginas HTML estáticas também podem declarar diretamente a estrutura abaixo para reutilizar os estilos em CSS puro:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interface e parâmetros

- `Input(dom, val = '', type = 'text', cls = '')`: monta um `<label class="Input">` em `dom` e retorna `[ipt, init, unmount]`
- `ipt`: elemento `<input>` nativo; permite ler e gravar `.value` diretamente ou definir `.disabled = true`
- `init(label, hint?)` atualiza o texto no local, mantendo o conteúdo inserido e o foco. Se a dica for omitida, a dica antiga é limpa, mas os espaços necessários para as transições de estado do CSS são mantidos.
- `unmount()`: desmonta o nó e faz a limpeza

## Classes de estilo e estados

- `.Input`: caixa de entrada flutuante de vidro líquido com altura padrão de `52px`, com posicionamento lógico RTL e halo de foco ao passar o mouse
- `.Input.Sm`: versão compacta com altura de `42px` e cantos arredondados de `10px`, ideal para barras de ferramentas e linhas combinadas de formulário
- `.Input.Mono`: o conteúdo digitado passa a usar a fonte monoespaçada `--font-mono`, enquanto o rótulo mantém a fonte sem serifa padrão
- `.Input.Err`: estado de erro de validação; borda, halo de foco, cursor e rótulo flutuante mudam uniformemente para o vermelho de alerta
- `input:disabled`: exibe automaticamente fundo cinza translúcido e cursor desabilitado no estado desabilitado

## Caixas de entrada combinadas

- `.InputStack` organiza os controles do formulário verticalmente, fazendo com que as mensagens de erro apareçam logo abaixo da caixa de entrada correspondente. O espaçamento pode ser alterado com `--input-gap`.
- `.InputRow` exibe a caixa de entrada lado a lado com controles como o seletor de código de área e o botão de código de verificação, com a caixa de entrada ocupando o espaço restante.
- O `inputAction` é importado por padrão de `Input/action.js` e deve ser usado com [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` retorna `{ input, init, row, button, unmount }`. Passe a classe do ícone do botão e, em seguida, defina o nome de acessibilidade e o comportamento de clique do botão. O alternador de exibição de senha e o seletor de data compartilham essa mesma estrutura.
- Ao adicionar `.InputGroup` a uma linha combinada, a mensagem de erro é exibida abaixo de toda a linha. O código de área, o botão de código de verificação e o alternador de exibição de senha permanecem em seus locais originais.

## Mensagens de erro

Oculte a mensagem antiga durante a digitação. O conteúdo já preenchido é verificado quanto ao formato quando o foco é perdido; campos obrigatórios vazios são sinalizados no envio ou ao chamar `reportValidity()`. Quando vários campos apresentam erros simultaneamente, o foco retorna ao primeiro campo com erro. A mensagem é associada à caixa de entrada por meio de `aria-errormessage`, mantendo o `aria-describedby` já existente.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'O nome de usuário não pode conter @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nome de usuário')
inputRequired(name)
```

- `inputRequired(input)` define o campo como obrigatório. Para caixas de texto comuns sem formato personalizado, também impede que conteúdo puramente em branco seja enviado. Para senhas, os espaços digitados pelo usuário são mantidos.
- `inputValidity(input, message, show?)` atualiza imediatamente a validação nativa e retorna a mensagem exibida no momento. Passe `false` durante a digitação para adiar a exibição; passe `true` em cenários que exigem sinalização imediata, como seleção de arquivo incorreto. Ao mudar de idioma, omita o terceiro parâmetro para manter o estado de exibição. Uma string vazia limpa o erro personalizado, mas a validação nativa de obrigatoriedade e formato continua em vigor.
- `Input` vincula automaticamente as mensagens de dica. Para controles nativos independentes, chame `const unbind = inputFeedback(input)` após a montagem, como no seletor de arquivo de avatar. Chame `unbind()` antes de remover o controle.
- Resultados determinados por múltiplos campos podem ser exibidos com `errorBox('EditError')`, que cria um nó de mensagem em nível de formulário. O formulário insere o texto em caso de falha e o limpa quando o usuário digita novamente ou tenta de novo. Exceções de rede e falhas de salvamento não alteram a validade nativa dos campos.
