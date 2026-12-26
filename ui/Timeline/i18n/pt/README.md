# Navegação em linha do tempo com cartões de data agrupados por ano

Lista de cartões de data agrupados por ano para listas de artigos de blog e registros de versão; no desktop, exibe-se como barra lateral fixa, mas em telas estreitas (`<= 860px`) degrada para uma lista comum com largura da página, compatível com renderização CSR e hidratação estática SSG.

## Pontos-chave de integração

A linha do tempo utiliza uma lista de grupos como fonte de dados. Após a chamada de `onPick(href, name)`, a aplicação é responsável por lidar com o redirecionamento. `init(title, group_li)` atualiza sincronizadamente o título, os grupos de ano e a contagem total. `setActive(indexOrHref)` atualiza individualmente o item ativo. Para páginas estáticas, basta chamar `timelineHydrate(root)` para assumir a filtragem por tags.

## Exemplo de uso

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Lançamento do motor', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Hidratação progressiva do DOM estático (filtro suspenso de tags montado)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parâmetros e exportações

- `Timeline(dom, onPick = null, extraRender = null)` retorna `[init, setActive, unmount]`.
- `init(title, group_li)` atualiza o título, os grupos e a contagem. Cada grupo é representado por `[ano, lista_de_artigos]`, e cada artigo por `[título, data, link, se_está_selecionado, data_ISO]`. O link assume uma string vazia por padrão, a seleção assume `false` por padrão e, se a data ISO for omitida, o texto da data exibida é utilizado.
- `setActive(indexOrHref)` atualiza o item ativo com base em um índice (a partir de zero) ou no endereço do link. Se `onPick(href, name)` for fornecido, ao clicar em um cartão, o redirecionamento nativo é impedido e a função de callback é acionada. Após o retorno do callback, a aplicação decide se navega ou não.
- `extraRender(act)` recebe o nó da área de operação na primeira montagem, permitindo adicionar botões ou componentes e retornando uma função de limpeza.
- Exportação nomeada `timelineHydrate(root)`: hidrata o menu suspenso `.TagFilter` renderizado diretamente pelo SSR para `ui/TagFilter`, ocultando cartões que não correspondem e anos vazios com base no `data-tag` do cartão. Retorna uma função de desmontagem.
