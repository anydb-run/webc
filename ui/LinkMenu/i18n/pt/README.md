# Menu de links externos da barra superior

Coloque plataformas de hospedagem de código, contas de redes sociais ou outros links externos em um mesmo botão. Cada link abre em uma nova aba, e também é possível copiar o endereço pelo menu de contexto do navegador.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` exibe os links na ordem em que são passados. Cada item é `[nome da chave, endereço]`; passe endereços HTTP ou HTTPS confiáveis.
- Uma lista vazia não exibe o botão. Com apenas um item, clicar no ícone abre o link diretamente. Com vários itens, clique no botão ou pressione as setas para cima/baixo para expandir o menu, depois use as setas para selecionar e pressione Enter para abrir. Pressione Esc para recolher e devolver o foco ao botão.
- `github` e `atomgit` já vêm com ícone e nome da plataforma. Outras chaves exibem por padrão o ícone de corrente e o nome da chave. O nome da chave também é a classe CSS do link; use `:is(.LinkMenu.bsky, .LinkMenu .bsky)` para definir `--link-icon: url('./svg/bsky.svg')`.
- É possível chamar `init(nome do menu, lista de nomes dos links)` no callback de `$i18n`, para atualizar os nomes na ordem original e manter o foco. Se a lista de nomes for omitida, use os nomes padrão. Com um único link, use o primeiro item da lista como nome do botão.
- `unmount()` recolhe o menu, remove o nó e os listeners; pode ser chamado repetidamente.
