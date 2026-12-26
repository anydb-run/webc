# Komponenta za pretraživanje globalne komandne ploče

Okruglo dugme za pretragu s efektom matiranog stakla u kombinaciji s iskačućom pločom za filtriranje; podržava prečice `/` i `Cmd+K`, automatsko ažuriranje izvora podataka za pretragu bez osvježavanja pri promjeni jezika, odabir tipkama gore/dolje na tipkovnici te prilagodljivi raspored za softversku tipkovnicu na mobilnim uređajima.

## Ključne točke integracije

Otvorite ploču kako biste mogli unositi. Komponenta istodobno učitava modul popisa pretrage i podatke; tijekom čekanja prikazuje se `Load`, a u slučaju neuspjeha pokušaj se može ponoviti. Pri odabiru rezultata `onPick(item)` prima potpuni unos, a aplikacija odlučuje kako će navigirati. Ako želite otvoriti ploču samo jednom, pozovite `searchOpen` i spremite funkciju za zatvaranje koju vraća.

## Primjer uporabe

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Ako podaci dolaze iz rječnika komponente, možete ih inicijalizirati izravno u povratnoj funkciji rječnika. Pri promjeni jezika ponovno pozovite `init`; već otvorena ploča osvježit će rezultate novim popisom, a unos za pretragu ostat će sačuvan.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Prilikom zatvaranja stranice najprije pozovite `un_i18n()` kako biste prekinuli vanjsku pretplatu, a zatim `unmount()` kako biste zatvorili ploču i oslobodili tipkovnične prečice.

## Parametri i izvozi

- Pozovite `Search(dom, pop_dom, onPick?)` za montiranje gumba za pretragu i tipkovničnih prečica; vraća `[init, unmount]`. Funkcijom `init(sourceGet)` postavite ili zamijenite funkciju učitavanja.
- Imenovani izvoz `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: izravno otvara ploču za pretragu i vraća funkciju za zatvaranje
- `sourceGet(lang, signal)` prima kod jezika i opcionalni signal za otkazivanje te vraća niz ulaza ili Promise koji se razrješava u taj niz. Svaki unos ima oblik `[name, brief, href?]` i predstavlja naziv, sažetak i opcionalnu poveznicu. Ako nema rezultata, vraća se `[]`. Pri promjeni jezika, zamjeni izvora podataka ili zatvaranju ploče stari signal prekida se, a zakasnjeli rezultati neće zamijeniti novi popis.
- `onPick(item)` prima odabrani potpuni unos i ne mora vratiti vrijednost. Komponenta odmah zatvara ploču nakon poziva.
