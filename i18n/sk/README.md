# webc

Systém funkčných komponentov bez frameworku a stavebný nástrojový reťazec pre Web aj Lynx.

Každý komponent sa ukladá do samostatného priečinka so zdrojovým kódom, štýlmi, viacjazyčnými položkami a vstupným bodom predhľadu; fáza zostavovania podporuje výstup natívnych ESM produktov bez závislostí od npm, ktoré je možné priamo stiahnuť a upraviť, alebo importovať cez online URL.

Využíva [oxc-parser](https://www.npmjs.com/package/oxc-parser) na prepis volaní `$i18n` do prístupu k jazykovému balíku podľa pozície indexu v štádiu kompilácie; pri prepnutí jazyka sa text rozhrania obnoví na mieste bez obnovenia stránky.

V fáze vývoja sa položky načítavajú podľa komponentu na požiadanie s podporou horúceho aktualizovania; nezávislé publikačné balíky načítavajú príslušné jazyky podľa komponentu na požiadanie; zostavenie celého webu spája jazyky do súborov s obsahovým hashom, s možným nahraním do objektového úložiska alebo zápisom do lokálneho priečinka.

## Inštalácia

Globálna inštalácia nástroja riadiceho radka (vyžaduje predchádzajúcu inštaláciu [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Použitie

Vytvorenie komponentu, spustenie predhľadu ukážkového webu, dvojkrokové zostavenie nezávislého balíka komponentu a stiahnutie do cieľového projektu:

```sh
# Vytvorenie novej kostry komponentu
webc new Alert

# Spustenie predhľadu ukážkového webu s všetkými komponentami
webc dev

# Spustenie izolovaného ladenia jednotlivého komponentu (voliteľné zapnutie Lynx ladenia)
webc dev Copy --lynx

# Prvý krok: zostavenie stiahnutiteľného čitateľného komponentu bez závislostí od npm do dist/dl
webc dl

# Druhy krok: zostavenie dvojvrstvového balíka s online URL odkazom a npm publikáciou z dist/dl do dist/pub
webc pub

# Stiahnutie komponentu a jeho závislostí bez npm z CDN alebo lokálneho priečinka do src/ui (bez zmeny package.json)
webc add Copy Toast -o src/ui

# Zostavenie produkčných zdrojov celého webu a jazykových balíkov s obsahovým hashom
webc build --target all
```

Je možné aj priamo importovať výsledky druhého kroku zostavenia cez online URL v prehliadači alebo vo front-end kóde:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Štruktúra balíkov

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): nástroj riadiceho radka, integruje kôstku, ladenie, preklad, dvojkrokové zostavenie, stiahnutie bez npm a proces balenia celého webu
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): kompilátor abstraktného syntaktického stromu `$i18n`, skener závislostí importov a overovač kompilácie jazykových balíkov `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): správa stavu viacerých jazykov, globálna medzinasťová zbernica, vysielanie medzi kartami a spúšťací načítavač pre obe platformy
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin [Rsbuild](https://rsbuild.dev/) na zjednotené konfigácie zostavovania Web a [Lynx](https://lynxjs.org/) a middleware pre ukážkový web
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): natívne operácie s uzlami prehliadača, vloženie štýlov, viazanie udalostí, schránka a primitívne virtualné posuvníky
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): zosúladené primitívy uzlov pre obe platformy založené na Lynx Element PAPI a mostík medzi hlavným a pozadovým vláknom
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimalistické reaktívne kontajnery čistých hodnôt a primitívy odvodených predplatených

## Priečinok komponentov

Každý komponent sa nachádza pod `ui/<názov_komponentu>/` a obsahuje všetky prostriedky vykonávania a dokumentačné zdroje:

- `_.js`: hlavný vstupný bod komponentu, exportuje funkciu pripojenia `(dom, ...args) => unmount`
- `_.styl`: štýly [Stylus](https://stylus-lang.com/), napísané v rozsahu koreňového mena triedy komponentu, bez `@import` medzi komponentmi
- `i18n/<jazyk>/_.nt`: jednovrstvové ploché klúč-hodnotové položky s podporou šablónovej interpoľácie [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<jazyk>/README.md`: dokumentácia komponentu, prvý riadok s nadpisom slúži ako zhrnutie v indexe ukážkového webu
- `demo/`: nezávislý vstupný bod predhľadu, pri zostavovaní nezávislého stiahnutiebalíka sa automaticky ignoruje

## Vestavané komponenty

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): kontajnerová karta s označením a viacriadkovým popisom
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): tlačidlo na kopírovanie jedným kliknutím, s indikátorom stavu a automatickým obnovením
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): zoznamový výber jazyka
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): platformou nezávislý kontajner s vlastným visiacim posuvníkom
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): panel záložiek s prepínaním stavov
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): ľahké oznámenie v hornej časti, s automatickým zatvorením, výmenou v fronte a ukončením stlačením Esc

## Konfigurácia prekladu

Pri spustení `webc tran` alebo prejení `--tran` v príkaze zostavovania sa položky `.nt` a dokumentácia prekladajú cez [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ukážka `i18n.nt` v korennom priečinku repozitára:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: zástupný znak pre priečinky na skenovanie a preklad
- `from`: kód zdrojového jazyka
- `to`: zoznam kódov cieľových jazykov, pri vynechaní sa preloží do všetkých cieľových jazykov zabudovaných do nástroja

Popis rozhraní jednotlivých podbalíkov a kompletný zoznam parametrov riadiceho radka pozrite v dokumentácii [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
