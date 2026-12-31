# Avatar circular

Executa `webc add Avatar`. Mostra l'avatar a la llista de comptes o al perfil; la imatge es retalla en forma circular al centre.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` munta la imatge i retorna una funció de desmuntatge. Si ja hi ha un sobrenom al costat de la imatge, omet el text alternatiu.
- Si no hi ha cap adreça d'avatar, no cal fer cap muntatge. Si la imatge no es carrega, el component s'elimina automàticament, sense mostrar la inicial, cap imatge de marcador de posició ni cap icona d'imatge trencada.
- Per als avatars estàtics, es pot utilitzar l'exportació anomenada `avatarClass(dom, cls, alt?)`. Estableix `background-image: url('./svg/sunset.svg')` per a `.Avatar.Sunset` i crida `avatarClass(host, 'Sunset', 'Mira')`. El valor retornat també és una funció de desmuntatge.
- El diàmetre predeterminat és de 40 píxels; pots ajustar-ne la mida establint `--avatar-size` al contenidor. Quan abandonis la pàgina, crida `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) utilitza l'adreça opcional de l'avatar de la llista de comptes. L'avatar es mostra al final de cada fila de compte. Els avatars dels comptes desconnectats reben un filtre de tons de gris, mentre que els altres comptes conserven els colors originals.
