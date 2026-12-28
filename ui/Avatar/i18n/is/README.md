# Hringlaga notendamynd

Keyrðu `webc add Avatar`. Notendamyndin birtist á reikningslista eða persónusíðu og myndin er skoruð í hring með miðju sem viðmið.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` festir myndina og skilar afmáarafalli. Ef gull er þegar fyrir við myndina er staðgagnatextinn sleppt.
- Ef engin slóð á notendamynd er fyrir liggur þarf ekki að festa. Ef myndin tekst ekki að hlaða fjarlægir íhluturinn sjálfur sig án þess að sýna upphafsstaf, staðgagnamynd eða brotna mynd.
- Fyrir kyrrstæðar notendamyndir má nota nafngreint útflutning `avatarClass(dom, cls, alt?)`. Stilltu `background-image: url('./svg/sunset.svg')` á `.Avatar.Sunset` og kallaðu `avatarClass(host, 'Sunset', 'Mira')`. Afmáarafall er einnig skilað.
- Sjálfgefinn þvermál er 40 pixlar. Stærðina má stilla með því að setja `--avatar-size` á innihaldskassann. Þegar farið er af síðunni skal kalla `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) notar valfrjálsa slóð á notendamynd úr reikningslistanum. Notendamyndin er í enda reikningslínunnar. Notendamyndir reikninga sem skráðir hafa verið út eru með gráskálunarsía en myndir annarra reikninga eru sýndar í upprunalegum litum.
