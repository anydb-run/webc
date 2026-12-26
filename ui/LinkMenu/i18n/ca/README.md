# Menú d'enllaços externs de la barra superior

Agrupa la plataforma d'allotjament del codi, els comptes de xarxes socials o altres enllaços externs en un únic botó. Cada enllaç s'obre en una pestanya nova; també es pot copiar l'adreça amb el menú contextual del navegador.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` mostra els enllaços en l'ordre introduïda. Cada element ha de tenir la forma `[nom_clau, adreça]`; introduïu adreces HTTP o HTTPS fiables.
- Si la llista és buida, no es mostra cap botó. Si només hi ha un element, en fer clic a la icona s'obre l'enllaç directament. Si n'hi ha diversos, feu clic al botó o premeu les fletxes amunt i avall per desplegar el menú, després trieu amb les fletxes i premeu Retorn per obrir-lo. Premeu Esc per plegar-lo i tornar el focus al botó.
- `github` i `atomgit` inclouen una icona i el nom de la plataforma. Les altres tecles mostren per defecte una icona d'escenari i el nom de la clau. El nom de la clau també funciona com a nom de classe CSS de l'enllaç; podeu establir `--link-icon: url('./svg/bsky.svg')` mitjançant `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Dins del callback `$i18n` podeu cridar `init(nom_del_menu, llista_de_noms)` per actualitzar els noms en l'ordre original i conservar el focus. Si s'omet la llista de noms, s'utilitzen els noms predeterminats. Amb un sol enllaç, el primer element de la llista fa de nom del botó.
- `unmount()` plega el menú i elimina els nodes i els escoltadors; es pot cridar repetidament.
