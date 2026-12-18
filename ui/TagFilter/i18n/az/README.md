# Etiketlərə görə kartları filtrləmək üçün açılan seçim menyu

Server tərəfindən birbaşa çıxarılan `.TagFilter` açılan menyusunu (`ui/Select`-in DOM strukturu) interaktiv `Select` elementinə hidrasiya edin; etiket seçildikdən sonra scope daxilində uyğun gəlməyən `.TlCard` elementlərini və görünən kartı olmayan `.TlYear` elementlərini gizlədin.

## İstifadə nümunəsi

```js
// Səhifədən birbaşa çıxarılan və ya klonlanan scope daxilində .TagFilter və .TlCard[data-tag] elementləri mövcuddur
const un = tagFilter(scope)
```

## Razılaşmalar

- Seçim düyünləri `.Opt[data-val]` şəklindədir; boş `data-val` hamısını ifadə edir; `.OptTxt` etiketin adını, seçili `.OptMeta` isə məqalə sayını göstərir
- Kartlar `.TlCard[data-tag]` formatında olub boşluqla ayrılmış etiket slqlarını ehtiva edir
- Unmontage funksiyasını qaytarır; klonlanan çəkmənin məzmunu üçün funksiya təkrar çağırıla bilər və hər biri müstəqil şəkildə filtrləmə aparır
