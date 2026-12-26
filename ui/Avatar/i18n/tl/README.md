# Pabilog na avatar

Patakbuhin ang `webc add Avatar`. Ipakita ang avatar sa listahan ng account o sa personal na profile; puputulin ang larawan bilang bilog mula sa gitna.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` mag-mount ng larawan at magbalik ng uninstall function. Kung mayroon nang palayaw sa tabi ng larawan, hayaang walang alternatibong teksto.
- Kung walang address ng avatar, hindi na kailangang mag-mount. Kapag nabigo ang pag-load ng larawan, aalisin ng component ang sarili; hindi ipapakita ang unang letra, placeholder, o sirang larawan.
- Para sa static na avatar, maaaring gamitin ang named export na `avatarClass(dom, cls, alt?)`. Itakda ang `background-image: url('./svg/sunset.svg')` sa `.Avatar.Sunset`, at tawagin ang `avatarClass(host, 'Sunset', 'Mira')`. Ang ibabalik nito ay isa ring uninstall function.
- Ang default na diyametro ay 40 pixel; tatakdaan ang `--avatar-size` sa container upang baguhin ang laki. Kapag umalis na sa pahina, tawagin ang `unmount()`.

Ginagamit ng [Auth](https://webc.site/zh/ui/Auth) ang opsyonal na address ng avatar mula sa listahan ng account. Nasa dulo ng bawat linya ng account ang avatar. Ang avatar ng naka-log out na account ay may grayscale filter, habang ang ibang account ay nananatili sa orihinal na kulay.
