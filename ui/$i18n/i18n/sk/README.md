# Načítavanie slovníkov podľa potreby a aktualizácia komponentov na mieste pri prepnutí jazyka

Komponenty odoberajú texty cez `$i18n`. Viacero komponentov zdieľa aktuálny jazyk a karty z rovnakého zdroja sa synchronizujú prostredníctvom `BroadcastChannel`. Ak potrebujete tlačidlo na výber jazyka, použite ho spolu s [I18n](../../../I18n/i18n/zh/README.md).

## Prepínanie jazyka

Webové lokality WebC a samostatné náhľady sa inicializujú automaticky. Pri vlastnej zostave aplikácie nastavte zoznam jazykov a zdrojový jazyk pred namontovaním komponentov. Ak sa tretí parameter vynechá, `init` automaticky zistí počiatočný jazyk.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Pri ukončení aplikácie najprv zavolajte `un()` a zrušte vlastné odberanie, potom zavolajte `unLang()` a vypnite kanál medzi kartami, vyčistite vyrovnávaciu pamäť a zastavte väzbu slovníka. Po opakovanej inicializácii stará čistiacia funkcia neuzavrie novú inštanciu.
- `init(lang_li, source, initial?)`: Nastaví zoznam dostupných jazykov a zdrojový jazyk. Ak sa `initial` vynechá, jazyk sa zistí automaticky. Vracia čistiacu funkciu. Volanie bez parametrov zastaví počúvanie, vypne kanál a vymaže vyrovnávaciu pamäť.
- `LANG` a `LANG_LI` predstavujú aktuálny jazyk, respektíve zoznam dostupných jazykov.
- `langDetect(lang_li, source, candidate?)` postupne skúša zadaný jazyk, lokálne úložisko a predvoľby prehliadača a napokon prejde na zdrojový jazyk alebo prvý prvok zoznamu.
- `onLang(fn)` okamžite raz zavolá funkciu, ak už existuje jazyk. Po odmontovaní zavolajte vrátenú funkciu `un()`.
- `setLang(code)` aktualizuje aktuálny jazyk a upozorní odberateľov. Opakované nastavenie rovnakého jazyka nevyvolá obnovenie.

## Texty komponentov

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` musí spracovať kompilátor WebC. Parametre spätného volania zodpovedajú kľúčom v zdrojovom jazyku komponentu `_.nt`. Po odmontovaní zavolajte `un()`. Počas spustenia sa ignorujú staré požiadavky, ktoré sa vrátia pred prepnutím jazyka alebo až po odmontovaní. Ak aktuálna požiadavka zlyhá, zobrazený text zostane, chyba sa vypíše do konzoly a zlyhaná položka sa vymaže z vyrovnávacej pamäte. Pri nasledujúcom načítaní daného jazyka možno požiadavku odoslať znova. Komponenty nainštalované priamo alebo importované z CDN sú už skompilované.

## Spôsoby načítavania

- Pre celú lokalitu použite `setPacks(prefix, hash_li)`, pričom poradie `hash_li` zodpovedá zoznamu jazykov. `setProdLoad(load)` zaregistruje vlastný načítavač, `load(code)` vráti Promise, ktorý sa vyhodnotí na dvojrozmerné pole zoradené podľa čísel komponentov; položky každého komponentu sú zoradené podľa poradia kompilácie. Opätovná registrácia vymaže vyrovnávaciu pamäť jazykových balíkov celej lokality.
- `langWait(code)` vopred načíta jazykové balíky celej lokality. Podľa výsledku zhody jazyka načíta vyrovnávaciu pamäť a pri zlyhaní načítavania vyvolá chybu. Vo vývojovom režime importujte z `$i18n/dev.js` funkciu `devWait(comp_key, code)` a vopred načítajte slovník jednotlivého komponentu.
- `i18nReg(comp_id, apply)` odoberá slovník celej lokality, `i18nComp(meta_url, source, lang_li, base_rel, apply)` odoberá slovník samostatného komponentu a `i18nDemo(source, lang_li, prefix, hash_li, apply)` odoberá slovník online ukážky. Všetky tri funkcie vracajú čistiacu funkciu, `apply` prijíma pole alebo objekt položiek zodpovedajúcich komponentu.
- `@webc.site/ui/$i18n/dev.js` exportuje aj `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` a `devWatch(path, refresh = i18nDevDrop)`. `devWatch` vracia funkciu na zastavenie a automaticky vypne tok udalostí, keď sa stránka skryje. Zdrojový kód komponentov jednotne používa `$i18n`; vývojový kompilátor automaticky vyberie vývojový vstup, zatiaľ čo stiahnutá verzia a verzia z CDN neobsahujú logiku horúcej aktualizácie.
