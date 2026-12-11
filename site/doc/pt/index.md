# WebC

Componentes web funcionais minimalistas, compilação multilíngue com custo zero em tempo de execução e motor de sites estáticos em HTML + ilhas dinâmicas.

## Design principal

- Acoplamento zero ao framework em tempo de execução: os componentes exportam apenas funções puras `(dom, ...args) => unmount`, controlando diretamente o DOM nativo por meio de primitivas `$` de granularidade fina
- Macro `$i18n` em tempo de compilação: na fase de construção, o conteúdo multilíngue é compilado diretamente em pacotes de idioma fragmentados sob demanda, com espaços numéricos e custo zero de closures dispersas
- Cadeia de distribuição sem dependências: `webc dl` e `webc pub` geram o código-fonte dos componentes sem necessidade de instalação via npm, permitindo importação direta por URLs ESM no navegador ou uso por cópia local
- Prioridade ao estático, com ilhas dinâmicas (SSG + Islands): a documentação principal, a navegação, o catálogo de componentes e as fórmulas em MathML são gerados diretamente como HTML semântico completo durante a construção; busca, troca de idioma, cópia de código e sandboxes de componentes são aprimorados progressivamente por ilhas leves

> [!TIP]
> Execute `bun dev` no terminal para pré-visualizar este site em tempo real em `http://127.0.0.1:3000`, com suporte a atualização ao vivo de `.md`, `.pug` e `.nt`.

## Início rápido

```sh
bun dev
bun site --ext .html --preview
```
