# Iruditeka biribila

Exekutu `webc add Avatar`. Kontu-zerrendan edo profil pertsonalean iruditeka erakusten da; irudia erdian moztuta, forma biribilean agertzen da.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` irudia muntatzen du eta desmuntatzeko funtzioa itzultzen du. Irudiaren ondoan ezizen bat badago, testu alternatiboa ez da erakusten.
- Iruditeka-helburik ez dagoenean, ez da muntatu behar. Irudia kargatzeak huts egiten badu, osagaia berez kendu egiten da; ez da lehen letra, irudi-ordezko bat edo irudi hautsi bat erakusten.
- Iruditeka estatikoetarako, esportazio izendatuak erabil daitezke: `avatarClass(dom, cls, alt?)`.
- Diametro lehenetsia 40 pixelekoa da; `--avatar-size` konteaner honetan ezarriz, tamaina aldatu ahal da. Orriari utzitzean, deitu `unmount()` funtzioa.

[Auth](https://webc.site/zh/ui/Auth) kontu-zerrendako avatar-helbide aukeragarriak erabiltzen ditu. Avatarra kontu-lerroaren amaieran kokatzen da. Saioa amaitutako kontuen avatarrek gris-filteroa erabiltzen dute; bestetakoek, berriz, kolore jatorrizkoa gordetzen dute.
