# Menú de enlaces externos de la barra superior

Agrupa la plataforma de alojamiento de código, las cuentas de redes sociales u otros enlaces externos en un mismo botón. Cada enlace se abre en una pestaña nueva; también puedes copiar la dirección desde el menú contextual del navegador.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` muestra los enlaces en el orden en que se proporcionan. Cada elemento debe ser `[nombre_de_clave, dirección]`. Proporciona únicamente direcciones HTTP o HTTPS de confianza.
- Si la lista está vacía, no se muestra el botón. Con un solo elemento, al hacer clic en el ícono se abre el enlace directamente. Con varios, haz clic en el botón o presiona las teclas de dirección arriba/abajo para desplegar el menú; luego selecciona con las teclas de dirección y presiona Enter para abrirlo. Pulsa Esc para cerrar el menú y devolver el foco al botón.
- `github` y `atomgit` incluyen sus propios íconos y el nombre de la plataforma. Las demás claves muestran por defecto un ícono de cadena y el nombre de la clave. El nombre de la clave también es la clase CSS del enlace; puedes usar `:is(.LinkMenu.bsky, .LinkMenu .bsky)` para establecer `--link-icon: url('./svg/bsky.svg')`.
- Puedes llamar a `init(nombre_del_menu, lista_de_nombres_de_enlaces)` dentro del callback `$i18n` para actualizar los nombres en el mismo orden y conservar el foco. Si se omite la lista de nombres, se utilizan los nombres predeterminados. Con un solo enlace, se usa el primer elemento de la lista como nombre del botón.
- `unmount()` cierra el menú y elimina los nodos y los escuchadores; puede llamarse repetidamente.
