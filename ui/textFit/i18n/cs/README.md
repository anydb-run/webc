# Adaptace velikosti písma textu

Pomocí měření na offscreen plátně a dynamického programování pro lámaní řádků automaticky vypočítá nejvyváženější velikost písma přizpůsobenou šířce kontejneru, aniž by docházelo k reflowu DOM.

## Klíčové body integrace

Výchozí export `textFit(el, min_size = 16, max_size = 26, prop = '', max_lines = 4)`. Vrací `[sync, stop]`. Je-li zadán `prop`, zapisuje do zadané CSS proměnné (např. `'--hero-size'`); je-li vynechan, zapisuje přímo do `fontSize`.

Komponenta při namontování provede výpočet a znovu použije `watchLayout` ze souboru `dom/resize.js`, který současně sleduje `ResizeObserver`, `document.fonts.ready` a `loadingdone`; po změně textu nebo jazyka se pro aktualizaci zavolá `sync()`. Aktualizace se přeskočí, pokud je obsah prázdný nebo má kontejner šířku `0`. Volání `stop()` ukončí sledování a odstraní napsané inline styly nebo proměnné.

Čistě algorithmický vstupní bod `ui/textFit/fit.js` nezávisí na DOM, lze ho importovat samostatně a opětovně využít při testech nebo v době buildu.

## Příklad použití

```js
const [sync, stop] = textFit(brief_el, 16, 26, '--hero-size')
// Ruční spuštění po změně textu
sync()
// Uklizení při odpojení
stop()
```

## Parametry a návratové hodnoty

- `el`: textový prvek, pro který má být velikost písma adaptivní
- `min_size = 16`: minimální velikost písma (px)
- `max_size = 26`: maximální velikost písma (px)
- `prop = ''`: název cílové CSS proměnné; je-li prázdný, zapíše se do `el.style.fontSize`
- `max_lines = 4`: maximální povolený počet řádků
- Návrat `[sync, stop]`: funkce pro ruční přepočet a idempotentní funkce pro úklid
