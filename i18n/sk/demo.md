# Sprievodca písaním a ladením ukážok

Každá komponenta má v priečinku `ui/<Comp>/demo/` samostatný izolovaný náhľad, ktorý nevyžaduje žiadny backend ani predchádzajúce kroky a je prispôsobený viacerým jazykom, čo uľahčuje nezávislé ladenie a automatizované overovanie v prehliadači.

## 1. Štandardy písania ukážok (`ui/<Comp>/demo/`)

- Vstupný súbor `demo/_.js` exportuje čistú funkciu `(dom) => unmount`. Pri odinštalovaní sa pomocou `$un([...], () => $rm(dom, wrap))` vyčistia komponenta, odberateľ `i18n` aj uzly DOM.
- Texty ukážok sa zapisujú do `demo/i18n/zh/_.nt` a lokálne sa aktualizujú cez `$i18n` (priame zadávanie reťazcov v prirodzenom jazyku je zakázané; rovnako nie je povolené prenášať súbory `_.nt` z tela komponenty, ak priečink `demo/i18n/` neexistuje).
- Pri rozložení všeobecných kontajnerov sa prednostne opätovne používa [ui/_demo](../../ui/_demo/_.js) (napr. `DemoRow`, `DemoCol`, `DemoMsg`). Štýly špecificke pre ukážku komponenty sa zapisujú do `demo/_.styl`; rozostupy, pozadia ani rámiky určené iba na zobrazovanie sa nesmú spätne pridávať do súboru `_.styl` samotnej komponenty.
- V súbore `demo/_.styl` je zakázané používať `@import '../_.styl'` ani `@import` medzi komponentami; zobrazovaná komponenta a jej závislosti sa importujú cez JS `import`.
- Na znázornenie hlavných stavov a typických interakcií používajte simulované údaje a vyhýbajte sa opakujúcim sa či nadbytočným prvkom:
  - V deme neopakujte názov komponenty, dlhé úvodné texty ani tlačidlo na prepínanie jazyka „čínština / angličtina“
  - Horná lišta ukážkovej stránky už obsahuje integrovaný [I18n](../../ui/I18n/); pri ladení jednej komponenty príkazom `bun dev <Comp>` [dev.js](../../pkg/cli/src/cmd/dev.js) automaticky pripojí globálny prepínač jazykov v pravom hornom rohu.
  - Komponenty typu modálnych okien (napr. [Box](../../ui/Box/)) sa spúšťajú kliknutím na tlačidlo; pri načítaní sa nesmú automaticky zobrazovať a zakrývať celú stránku.

## 2. Príkazy na lokálne ladenie

- Spustite náhľad celej knižnice ukážok (pri pridávaní alebo úprave komponentov a položiek v `ui/` sa index automaticky prebuduje a dôjde k horúcemu obnoveniu):

```sh
bun dev
```

- Spustite izolovaný náhľad jednej komponenty (s podporou HMR a horúceho aktualizovania položiek):

```sh
bun dev Copy
```

- V prehliadači vždy používajte adresu `http://127.0.0.1:3000` (používajte `127.0.0.1`, nie `localhost`).

## 3. Kontrolný zoznam pre overovanie v prehliadači

- Overte, že sa v konzole ani v sieťových požiadavkách nevyskytujú chyby 4xx/5xx ani výnimky skriptov.
- Na stolnom rozlíšení (`1280x800`) aj mobilnom rozlíšení (`390x844`) sa nemá vyskytovať horizontálny posuvník ani prekročenie okraja.
- Pri prepnutí medzi rôznymi jazykmi (napr. čínština / angličtina / japončina / arabčina s orientáciou RTL) sa názov ukážky, tlačidlá a texty stavov musia okamžite a synchronne aktualizovať na mieste.
- Karty, rozbaľovacie výbery, otváranie okien, zatváranie klávesou Esc alebo kliknutím na prekryv, spätná väzba pri kopírovaní, vyhľadávanie a filtrovanie aj navigácia pomocou klávesnice musia fungovať správne.
- Okraje zoznamov kariet, vstupných polí, kódových blokov a ikonových tlačidiel musia byť zarovnané a text sa nesmie stláčať ani presúvať na nový riadok.
