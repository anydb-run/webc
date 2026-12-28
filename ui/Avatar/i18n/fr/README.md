# Avatar circulaire

Exécutez `webc add Avatar`. L'avatar s'affiche dans la liste des comptes ou le profil, l'image étant recadrée en cercle à partir du centre.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` attache l'image et renvoie une fonction de désinstallation. Le texte alternatif est omis si un pseudonyme figure déjà à côté de l'image.
- Aucun attachement n'est nécessaire en l'absence d'URL d'avatar. En cas d'échec du chargement de l'image, le composant se supprime automatiquement, sans afficher la première lettre, une image de substitution ou une icône d'image manquante.
- Pour les avatars statiques, utilisez l'exportation nommée `avatarClass(dom, cls, alt?)`. Définissez `background-image: url('./svg/sunset.svg')` sur `.Avatar.Sunset`, puis appelez `avatarClass(host, 'Sunset', 'Mira')`. La valeur renvoyée est également une fonction de désinstallation.
- Le diamètre par défaut est de 40 pixels. Utilisez `--avatar-size` sur le conteneur pour ajuster la taille. Appelez `unmount()` lors de la sortie de la page.

[Auth](https://webc.site/zh/ui/Auth) utilise l'URL d'avatar optionnelle de la liste des comptes. L'avatar se trouve à la fin de la ligne du compte. L'avatar des comptes déconnectés est traité avec un filtre de niveaux de gris, tandis que celui des autres comptes conserve ses couleurs d'origine.
