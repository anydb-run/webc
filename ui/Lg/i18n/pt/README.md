# Materiais base e tokens de design de vidro líquido

Fornece tokens unificados de variáveis CSS visuais e de layout em `:root` para todo o site, além da classe `.Lg` de superfície de vidro líquido semitransparente, permitindo ao host sobrescrever variáveis para personalizar tema e largura da página com um único ajuste.

## Pontos-chave de integração

No ponto de entrada do componente que utiliza o material de vidro, importe `./ui/Lg/_.js`. Adicione diretamente a classe `Lg` ao contêiner ou referencie as variáveis a seguir nos estilos do componente. A sobreposição do tema deve ser aplicada ao contêiner correspondente, sem necessidade de registrar callbacks em JavaScript.

## Exemplos de uso

```js
const panel = $div('Lg')
```

## Ícones genéricos

Use `mask-image` para referenciar `--ico-chevron` (seta em zigue-zague), `--ico-check` (marca de verificação) ou `--ico-clear` (ícone circular de limpeza), utilizando `currentColor` para acompanhar a cor do texto. A seta em zigue-zague aponta para a direita por padrão. Defina `scale var(--ico-forward-x) 1` para indicar avançar e `scale var(--ico-back-x) 1` para indicar retroceder. A direção segue o contêiner mais próximo com `dir="rtl"` ou `dir="ltr"`.

## Variáveis e estilos integrados

- Tokens de cor: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Superfícies em gradiente e textura de títulos: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, além dos gradientes reutilizáveis definidos de forma unificada: `--bg-ctl` (superfície de vidro para botões/seletores), `--bg-err` (vermelho de alerta), `--bg-hint` (tom claro da cor do tema), `--bg-lift`/`--bg-lift-hot` (superfície elevada em tom claro e estado de hover), `--bg-code` (fundo de código); os componentes referenciam diretamente via `var(--bg-*)`, sem mais definirem gradientes de fallback individuais
- Tokens de layout e ritmo: `--w-max` (largura máxima global do contêiner, padrão `1360px`), `--pad-x` (`24px` em desktop / `16px` em mobile), `--sp-sec` (espaçamento superior dos títulos de seção `16px` / `14px` em mobile), `--nav-top` (deslocamento superior da sidebar fixa `68px`, estado recolhido `:root.NavHide` muda automaticamente para `16px`)
- `.Lg` oferece um fundo de vidro fosco semitransparente, borda fina e um destaque superior.
- `.LgPanel` fornece a borda, a sombra e a restrição de tamanho da viewport para a camada flutuante suspensa. `.LgOption` utiliza Flex para alinhar o nome da opção e o texto auxiliar em colunas separadas.
- `.LgEllipsis` exibe texto de linha única que ultrapassa a largura disponível como reticências. Quando colocado dentro de um contêiner Flex aninhado, defina `min-width: 0` no pai que precisa encolher.
