# Návod pro tvorbu a ladění dem

Každá komponenta v `ui/<Comp>/demo/` obsahuje samostatný izolovaný náhled bez jakékoli předcházeké backendové vazby, s adaptací na více jazyků, aby byla nezávislá na backendu a usnadňovala samostatné ladění i automatizovanou akceptaci v prohlížeči.

## 1. Standardy tvorby dem (`ui/<Comp>/demo/`)

- Vstupní soubor `demo/_.js` exportuje čistou funkci `(dom) => unmount`; při odinstalaci se pomocí `$unRoot(wrap, [...])` vyčistí komponenta, odběry `i18n` i DOM uzly.
- Texty dem se zapisují do `demo/i18n/zh/_.nt` a místně aktualizují přes `$i18n` (zakázáno je zakódovat řetězce v přirozeném jazyce přímo v kódu; pokud složka `demo/i18n/` neexistuje, nesmí se přes hranice komponenty znovu užívat její vlastní soubor `_.nt`).
- Pro rozložení obecných kontejnerů se přednostně rekoduje [ui/_demo](../../../ui/_demo/_.js) (např. `DemoRow`, `DemoCol`, `DemoMsg`); styly specifické pro daný demo se zapisují do `demo/_.styl`. Je zakázáno zpětně přepisovat prezentní rozteče, pozadí nebo rámečky do souboru `_.styl` samotné komponenty.
- Ve `demo/_.styl` je zakázáno psát `@import '../_.styl'` ani `@import` napříč komponentami; demonstrovaná komponenta i její závislosti se importují přes JS `import`.
- Pro zobrazení klíčových stavů a typických interakcí se používají simulovaná data; vyhnete se opakujícím se a nadbytečným prvkům:
  - V demu se neopakuje název komponenty, dlouhý úvodní text ani tlačítko pro přepínání jazyka „čínština / angličtina"
  - Horní lišta ukázkového webu již integruje [I18n](../../../ui/I18n/); při ladění jedné komponenty přes `bun dev <Comp>` [dev.js](../../../pkg/cli/src/cmd/dev.js) automaticky přidá do pravého horního rohu globální přepínač jazyka
  - Komponenty modálních oken (např. [Box](../../../ui/Box/)) se spouštějí kliknutím na tlačítko; při montování se nesmějí automaticky zobrazit a zakrývat celou stránku

## 2. Příkazy pro lokální ladění

- Spuštění náhledu ukázkového webu celé knihovny (při přidání či úpravě komponent a položek v `ui/` se index automaticky přestaví a provede se horký refresher):

```sh
bun dev
```

- Spuštění izolovaného náhledu jedné komponenty (podporuje HMR i horké aktualizace položek):

```sh
bun dev Copy
```

- V prohlížeči se vždy přistupuje na `http://127.0.0.1:3000` (použijte `127.0.0.1`, nikoli `localhost`).

## 3. Kontrolní seznam pro akceptaci v prohlížeči

- Zkontrolujte, že v konzoli ani v síťových požadavcích se neobjevují chyby 4xx/5xx ani výjimky skriptů.
- Na plošném (`1280x800`) i mobilním (`390x844`) zobrazení se neobjevuje horizontální scrollbarský přetek.
- Při přepínání mezi jazyky (např. čínština / angličtina / japonština / arabština RTL) se tituly dem, popisky tlačítek i texty stavů synchronizovaně aktualizují na místě.
- Karty (tabs), rozevírací výběry, otevírání oken, zavírání přes Esc nebo kliknutí do masky, zpětná vazba při kopírování, vyhledávání, filtrování i klávesnicová navigace reagují správně.
- Okraje seznamů karet, vstupních polí, kódových bloků a ikonových tlačítek jsou zarovnané; text se nevtlačuje do náhlého přelomu.
