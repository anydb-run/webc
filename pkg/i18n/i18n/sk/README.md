# @webc.site/i18n

Ľahký viacjazyčný runtime manažér stavu a načítavanie na požiadanie naprieč webovými komponentmi a [Lynx](https://lynxjs.org/).

Pomocou `globalThis[Symbol.for('webc:i18n')]` sa zdieľa zbernica stavu v reálnom čase, čím sa zabezpečí, že viaceré online importované komponenty alebo zmiešané inštancie načítavania synchronizujú prepnutie jazyka v aktuálnej karte a prostredníctvom `BroadcastChannel` ho synchronizujú aj s ďalšími kartami rovnakého pôvodu.

## Použitie

Demonštrácia pochádza z [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Vitajte', ['Ahoj,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Konfigurácia podporovaných jazykov, počiatočného jazyka a asynchrónneho načítavania jazykových balíkov
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Po prepnutí jazyka sa automaticky stiahne príslušný jazykový balík a znova spustia sa aktívne komponentové spätné volania
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Rozhrania

### Stavové premenné

- `LANG`: iba na čítanie, exportuje aktuálne aktívny kód jazyka
- `LANG_LI`: iba na čítanie, exportuje zoznam všetkých dostupných jazykov z konfigurácie

### langConf

`langConf(opts)` inicializuje alebo aktualizuje runtime konfiguráciu a prijíma objekt s menovanými konfiguráciami:

- `lang_li`: pole kódov dostupných jazykov
- `lang`: povinný počiatočný jazyk; ak sa vynechá, postupne sa prečíta `localStorage.L`, `lang_li[0]` alebo sa použije predvolený `'zh'`
- `from_lang`: kód jazyka, z ktorého sa prechádza späť
- `lang_map`: mapovací objekt prechádzajúci z kódu jazyka na adresu produkčného jazykového balíka
- `base`: predpona relatívnej cesty produkčného balíka, predvolene `'/'`
- `dev_base`: predpona cesty na stiahnutie podľa komponentu v vývojovom režime, výchozí `'/_i18n/'`
- `prod_load` / `dev_load`: vlastný asynchrónny načítač, vhodný pre most medzi vláknami alebo testovanie pamäte

### langSet

`langSet(code)` prepnú aktuálny jazyk, aktualizuje lokálne uložisko a cez `BroadcastChannel('webc:lang')` synchronizuje do iných záložiek rovnakého pôvodu, následne notifikuje všetkých predplatiteľov.

### onLang

`onLang(fn)` registruje globálnu spätnú väzbu pre zmeny jazyka; ak je `LANG` už inicializovaný, okamžite sa vykoná raz a vráti sa funkcia na odpojenie.

### $i18n

Značka pre kompilačné obdobie. Ak sa bez pretransformácie cez [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) volá priamo počas behu, vyhodí výnimku.

### Rozhranie kompilačného výstupu počas behu

Nasledujúce funkcie sa generujú a volajú automaticky kompilačným pluginom alebo balíčkom samostatných komponentov:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: samostatné on-demand načítanie pre nezávisle exportované komponenty s online URL; ak sa explicitne nevola `langConf`, po poriadku porovnáva počiatočný jazyk z `localStorage.L`, `navigator.language` a `from_lang`, načíta a uloží do cache jazykový balík podľa `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`: väzba ID komponentu v produkčnom režime s celým balíčkom, po stiahnutí celého balíka volá `apply` s `bundle_li[comp_id]`, so sériovým číslom požiadavky proti súbežnému prekrývaniu v nesprávnom poradí
- `i18nDev(comp_key, apply)`: vývojový režim stahuje položky jednotlivého komponentu podľa `comp_key` a registruje hák na obnovenie verziného čísla
- `i18nDevDrop(comp_key)`: v vývojovom režime zvýši verzičné číslo komponentu, vymaže cache tohto komponentu a okamžite znova stiahne aktuálne položky
- `devUrl(comp_key, code)`: vypočíta URL požiadavky na vývojový balík s parametrom `?v=` na prelomenie cache
- `i18nApply(code, bundle_li)`: hlavné vlákno Lynx prijme údaje odpozadia, vloží do produkčného cache a aplikuje jazyk
- `i18nReset()`: resetuje cache behu, zavrie `BroadcastChannel` a vyčistí stav predplatného aj konfigurácie, na izoláciu unit testov

### tplBind

Importované z `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`: viaže pole kompaktných frakcií Lynx (zvyčajné celé číslo označuje index interpolácie surového parametra, jednoprvkové pole `[idx]` označuje HTML-unesčenú interpoláciu) do volateľného reťazca alebo funkcie uzáveru.
