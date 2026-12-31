# Rundes Avatar

Führen Sie `webc add Avatar` aus. Das Avatar wird in der Kontoliste oder im Profil angezeigt; das Bild wird mittig kreisförmig zugeschnitten.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` mountet das Bild und gibt die Unmount-Funktion zurück. Steht neben dem Bild bereits ein Spitzname, wird der Alternativtext weggelassen.
- Ohne Avatar-URL ist kein Mounting erforderlich. Bei einem Ladefehler entfernt die Komponente sich selbst – es werden weder ein Anfangsbuchstabe, noch ein Platzhalterbild noch ein kaputtes Bild angezeigt.
- Für statische Avatare steht die benannte Export-Funktion `avatarClass(dom, cls, alt?)` zur Verfügung. Setzen Sie für `.Avatar.Sunset` `background-image: url('./svg/sunset.svg')` und rufen Sie `avatarClass(host, 'Sunset', 'Mira')` auf. Der Rückgabewert ist ebenfalls eine Unmount-Funktion.
- Der Standard-Durchmesser beträgt 40 Pixel. Die Größe lässt sich über `--avatar-size` am Container anpassen. Rufen Sie beim Verlassen der Seite `unmount()` auf.

[Auth](https://webc.site/zh/ui/Auth) nutzt die optionale Avatar-URL aus der Kontoliste. Das Avatar befindet sich am Ende der Kontenzeile. Avatare abgemeldeter Konten erscheinen mit Graustufenfilter; alle anderen behalten ihre Originalfarben.
