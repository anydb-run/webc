# Načítání slovníku podle potřeby; při změně jazyka se komponenta aktualizuje na místě

Komponenta odebírá texty prostřednictvím `$i18n`. Více komponent sdílí aktuální jazyk a karty ze stejného původce se synchronizují přes `BroadcastChannel`. Pokud potřebujete tlačítko pro výběr jazyka, použijte ho spolu s [I18n](../../../I18n/i18n/zh/README.md).

## Změna jazyka

Webové stránky WebC i samostatné náhledy se inicializují automaticky. Při ručním sestavování aplikace nastavte seznam jazyků a výchozí jazyk před nainstalováním komponent. Pokud je třetí parametr vynechan, `init` automaticky zjistí výchozí jazyk.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Při ukončení aplikace nejprve zavolejte `un()` a zrušte vlastní odběr, poté zavolejte `unLang()` a zavřete kanál mezi kartami, vyčistěte mezipaměť a zastavte vazbu slovníku. Po opakované inicializaci stará funkce pro vyčištění novou instanci nezavře.
- `init(lang_li, source, initial?)`: nastaví seznam dostupných jazyků a výchozí jazyk; pokud je `initial` vynechán, jazyk se zjistí automaticky. Vrací funkci pro vyčištění. Volání bez parametrů zastaví naslouchání, zavře kanál a vymaže mezipaměť.
- `LANG` a `LANG_LI` jsou aktuální jazyk, respektive seznam dostupných jazyků.
- `langDetect(lang_li, source, candidate?)` postupně ověřuje zadaný jazyk, místní úložiště a nastavení prohlížeče; nakonec přejde na výchozí jazyk nebo první položku seznamu.
- `onLang(fn)` okamžitě jednou zavolá funkci, pokud již jazyk existuje. Při odinstalaci zavolejte vracenou funkci `un()`.
- `setLang(code)` aktualizuje aktuální jazyk a informuje odběratele. Opakované nastavení téhož jazyka nezpůsobí obnovení.

## Texty komponent

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` musí zpracovat kompilátor WebC. Parametry zpětného volání odpovídají klíčům v `_.nt` výchozího jazyka komponenty. Při odinstalaci zavolejte `un()`. Během spuštění se ignorují staré požadavky, které se vrátily před změnou jazyka nebo až po odinstalaci. Pokud aktuální požadavek selže, zobrazený text se ponechá, chyba se vypíše do konzole a neúspěšná položka mezipaměti se odstraní. Při příštím načtení tohoto jazyka lze požadavek opakovat. Komponenty nainstalované přímo nebo importované z CDN již prošly kompilací.

## Způsoby načítání

- Pro celé stránky použijte `setPacks(prefix, hash_li)`, přičemž pořadí `hash_li` odpovídá seznamu jazyků. `setProdLoad(load)` zaregistruje vlastního načítajícího; `load(code)` vrací Promise, který se vyhodnotí na dvourozměrné pole uspořádané podle čísel komponent, přičemž položky každé komponenty jsou seřazeny podle pořadí kompilace. Opakovaná registrace vymaže mezipaměť jazykových balíčků pro celé stránky.
- `langWait(code)` přednačte jazykové balíčky pro celé stránky. Čte mezipaměť podle výsledku shody jazyka a při selhání načítání vyvolá chybu. Ve vývojovém režimu importujte z `$i18n/dev.js` funkci `devWait(comp_key, code)` a přednačtěte slovník jediné komponenty.
- `i18nReg(comp_id, apply)` odebírá slovník pro celé stránky, `i18nComp(meta_url, source, lang_li, base_rel, apply)` odebírá slovník samostatné komponenty a `i18nDemo(source, lang_li, prefix, hash_li, apply)` odebírá slovník online ukázky. Všechny tři vracejí funkci pro vyčištění a `apply` přijímá pole nebo objekt položek odpovídajících komponentě.
- `@webc.site/ui/$i18n/dev.js` navíc exportuje `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` a `devWatch(path, refresh = i18nDevDrop)`. `devWatch` vrací funkci pro zastavení a automaticky uzavře tok událostí, když se stránka skryje. Zdrojový kód komponent jednotně používá `$i18n`; vývojový kompilátor automaticky zvolí vývojový vstup, zatímco stahovací verze a verze z CDN neobsahují logiku pro aktualizace za chodu.
