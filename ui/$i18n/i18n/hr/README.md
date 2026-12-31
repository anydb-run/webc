# Učitavanje rječnika po potrebi; pri promjeni jezika komponenta se ažurira na mjestu

Komponente se putem `$i18n` pretplaćuju na tekstualne sadržaje. Više komponenti dijeli trenutačni jezik, a kartice istog podrijetla sinhroniziraju se putem `BroadcastChannel`. Ako su potrebni gumbi za odabir jezika, upotrijebite ih zajedno s [I18n](../../../I18n/i18n/zh/README.md).

## Promjena jezika

WebC stranice i zasebne pregledne verzije automatski se inicijaliziraju. Ako aplikaciju sastavljate sami, prije montiranja komponenti postavite popis jezika i izvorni jezik. Ako se treći parametar izostavi, `init` automatski prepoznaje početni jezik.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Prilikom izlaska iz aplikacije najprije pozovite `un()` kako biste otkazali vlastitu pretplatu, a zatim `unLang()` kako biste zatvorili međukartični kanal, očistili predmemoriju i zaustavili veze s rječnikom. Nakon ponovne inicijalizacije stara funkcija za čišćenje neće zatvoriti novu instancu.
- `init(lang_li, source, initial?)`: postavlja popis dostupnih jezika i izvorni jezik; ako se `initial` izostavi, jezik se automatski prepoznaje, a vraća se funkcija za čišćenje. Poziv bez parametara zaustavlja praćenje, zatvara kanal i prazni predmemoriju.
- `LANG` i `LANG_LI` redom predstavljaju trenutačni jezik i popis dostupnih jezika.
- `langDetect(lang_li, source, candidate?)` redom pokušava pronaći odgovarajući jezik među navedenim jezikom, lokalnom spremanju i postavkama preglednika, a zatim se vraća na izvorni jezik ili prvi jezik iz popisa.
- `onLang(fn)` odmah jednom poziva funkciju ako je jezik već dostupan. Prilikom uklanjanja pozovite vraćenu funkciju `un()`.
- `setLang(code)` ažurira trenutačni jezik i obavještava pretplatnike. Ponovno postavljanje istog jezika ne uzrokuje osvježavanje.

## Tekstualni sadržaji komponenti

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` mora obraditi WebC kompilator. Parametri povratnog poziva odgovaraju ključevima iz izvornog jezika komponente `_.nt`. Prilikom uklanjanja pozovite `un()`. Tijekom rada zanemaruju se stari zahtjevi koji se vrate prije promjene jezika ili nakon uklanjanja. Ako trenutačni zahtjev ne uspije, već prikazani tekstualni sadržaji ostaju, pogreška se ispisuje u konzolu, a neuspjela predmemorija briše se. Sljedeće učitavanje tog jezika može ponovno poslati zahtjev. Komponente koje su izravno instalirane ili uvezene s CDN-a već su kompilirane.

## Načini učitavanja

- Za cijelu stranicu upotrijebite `setPacks(prefix, hash_li)`, pri čemu `hash_li` mora biti u istom redoslijedu kao popis jezika. `setProdLoad(load)` registrira prilagođeni učitavač; `load(code)` vraća `Promise` koji se razrješava u dvodimenzionalni niz uređen prema brojevima komponenti, pri čemu su pojmovi svake komponente poredani prema redoslijedu kompilacije. Ponovna registracija briše predmemoriju jezičnih paketa cijele stranice.
- `langWait(code)` unaprijed učitava jezični paket cijele stranice. Čita predmemoriju prema rezultatu podudaranja jezika, a u slučaju neuspjelog učitavanja baca pogrešku. U razvojnom načinu uvezite `devWait(comp_key, code)` iz `$i18n/dev.js` kako biste unaprijed učitali rječnik pojedinačne komponente.
- `i18nReg(comp_id, apply)` pretplaćuje se na rječnik cijele stranice; `i18nComp(meta_url, source, lang_li, base_rel, apply)` pretplaćuje se na rječnik zasebne komponente; `i18nDemo(source, lang_li, prefix, hash_li, apply)` pretplaćuje se na rječnik internetske demonstracije. Sve tri funkcije vraćaju funkciju za čišćenje, a `apply` prima niz ili objekt pojmova koji odgovaraju komponenti.
- `@webc.site/ui/$i18n/dev.js` također izlučuje `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` i `devWatch(path, refresh = i18nDevDrop)`. `devWatch` vraća funkciju za zaustavljanje koja automatski zatvara tok događaja kada se stranica skriva. Izvorni kod komponenti ujednačeno koristi `$i18n`, a razvojni kompilator automatski odabire razvojni ulaz. Preuzete verzije i verzije s CDN-a ne sadržavaju logiku vrućeg ažuriranja.
