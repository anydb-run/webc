# Menú de ligazóns externas da barra superior

Reúne a plataforma de aloxamento de código, as contas de redes sociais ou outras ligazóns externas nun único botón. Cada ligazón ábrese nunha pestana nova; tamén podes copiar a dirección mediante o menú contextual do navegador.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` mostra as ligazóns na orde proporcionada. Cada elemento debe ser `[clave, dirección]`; introduce enderezos HTTP ou HTTPS fiables.
- Se a lista está baleira, o botón non se mostra. Se só hai un elemento, premer no ícono ábrese directamente a ligazón. Se hai varios, preme no botón ou usa as teclas de dirección arriba/abaixo para abrir o menú; selecciona unha opción coas teclas de dirección e ábrea con Enter. Premer en Esc pecha o menú e devolve o foco ao botón.
- `github` e `atomgit` inclúen ícones e o nome da plataforma. Para as demais claves, móstranse por defecto un ícono de cadea e o nome da clave. O nome da clave tamén é o nome da clase CSS da ligazón; podes establecer `--link-icon: url('./svg/bsky.svg')` mediante `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Podes chamar `init(nome do menú, lista de nomes das ligazóns)` desde a función de retorno de chamada `$i18n` para actualizar os nomes mantendo a orde orixinal e o foco. Se omites a lista de nomes, úsanse os nomes predeterminados. Se só hai unha ligazón, o primeiro elemento da lista úsase como nome do botón.
- `unmount()` pecha o menú e elimina os nós e os escoitadores; podes chamalo repetidamente.
