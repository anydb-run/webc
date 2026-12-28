# Besedilne zbirke se naložijo po potrebi, ob preklopu jezika pa se komponente posodobijo na mestu

Komponente prek `$i18n` naročijo na besedilo. Več komponent deli isti trenutni jezik, zavihki z enakega izvora pa se sinhronizirajo prek `BroadcastChannel`. Če potrebujete gumb za izbiro jezika, ga uporabljajte skupaj z [I18n](../../../I18n/i18n/zh/README.md).

## Preklop jezika

Strani WebC in samostojni predogledi se inicializirajo samodejno. Če aplikacijo sestavljate sami, seznam jezikov in izvorni jezik nastavite pred pritrditvijo komponent. Če je tretji parameter izpuščen, `init` samodejno zazna začetni jezik.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Ob zaprtju aplikacije najprej pokličite `un()`, da prekličete lastno naročnino, nato pa `unLang()`, da zaprete kanal med zavihki, počistite predpomnilnik in ustavite vezavo besedilnih zbirk. Po ponovni inicializaciji stara funkcija za čiščenje ne bo zaprla nove instance.
- `init(lang_li, source, initial?)`: Nastavi seznam razpoložljivih jezikov in izvorni jezik. Če je `initial` izpuščen, se jezik zazna samodejno; funkcija vrne funkcijo za čiščenje. Klic brez parametrov ustavi poslušanje, zapre kanal in počisti predpomnilnik.
- `LANG` in `LANG_LI` sta trenutni jezik oziroma seznam razpoložljivih jezikov.
- `langDetect(lang_li, source, candidate?)` zaporedoma preveri določeni jezik, lokalno shrambo in nastavitve brskalnika, nato pa preklopi na izvorni jezik oziroma prvi jezik v seznamu.
- `onLang(fn)` takoj pokliče funkcijo, če je jezik že določen. Ob odstranitvi pokličite vrnjeno funkcijo `un()`.
- `setLang(code)` posodobi trenutni jezik in obvesti naročnike. Ponovna nastavitev istega jezika ne povzroči osvežitve.

## Besedilo komponent

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` mora obdelati prevajalnik WebC. Parametri povratnega klica ustrezajo ključem v izvornem jeziku komponente `_.nt`. Ob odstranitvi pokličite `un()`. Med izvajanjem se stare zahteve, vrnjene pred preklopom jezika ali po odstranitvi, prezrejo. Če trenutna zahteva ne uspe, se že prikazano besedilo ohrani, napaka izpiše v konzolo, neuspešni vnos pa se počisti iz predpomnilnika. Ob naslednjem nalaganju tega jezika se zahteva lahko ponovi. Komponente, nameščene neposredno ali uvožene prek CDN-ja, so že prevedene.

## Načini nalaganja

- Za celotno stran uporabite `setPacks(prefix, hash_li)`, pri čemer je vrstni red `hash_li` enak vrstnemu redu seznama jezikov. `setProdLoad(load)` registrira lastni nalagalnik; `load(code)` vrne Promise, ki se razreši v dvodimenzionalno matriko, razporejeno po številkah komponent, pri čemer so posamezni zapisi vsake komponente urejeni po vrstnem redu prevajanja. Ponovna registracija počisti predpomnilnik jezikovnih paketov za celotno stran.
- `langWait(code)` vnaprej naloži jezikovni paket za celotno stran. Predpomnilnik bere glede na rezultat ujemanja jezika, ob neuspešnem nalaganju pa sproži napako. V razvojnem načinu iz `$i18n/dev.js` uvozite `devWait(comp_key, code)` za vnaprejšnje nalaganje besedilne zbirke posamezne komponente.
- `i18nReg(comp_id, apply)` se naroči na celotno stranjo besedilno zbirko, `i18nComp(meta_url, source, lang_li, base_rel, apply)` na besedilno zbirko samostojne komponente, `i18nDemo(source, lang_li, prefix, hash_li, apply)` pa na besedilno zbirko spletne predstavitve. Vsi trije vrnejo funkcijo za čiščenje, `apply` pa prejme matriko ali objekt zapisov, ki ustrezajo komponenti.
- `@webc.site/ui/$i18n/dev.js` izvaža tudi `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` in `devWatch(path, refresh = i18nDevDrop)`. `devWatch` vrne funkcijo za ustavitev, ki samodejno zapre pretok dogodkov, ko je stran skrita. Vse komponente uporabljajo `$i18n`, razvojni prevajalnik pa samodejno izbere razvojni vhod. Prenesena različica in različica prek CDN-ja ne vsebujeta logike za vroče posodobitve.
