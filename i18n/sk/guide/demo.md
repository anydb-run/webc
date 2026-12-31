# Sprievodca písaním a ladením ukážok

Každá komponenta je v priečinku `ui/<Comp>/demo/` samostatne zabalená a má vlastný náhľad, takže nevyžaduje backendové ani frontendové prepojenie a podporuje viacero jazykov, čo uľahčuje nezávislé ladenie a automatizované overovanie v prehliadači.

## 1. Štandardy písania ukážok (`ui/<Comp>/demo/`)

- Vstupný súbor `demo/_.js` exportuje čistú funkciu `(dom) => unmount`. Pri odinštalovaní použite `$unRoot(wrap, [...])` na vyčistenie komponenty, odberov `i18n` a uzlov DOM.
- Texty ukážok sa zapisujú do `demo/i18n/zh/_.nt` a aktualizujú sa na mieste pomocou `$i18n` (zakazuje sa pevne kódovať reťazce v prirodzenom jazyku; rovnako nie je povolené prenášať súbory `_.nt` z hlavného tela komponenty, ak neexistuje priečinok `demo/i18n/`).
- Pri rozložení všeobecných kontajnerov sa prioritne opätovne používajú prvky z [ui/_demo](../../../ui/_demo/_.js) (napríklad `DemoRow`, `DemoCol` a `DemoMsg`). Špecifické štýly pre ukážku komponenty sa zapisujú do `demo/_.styl`; rozostupy, pozadia či rámiky určené na zobrazovanie sa nesmú spätne pridávať do súboru `_.styl` samotnej komponenty.
- V súbore `demo/_.styl` sa zakazuje používať `@import '../_.styl'` ani `@import` medzi komponentami; ukážková komponenta a jej závislosti sa importujú pomocou JS `import`.
- Na znázornenie hlavných stavov a typických interakcií používajte simulované údaje a vyhýbajte sa opakujúcim sa či zbytočným prvkom:
  - V ukážke sa neopakuje názov komponenty, dlhý úvod ani tlačidlo na prepínanie jazykov „Čínština / Angličtina".
  - Horná lišta ukážkovej stránky už integruje [I18n](../../../ui/I18n/); pri ladení jednej komponenty príkazom `bun dev <Comp>` [dev.js](../../../pkg/cli/src/cmd/dev.js) automaticky pripojí globálny prepínač jazykov v pravom hornom rohu.
  - Komponenty typu modálnych okien (napríklad [Box](../../../ui/Box/)) sa spúšťajú kliknutím na tlačidlo; nesmú sa automaticky zobrazovať pri namontovaní a zakrývať celú stránku.

## 2. Príkazy na lokálne ladenie

- Spustite náhľad celej knižnice ukážok (pri pridávaní alebo úprave komponentov a položiek v `ui/` sa index automaticky prebuduje a obsah sa horúco obnoví):

```sh
bun dev
```

- Spustite izolovaný náhľad jednej komponenty (podporuje HMR a horúce aktualizácie položiek):

```sh
bun dev Copy
```

- V prehliadači vždy prechádzajte na `http://127.0.0.1:3000` (používajte `127.0.0.1`, nie `localhost`).

## 3. Kontrolný zoznam pre overenie v prehliadači

- Overte, že v konzole a sieťových požiadavkách sa nevyskytujú chyby 4xx/5xx ani výnimky skriptov.
- Na stolnej verzii (`1280x800`) aj mobilnej verzii (`390x844`) sa nemá vyskytovať horizontálny posuv ani prekročenie okraja.
- Pri prepnutí medzi rôznymi jazykmi (napríklad čínštinou, angličtinou, japončinou či arabčinou s orientáciou zprava doľava) sa názov ukážky, tlačidlá a texty stavov synchronizovane aktualizujú na mieste.
- Karty, rozbaľovacie výbery, otváranie okien, zatváranie klávesou Esc alebo prekryvom, spätná väzba pri kopírovaní, vyhľadávanie a filtrovanie aj navigácia klávesnicou musia fungovať správne.
- Okraje zoznamov kariet, vstupných polí, kódových blokov a ikonových tlačidiel musia byť zarovnané a text sa nesmie stláčať ani presúvať na nový riadok.
