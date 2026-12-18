# Materiais base e tokens de design de vidro líquido

Fornece tokens unificados de variáveis CSS visuais e de layout em `:root` para todo o site, além da classe `.Lg` de superfície de vidro líquido semitransparente, permitindo ao host sobrescrever variáveis para personalizar tema e largura da página com um único ajuste.

## Exemplos de uso

```js
const panel = $div('Lg')
```

## Variáveis e estilos integrados

- Tokens de cor: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Superfícies em gradiente e textura de títulos: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, além dos gradientes reutilizáveis definidos de forma unificada: `--bg-ctl` (superfície de vidro para botões/seletores), `--bg-err` (vermelho de alerta), `--bg-hint` (tom claro da cor do tema), `--bg-lift`/`--bg-lift-hot` (superfície elevada em tom claro e estado de hover), `--bg-code` (fundo de código); os componentes referenciam diretamente via `var(--bg-*)`, sem mais definirem gradientes de fallback individuais
- Tokens de layout e ritmo: `--w-max` (largura máxima global do contêiner, padrão `1360px`), `--pad-x` (`24px` em desktop / `16px` em mobile), `--sp-sec` (espaçamento superior dos títulos de seção `16px` / `14px` em mobile), `--nav-top` (deslocamento superior da sidebar fixa `68px`, estado recolhido `:root.NavHide` muda automaticamente para `16px`)
- Classe de estilo `.Lg`: fundo de vidro fosco semitransparente, borda fina e realce interno superior
