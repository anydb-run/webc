# Komponenta za pretraživanje globalne komandne ploče

Okruglo dugme za pretragu s efektom matiranog stakla u kombinaciji s iskačućom pločom za filtriranje; podržava prečice `/` i `Cmd+K`, automatsko ažuriranje izvora podataka za pretragu bez osvježavanja pri promjeni jezika, odabir tipkama gore/dolje na tipkovnici te prilagodljivi raspored za softversku tipkovnicu na mobilnim uređajima.

## Primjer uporabe

```js
// Način 1: Proslijedite (lang) => učitavač popisa; pri promjeni jezika podaci se automatski ažuriraju bez osvježavanja
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Način 2: uz $i18n aktivno gura najnoviju funkciju učitavanja (odmah stupa na snagu dok je ploča otvorena)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## Parametri i izvozi

- Zadani izvoz `Search(dom, source, pop_dom, onPick)`: montira gumb za pretraživanje i globalne tipkovnične prečice, vraća `[setList, unmount]`, a `setList(nextSource)` također prima funkciju učitavanja
- Imenovani izvoz `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`: izravno otvara ploču za pretraživanje i vraća funkciju zatvaranja
- `source(lang)`: funkcija učitavanja koja vraća listu `[name, brief, href?]` ili Promise; automatski se ponovno poziva pri promjeni jezika
