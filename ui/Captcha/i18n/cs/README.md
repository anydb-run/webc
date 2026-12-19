# Výběrová ověřovací otázka s plynoucími body

Podle pokynů výše postupně klikněte na tři tvary v plynoucí mlhovině. Kliknutím na již označené číslo zrušíte aktuální i všechna následná kliknutí. Kliknutím na tlačítko obnovit změníte otázku.

Spusťte `webc add Captcha` pro instalaci komponenty, která zpětným voláním poskytuje otázku i výsledek ověření. Při použití backendu [hix](https://crates.io/crates/hix) spusťte přímo `webc add Captcha.hix`. Viz [Připojení ověřovací otázky](https://webc.site/zh/ui/Captcha.hix).

## Výchozí připojení

Po inicializaci požadavků pro celý web pomocí [api](https://webc.site/zh/ui/api) soubor `Captcha.hix/default.js` automaticky načte otázku, otevře [Box](https://webc.site/zh/ui/Box) a s odpovědí znovu odesle původní požadavek. Stránka už nemusí vytvářet vyskakovací okno ani registrovat funkci pro odeslání.

## Samostatné připojení

Načtení otázky i odeslání jsou povinné operace a každé ověření se inicializuje samostatně.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Návratové hodnoty načtení a ověření

Obě zpětná volání mohou vrátit pole synchronně i asynchronně. Konstanty importujte z `./ui/Captcha/_.js`.

- `load(signal)` vrátí otázku ve tvaru `[seed, round_li, width, height]`. `seed` je identifikátor otázky, který se při odeslání vrátí beze změny; šířka a výška odpovídají rozlišení původního obrázku.
- Každé kolo v `round_li` má tvar `[kind, hint_li, image]`. Pro výběrovou otázku je `kind` nastaveno na `KIND_ICON` (číslo 1). `hint_li` obsahuje SVG bloby seřazené podle pořadí kliknutí, počet kliknutí je `hint_li.length`. `image` je animovaný WebP blob.
- `submit(seed, click_li, signal)` přijímá souřadnice z původního obrázku sloučené podle kol `[[x, y], ...]`. Při úspěchu vraťte `[PASS]`. Když vrátíte `[RETRY]`, komponenta znovu zavolá `load`; když vrátíte `[RETRY, next]`, zobrazí se přímo následující otázka. Formát `next` je stejný jako výstup `load`.
- Při chybě požadavku se vyvolá výjimka; komponenta, která je stále namontovaná, po odpočtu 3 sekund načte novou otázku. Obě zpětná volání přijímají `AbortSignal`, při odmontování se aktuální požadavek zruší.

## Montáž a vyskakovací okno

- `mount(dom, onDone?, challenge?)` vrátí funkci pro odmontování. Po úspěšném ověření se zavolá `onDone()`.
- `open(signal?, challenge?, dom?)` otevře propojené vyskakovací okno. Po úspěchu vrátí `true`, po zavření nebo zrušení `false`. Lze předat již existující otázku i určený kontejner pro okno.
- Při vnoření použijte `const unmount = mount(dom, onDone)` a při opuštění stránky zavolejte `unmount()`.
- Pokud stačí pouze vnoření, lze použít i výchozí export `Captcha(dom, load, submit, onDone?, challenge?)` – funkce pro načtení i odeslání se předávají podle pozice.
- Předáním již dekódované hodnoty `challenge` lze přeskočit první načtení otázky.

## Lokální ukázka

Ukázka načítá statické soubory ze složky `/captcha/` na webu a ve Web Workeru spouští stejný Rustový kód jako server. Rozložení, vykreslování částic, kódování animovaných WebP i ověření kliknutí probíhají v prohlížeči, takže není potřeba připojení k aplikačnímu rozhraní.

Vnořená verze i vyskakovací okno si každá drží aktuální otázku. Obnovení starou otázku nahradí, nesprávná odpověď nebo vypršení platnosti vygeneruje novou. Zavření okna nebo odmontování komponenty ukončí příslušného Workera.

Při aktualizaci ukázky spusťte ve složce `captcha_verify` příkazy `./wasm.sh` a `bun tests/wasm.js` a soubory `captcha_verify.js` i `captcha_verify_bg.wasm` ze složky `npm/` zkopírujte do `public/captcha/` na tomto webu.

Při produktovém nasazení generuje server otázku i kontrolu odpovědi a prohlížeč přímo přehraje přijatou animaci. Komponenta jen přepočítává souřadnice podle oblasti obrázku otázky; při změně měřítka nebo přechodu na nový řádek se ukazovatele nezapočítávají do polohy kliknutí.
