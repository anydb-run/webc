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

// Način 2: U kombinaciji s $i18n aktivno pošaljite najnoviji popis (odmah stupi na snagu dok je ploča otvorena)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parametri i izvozi

- Zadano izvozi `Search(dom, source, pop_dom, onPick)`: montira dugme za pretragu i globalne prečice te vraća `[setList, unmount]`
- Imenovano izvozi `searchOpen(pop_dom, source, onPick, onClose)`: izravno otvara ploču za pretragu i vraća funkciju za zatvaranje
- `source`: podržava niz `[name, brief, href?]` ili dinamičku funkciju učitavanja `(lang) => list | Promise<list>`
