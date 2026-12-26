# Maye şüşə açılan seçim seçicisi

Xalis funksiya ilə hazırlanmış mat şüşə effektləşdirilmiş üzən açılan seçim idarəetməsi; işləmə zamanı seçim mətnlərinin dinamik yenilənməsini, klaviaturanın istiqamət düymələri ilə keçidi və xarici kliklə bağlanmanı dəstəkləyir.

## İnteqrasiya nöqtələri

Bir element `[value, label, meta?]` formatında təsvir olunur. İstifadəçi seçim etdikdə `onChange(value)` tetiklənir. Proqram `setVal(value)` çağıranda default olaraq səs-küysüz yeniləmə aparılır; sinxron bildiriş tələb olunduqda `setVal(value, true)` ötürülür. `init(opt_li, val?)` seçilənlər və seçilmiş dəyəri sinxron yeniləyir; dəyər göstərilmədikdə hələ etibarlı olan seçim saxlanılır, əks halda ilk element seçilir, unmount zamanı `unmount()` çağırılır.

## İstifadə nümunəsi

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Parametrlər və qaytarılan dəyərlər

- `dom`: quraşdırılacaq ana düyün
- `opt_li`：seçim demetləri siyahısı `[[value, label, meta?], ...]`，`meta` sağ tərəfdə solğun köməkçi mətn, məsələn, məqalə sayıdır, monospace rəqəmlərdən istifadə olunur
- `val`: əvvəlcədən seçilmiş dəyər
- Seçim düyünləri `data-val` (dəyər)、`.OptTxt` (mətn) və isteğe bağlı `.OptMeta` (köməkçi mətn) atributlarına malikdir; bu, klonlandıqdan sonra DOM əsasında yenidən hidrasiya etməyi asanlaşdırır
- `onChange(val)`: seçim dəyişdikdə çağırılan geri çağırma funksiyası
- `Select(dom, onChange?)` `{ init, setVal, getVal, unmount }` qaytarır. `getVal()` cari dəyəri oxuyur, `init` isə `onChange` tetikləmir.
