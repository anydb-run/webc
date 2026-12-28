# Avatar circular

Ejecuta `webc add Avatar`. Muestra el avatar en la lista de cuentas o en el perfil; la imagen se recorta en círculo desde el centro.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` monta la imagen y devuelve una función para desmontarla. Si ya hay un apodo junto a la imagen, omite el texto alternativo.
- Si no hay una dirección de avatar, no es necesario montarlo. Si la imagen no se carga, el componente se elimina automáticamente, sin mostrar la inicial, una imagen de marcador de posición ni un icono de imagen rota.
- Para avatares estáticos, se puede usar la exportación con nombre `avatarClass(dom, cls, alt?)`. Establece `background-image: url('./svg/sunset.svg')` en `.Avatar.Sunset` y llama a `avatarClass(host, 'Sunset', 'Mira')`. El valor devuelto es también una función de desmontaje.
- El diámetro predeterminado es de 40 píxeles. Puedes ajustar el tamaño estableciendo `--avatar-size` en el contenedor. Al salir de la página, llama a `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) utiliza la dirección de avatar opcional de la lista de cuentas. El avatar se muestra al final de la fila de la cuenta. El avatar de las cuentas cerradas aplica un filtro de escala de grises, mientras que el de las demás cuentas conserva sus colores originales.
