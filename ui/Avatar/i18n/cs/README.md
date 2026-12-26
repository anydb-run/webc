# Kulaté avatary

Spusťte `webc add Avatar`. Avatar se zobrazí v seznamu účtů nebo v profilu, obrázek se ořezá do kruhu podle středu.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` namontuje obrázek a vrátí funkci pro odmontování. Pokud je vedle obrázku již přezdívka, alternativní text se vynechá.
- Pokud není uvedena adresa avataru, není třeba ho montovat. Při selhání načtení obrázku se komponenta sama odstraní a nezobrazí se ani iniciála, náhradní obrázek ani poškozený obrázek.
- Pro statické avatary lze použít pojmenovaný export `avatarClass(dom, cls, alt?)`. Nastavte pro `.Avatar.Sunset` hodnotu `background-image: url('./svg/sunset.svg')` a zavolejte `avatarClass(host, 'Sunset', 'Mira')`. Vracená hodnota je opět funkce pro odmontování.
- Výchozí průměr je 40 pixelů, velikost lze upravit nastavením `--avatar-size` na kontejneru. Po opuštění stránky zavolejte `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) využívá volitelnou adresu avataru ze seznamu účtů. Avatar se nachází na konci řádku účtu. Avatar odhlášeného účtu je upraven šedivým filtrem, ostatní účty si zachovávají původní barvy.
