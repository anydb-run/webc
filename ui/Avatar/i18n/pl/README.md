# Okrągłe awatary

Uruchom `webc add Avatar`. Awatar jest wyświetlany na liście kont lub w profilu, a obraz jest przycinany do kształtu koła względem środka.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` montuje obraz i zwraca funkcję odmontowującą. Jeśli obok obrazu znajduje się już pseudonim, tekst zastępczy jest pomijany.
- Jeśli adres awatara nie jest podany, nie ma potrzeby montowania. W przypadku niepowodzenia ładowania obrazu komponent jest automatycznie usuwany — nie wyświetla się ani pierwsza litera, ani obrazek zastępczy, ani uszkodzony obraz.
- Do statycznych awatarów można użyć eksportu o nazwie `avatarClass(dom, cls, alt?)`. Ustaw `background-image: url('./svg/sunset.svg')` dla `.Avatar.Sunset`, a następnie wywołaj `avatarClass(host, 'Sunset', 'Mira')`. Wartością zwracaną jest również funkcja odmontowująca.
- Domyślna średnica wynosi 40 pikseli; można ją dostosować, ustawiając `--avatar-size` na kontenerze. Po opuszczeniu strony wywołaj `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) wykorzystuje opcjonalne adresy awatarów z listy kont. Awatar znajduje się na końcu wiersza z kontem. Awatary kont, z których wylogowano się, są poddawane filtrowi szarości, podczas gdy pozostałe konta zachowują oryginalne kolory.
