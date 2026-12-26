# Sürüşmə ankerlərinin işıqlandırılmasını izləmə

Yüngül, sırf JS əsaslı sürüşmə izləyicisi; görünən sahənin və ya sürüşdürülən konteynerin daxilində hazırda oxunan başlığın indeksini real vaxt rejimində hesablayaraq yan paneldəki tərkib cədvəlinin avtomatik işıqlandırılmasını təmin edir; həmçinin başlıqları avtomatik skan edən `spyScan` alətini təqdim edir.

## İnteqrasiya məqamları

Oxuma sırasına uyğun düzülmüş başlıq düyünlərini və `onActive(index, el)` funksiyasını ötürün. Bağlama zamanı cari element dərhal sinxronlaşdırılır, sonrakı hallarda isə yalnız uyğun element dəyişdikdə geri çağırma həyata keçirilir. Əsas mətn yenidən yaradıldıqdan sonra əvvəlki dinləmə ləğv edilir və yeni başlıq siyahısı ilə bağlama təkrar həyata keçirilir.

## İstifadə nümunəsi

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametrlər və ixraclar

- `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)` funksiyası default olaraq ixrac olunur: `target_li` elementlərdən ibarət sabit massivdir, `scroll_view` üzərində sürüşdürmə hadisəsini izləyir, uyğun elementin indeksi dəyişdikdə `onActive(idx, el)` geri çağırma funksiyasını işə salır və təmizləmə funksiyası `unmount()`-u qaytarır.
- Adlandırılmış ixrac `spyScan(container, sel = 'h2[id], h3[id]')`: konteyner daxilində `id` atributu olan başlıq elementlərini skan edir və `[[id, text, level, el], ...]` formatında nəticə qaytarır
