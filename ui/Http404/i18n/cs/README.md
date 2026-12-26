# Komponenta chybové stránky 404

Centrována upozornění na chybu 404 a interaktivní komponenta s malým duchem z tekutého skla; zahrnuje sledování očních bulv, vypouštění rozzuřených laserů a easter egg s výbuchem a znovuzrozením po kliknutí. Umožňuje přímo na místě přepínat cílovou adresu a jazyk pomocí `setHref` a `$i18n`.

## Klíčové body integrace

U statických webů stačí předat adresu domovské stránky. Pokud má aplikace s jednou stránkou převzít operaci návratu, je třeba poskytnout `onHome(href, event)`. Po přepnutí jazyka se zavolá `setHref(next)` a zpětné volání obdrží novou adresu. Při odchodu z chybové stránky se zavolá `unmount()`.

## Příklad použití

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## Parametry a návratové hodnoty

- `dom`: Cílový kontejner pro připojení komponenty
- `home_href`: Adresa odkazu na domovskou stránku, výchozí hodnota `'/'`
- `onHome(href, event)`: Volitelná zpětná vazba pro zachycení kliknutí na tlačítko zpět (často používaná pro přesky pomocí PJAX)
- Návratová hodnota `[setHref, unmount]`: `setHref(next_href)` aktualizuje odkaz tlačítka zpět, `unmount()` odstraní animační smyčku, laserové/kanvové vrstvy a zničí komponentu
