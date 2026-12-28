# Avatar circular

Execute `webc add Avatar`. O avatar é exibido na lista de contas ou no perfil, com a imagem recortada em círculo a partir do centro.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` anexa a imagem e retorna uma função de desanexação. Se já houver um apelido ao lado da imagem, o texto alternativo é omitido.
- Se não houver endereço de avatar, não é necessário anexar. Em caso de falha no carregamento da imagem, o componente se remove por si só, sem exibir a inicial, uma imagem de reserva ou um ícone de imagem quebrada.
- Para avatares estáticos, é possível usar a exportação nomeada `avatarClass(dom, cls, alt?)`. Defina `background-image: url('./svg/sunset.svg')` para `.Avatar.Sunset` e chame `avatarClass(host, 'Sunset', 'Mira')`. O valor retornado também é uma função de desanexação.
- O diâmetro padrão é de 40 pixels. O tamanho pode ser ajustado definindo `--avatar-size` no contêiner. Chame `unmount()` ao sair da página.

[Auth](https://webc.site/zh/ui/Auth) utiliza o endereço de avatar opcional da lista de contas. O avatar fica no final da linha da conta. O avatar de contas deslogadas recebe um filtro de tons de cinza, enquanto o de outras contas permanece em cores originais.
