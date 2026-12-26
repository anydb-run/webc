# Përzgjedhësi rëtinë për filtrimin e kartave sipas etiketave

Hidratoni rëtinë `.TagFilter` të nxjerrë drejtpërdrejt nga serveri (struktura DOM e `ui/Select`) në një `Select` interaktiv; pas zgjedhjes së etiketës, fshi `.TlCard`-të që nuk përputhen brenda skopit, si edhe `.TlYear`-të pa karta të dukshme.

## Pika kryesore të integrimit

Kaloni `tagFilter(scope)` një nyje rrënjë që përmban njëkohësisht panelin e filtrimit dhe kartat e linjës kohore. Filtrimi ndikon vetëm në këtë kontejner. Lidhni panelin kryesor dhe sirtarin nga një herë secilin dhe, kur shkatërrohen, thirrni veçmas funksionet përkatëse të pastrimit. Si parametër të dytë opsional mund të specifikoni vlerën e etiketës së zgjedhur fillimisht; nëse hiqet, zgjidhen të gjitha.

## Shembull përdorimi

```js
// Skopi i nxjerrë drejtpërdrejt nga faqja ose i krijuar me klonim përmban .TagFilter dhe .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konventa

- Nodët e opsioneve janë `.Opt[data-val]`; `data-val` i zbrazët do të thotë të gjitha; `.OptTxt` është emri i etiketës, ndërsa `.OptMeta` (opsionale) tregon numrin e artikujve.
- Kartat `.TlCard[data-tag]` përmbajnë slug-e të etiketave të ndara me hapësira.
- Kthen një funksion çinstalimi; përmbajtja e tërhequr e krijuar me klonim mund të thirret përsëri, duke realizuar filtrim të pavarur për secilën.
