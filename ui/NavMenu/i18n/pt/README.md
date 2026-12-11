# NavMenu Menu de navegação superior responsivo

Em desktop, exibe horizontalmente links de navegação em formato de cápsula de vidro (o item ativo recebe um destaque com contorno duplo `.A`). Com largura de viewport `<= 700px`, ele se recolhe automaticamente para um botão de hambúrguir circular; ao clicar, abre o menu lateral deslizante `ui/Side`. Também suporta listas de links HTML `<a>` com hidratação progressiva para renderização estática.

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

- O estado é compartilhado entre `.NavList > .NavLink` no desktop e `.NavDrawer > .NavLink` no menu deslizante móvel
- O estado ativo `.A` utiliza um efeito de vidro e uma borda dupla de `3px double`
- Suporta renderização prévia com SSG e renderização no cliente via Web
