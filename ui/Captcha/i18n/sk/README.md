# Výberový overovací kód s pohybujúcimi sa bodmi

Postupne kliknite na tri tvary v pohybujúcej sa hmlovine podľa poradí ukazaných vyššie. Kliknutím na označené číslo zrušíte dané aj všetky nasledujúce kliknutia. Kliknutím na tlačidlo obnoviť zmeníte úlohu.

Spustite `webc add Captcha` a nainštalujte komponent. Úlohu a výsledok overenia poskytujte prostredníctvom spätných volaní. Ak používate backend [hix](https://crates.io/crates/hix), priamo spustite `webc add Captcha.hix`. Viac informácií nájdete v časti [Pripojenie overovacieho kódu](https://webc.site/zh/ui/Captcha.hix).

## Predvolené pripojenie

Po inicializácii všetkých požiadaviek na webovej stránke pomocou [api](https://webc.site/zh/ui/api) komponent `Captcha.hix/default.js` automaticky načíta úlohu, otvorí [Box](https://webc.site/zh/ui/Box) a pomocou odpovede znovu odošle pôvodnú požiadavku. Stránka už nemusí vytvárať vyskakovacie okná ani registrovať funkciu odosielania.

## Nezávislé pripojenie

Načítanie úlohy aj jej odoslanie sú povinné operácie. Každé overenie sa inicializuje nezávisle.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Návratové hodnoty načítania a overenia

Obe spätné volania môžu priamo vrátiť pole alebo ho asynchrónne vrátiť. Konštanty importujte z `./ui/Captcha/_.js`.

- `load(signal)` vráti úlohu v tvare `[seed, round_li, width, height]`. `seed` je identifikátor úlohy, ktorý sa pri odoslaní bez zmeny prepošle; šírka a výška zodpovedajú pôvodným pixelom obrázka.
- Každé kolo v `round_li` má tvar `[kind, hint_li, image]`. Pri úlohách s klikaním je `kind` rovné `KIND_ICON` (číslo 1). `hint_li` obsahuje SVG bloby zoradené podľa poradia kliknutí a počet kliknutí sa rovná `hint_li.length`. `image` je animovaný blob vo formáte WebP.
- `submit(seed, click_li, signal)` prijíma súradnice z pôvodného obrázka zlúčené podľa jednotlivých kôl `[[x, y], ...]`. Pri úspechu vráťte `[PASS]`. Ak vráti `[RETRY]`, komponent znova zavolá `load`. Ak vráti `[RETRY, next]`, zobrazí sa priamo nasledujúca úloha. `next` musí mať rovnaký formát ako návratová hodnota `load`.
- Pri výnimke v žiadosti sa vyvolá chyba a komponent, ktorý je stále namontovaný, odpočítava 3 sekundy, kým nepodá novú žiadosť. Obe spätné volania prijímajú `AbortSignal` a pri odmontovaní sa aktuálna žiadosť ukončí.

## Namontovanie a vyskakovacie okno

- `mount(dom, onDone?, challenge?)` vráti funkciu na odmontovanie. Po úspešnom vyriešení sa zavolá `onDone()`.
- `open(signal?, challenge?, dom?)` otvorí naviazané vyskakovacie okno; po úspešnom vyriešení vráti `true`, po zatvorení alebo ukončení vráti `false`. Možno doň odovzdať existujúcu otázku a určený kontajner vyskakovacieho okna.
- Pri vkladaní do stránky použite `const unmount = mount(dom, onDone)` a pri opustení stránky zavolajte `unmount()`.
- Ak stačí len vkladanie, možno použiť aj predvolený export `Captcha(dom, load, submit, onDone?, challenge?)` a funkcie na získanie otázky aj odoslanie odpovede odovzdať rovnako podľa pozície.
- Odovzdaním už dešifrovaného `challenge` možno preskočiť prvé získanie otázky.

## Lokálna ukážka

Ukážka načíta statické súbory z adresára `/captcha/` na webovej lokalite a v Web Workeri spúšťa Rust kód, ktorý zdieľa so serverom. Rozloženie, kreslenie častíc, kódovanie animácií do formátu WebP aj overenie bodovej výberovej kontroly sa vykonávajú v prehliadači, bez potreby napojenia na obchodné rozhranie.

Vložená verzia aj vyskakovacie okno si každé drží aktuálnu otázku. Obnovenie stránky starú otázku nahradí, nesprávna odpoveď alebo vyprchanie platnosti vygeneruje novú. Zatvorenie vyskakovacieho okna alebo odmontovanie komponentu ukončí príslušný Worker.

Pri aktualizácii ukážky spustite v adresári `captcha_verify` príkazy `./wasm.sh` a `bun tests/wasm.js` a súbory `captcha_verify.js` a `captcha_verify_bg.wasm` z priečinka `npm/` spolu skopírujte do adresára `public/captcha/` na tejto lokalite.

Pri produkčnom napojení server generuje otázky a overuje odpovede, prehliadač priamo prehráva prijatú animáciu. Komponent iba podľa oblasti otázky v obrázku prepočítava súradnice pôvodného obrázka; zmena mierky ani zalomenie riadkov nespôsobia, že by sa ukazovateľ podnety zarátal do polohy kliknutia.
