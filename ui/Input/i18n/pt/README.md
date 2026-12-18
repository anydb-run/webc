# Caixa de entrada com rótulo flutuante de vidro líquido

Caixa de entrada com rótulo flutuante implementada apenas em CSS: quando não há conteúdo, o rótulo fica centralizado e serve como placeholder; ao receber foco ou quando já há conteúdo, ele encolhe suavemente e sobe para o topo como rótulo superior. Também exporta uma função de montagem leve que atualiza o rótulo e a dica no próprio local ao trocar de idioma, sem perder o conteúdo digitado nem o foco.

## Exemplo de uso

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

Páginas HTML estáticas também podem declarar diretamente a estrutura abaixo para reutilizar os estilos em CSS puro:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interface e parâmetros

- `Input(dom, val = '', type = 'text', cls = '')`: monta um `<label class="Input">` em `dom` e retorna `[ipt, set, unmount]`
- `ipt`: elemento `<input>` nativo; permite ler e gravar `.value` diretamente ou definir `.disabled = true`
- `set(label, hint?)`: atualiza no local o texto do rótulo flutuante; ao receber `hint`, atualiza também a dica secundária de foco (quando não informado ou vazio, mantém automaticamente `' '` para acionar a troca de estado do CSS)
- `unmount()`: desmonta o nó e faz a limpeza

## Classes de estilo e estados

- `.Input`: caixa de entrada flutuante de vidro líquido com altura padrão de `52px`, com posicionamento lógico RTL e halo de foco ao passar o mouse
- `.Input.Sm`: versão compacta com altura de `42px` e cantos arredondados de `10px`, ideal para barras de ferramentas e linhas combinadas de formulário
- `.Input.Mono`: o conteúdo digitado passa a usar a fonte monoespaçada `--font-mono`, enquanto o rótulo mantém a fonte sem serifa padrão
- `.Input.Err`: estado de erro de validação; borda, halo de foco, cursor e rótulo flutuante mudam uniformemente para o vermelho de alerta
- `input:disabled`: exibe automaticamente fundo cinza translúcido e cursor desabilitado no estado desabilitado
