# NavMenu Menu de navegação superior responsivo

No desktop, exibe horizontalmente links de navegação em cápsulas de vidro independentes (reutilizando o `.BtnP` do `Btn`, com a mesma altura e textura do `.BtnC` à direita; o item ativo `.A` é identificado por uma sombra côncava). Com largura de viewport `<= 700px`, colapsa automaticamente em um botão hambúrguer circular; ao clicar, abre a navegação lateral em gaveta `ui/Side`. Também suporta lista de links HTML `<a>` com renderização estática e hidratação progressiva.

## Uso

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Renderização no cliente
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Página inicial', '/zh/', true],
    ['Documentação', '/zh/doc/dev', false],
    ['Componentes', '/zh/ui/', false]
  ],
  document.body
)

// Hidratação progressiva de HTML estático com SSG (mantém as tags <a> para SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Recursos

- No desktop, `.NavList > .NavLink.BtnP` e na gaveta mobile, `.NavDrawer > .NavLink` compartilham o mesmo estado
- No desktop, o estilo dos links vem inteiramente de `.BtnP`, sem moldura extra; a borda esquerda alinha-se com o conteúdo da página `.PageW`, sem necessidade de compensação por margem negativa
- Suporta renderização prévia com SSG e renderização no cliente via Web
