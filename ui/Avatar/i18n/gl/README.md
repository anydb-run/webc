# Avatares circulares

Executa `webc add Avatar`. Amosa o avatar na lista de contas ou no perfil; a imaxe recórtase en círculo desde o centro.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` monta a imaxe e devolve unha función de desmontaxe. Se xa hai un alcume xunto á imaxe, omítese o texto alternativo.
- Se non hai unha URL do avatar, non é necesario montalo. Se a carga da imaxe falla, o compoñente elimínase por si só, sen mostrar a inicial, unha imaxe de marcador nin unha imaxe rota.
- Para avatares estáticos, pódese empregar a exportación nomeada `avatarClass(dom, cls, alt?)`. Establece `background-image: url('./svg/sunset.svg')` en `.Avatar.Sunset` e chama a `avatarClass(host, 'Sunset', 'Mira')`. O valor devolto tamén é unha función de desmontaxe.
- O diámetro predeterminado é de 40 píxeles. Pódese axustar o tamaño establecendo `--avatar-size` no contedor. Ao saír da páxina, chama a `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) utiliza a URL opcional do avatar da lista de contas. O avatar sitúase ao final da liña da conta. Os avatares das contas que pecharon a sesión usan un filtro de tons de gris; as demais contas manteñen as cores orixinais.
