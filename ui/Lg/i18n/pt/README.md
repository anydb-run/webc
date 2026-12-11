# Materiais base e tokens de design de vidro líquido

Fornece tokens unificados de variáveis CSS visuais e de layout em `:root` para todo o site, além da classe `.Lg` de superfície de vidro líquido semitransparente, permitindo ao host sobrescrever variáveis para personalizar tema e largura da página com um único ajuste.

## Exemplos de uso

```js
const panel = $div('Lg')
```

## Variáveis e estilos integrados

- Tokens de cor: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Degradês de superfície e textura de cabeçalho: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokens de layout e ritmo: `--w-max` (largura máxima global do contêiner, padrão `1360px`), `--inset-x` (compensação de preenchimento óptico para cápsulas/barras laterais, `21px`), `--pad-x` (`24px` em desktop / `16px` em dispositivos móveis), `--sp-sec` (espaçamento superior dos títulos de seção, `16px` / `14px` em dispositivos móveis), `--nav-top` (deslocamento superior da barra lateral fixa, `68px`; em estado recolhido com `:root.NavHide`, alterna automaticamente para `16px`)
- Classe de estilo `.Lg`: fundo de vidro fosco semitransparente, borda fina e realce interno superior
