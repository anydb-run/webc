# Komponenta za pretraživanje globalne komandne ploče

Okruglo dugme za pretraživanje s efektom zamućenog stakla, uz iskačuću ploču za filtriranje; podržava tipkovnične prečice `/` i `Cmd+K`, odabir tipkama sa strelicama gore-dolje te prilagodljiv raspored na softverskoj tipkovnici mobilnih uređaja.

## Primjer uporabe

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Komponenta za kopiranje jednim klikom', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parametri i izvozi

- Zadani izvoz `Search(dom, listGet, pop_dom, onPick)`: montira dugme za pretraživanje i globalne tipkovnične prečice te vraća `unmount()`
- Imenovani izvoz `searchOpen(pop_dom, listGet, onPick, onClose)`: izravno otvara ploču za pretraživanje i vraća funkciju za zatvaranje
- `listGet`: podržava niz ili sinkronu/asinkronu funkciju koja vraća popis u obliku `[name, brief, href?]`
