# Návod k psaní a ladění ukázek

Každá komponenta má v `ui/<Comp>/demo/` samostatný, soběstačný náhled – bez nutnosti žádného backendu ani vícejasličkového přizpůsobení – aby se dala nezávisle ladit a automaticky ověřovat v prohlížeči.

## 1. Standardy psaní ukázek (`ui/<Comp>/demo/`)

- Vstupní soubor `demo/_.js` exportuje čistou funkci `(dom) => unmount`, která při odinstalaci pomocí `$un([...], () => $rm(dom, wrap))` vyčistí komponentu, odběry `i18n` i DOM uzly.
- Texty ukázek se zapisují do `demo/i18n/zh/_.nt` a aktualizují se na místě prostřednictvím `$i18n` (zakázán je hardcodovaný přirozenojazykový řetězec; bez složky `demo/i18n/` nelze ani přesáhnout a znovu použít soubor `_.nt` samotné komponenty).
- Pro rozvržení univerzálních kontejnerů prioritně znovu používejte [ui/_demo](../../ui/_demo/_.js) (např. `DemoRow`, `DemoCol`, `DemoMsg`). Specifické styly ukázky komponenty pište do `demo/_.styl`; mezer, pozadí ani rámečků určených pouze k prezentaci nepřenášejte zpět do `_.styl` samotné komponenty.
- V `demo/_.styl` nepoužívejte `@import '../_.styl'` ani `@import` mezi komponentami; zobrazovanou komponentu a její závislosti importujte pomocí JS `import`.
- Pomocí simulovaných dat ukazujte klíčové stavy a typické interakce; vyhýbejte se redundantním, opakujícím se prvkům:
  - V ukázce neopakujte název komponenty, dlouhé úvodní texty ani tlačítko pro přepínání jazyka 「čínská / anglická」
  - Horní lišta ukázkového webu již integruje [I18n](../../ui/I18n/); při ladění jednotlivé komponenty příkazem `bun dev <Comp>` [dev.js](../../pkg/cli/src/cmd/dev.js) automaticky umístí do pravého horního rohu globální přepínač jazyka.
  - Komponenty typu modálního okna (např. [Box](../../ui/Box/)) se spouštějí kliknutím na tlačítko; při připojení se nesmí automaticky otevřít a zakrýt celou stránku

## 2. Příkazy pro místní ladění

- Spusťte náhled celého ukázkového webu (při přidání nebo úpravě komponent a položek v `ui/` se index automaticky přestaví a provede se horké obnovování):

```sh
bun dev
```

- Spusťte izolovaný náhled jednotlivé komponenty (podpora HMR a horkého obnovování položek):

```sh
bun dev Copy
```

- V prohlížeči vždy přistupujte na `http://127.0.0.1:3000` (používejte `127.0.0.1`, nikoli `localhost`).

## 3. Kontrolní seznam pro prohlížečové ověření

- Zkontrolujte, že v konzoli ani v síťových požadavcích nevyskakují chyby 4xx/5xx ani skriptové výjimky.
- Na plošném rozlišení (`1280x800`) i mobilním (`390x844`) se nemá objevovat vodorovný posuvník ani přelévání obsahu.
- Při přepínání jazyků (např. čínština / angličtina / japonština / arabština RTL) se názvy ukázek, popisky tlačítek i texty stavů aktualizují na místě a synchronně.
- Záložky, rozevírací seznamy, otevírání oken, zavírání klávesou Esc nebo klikem na podklad, zpětná vazba při kopírování, vyhledávání s filtrováním i klávesnicová navigace musí fungovat správně.
- Okraje karet, seznamů, vstupních polí, kódových bloků a ikonových tlačítek musí být zarovnané; text se nesmí stlačovat ani přecházet do dalšího řádku.
