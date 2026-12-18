# Maye şüşə açılan seçim seçicisi

Xalis funksiya ilə hazırlanmış mat şüşə effektləşdirilmiş üzən açılan seçim idarəetməsi; işləmə zamanı seçim mətnlərinin dinamik yenilənməsini, klaviaturanın istiqamət düymələri ilə keçidi və xarici kliklə bağlanmanı dəstəkləyir.

## İstifadə nümunəsi

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Parametrlər və qaytarılan dəyərlər

- `dom`: quraşdırılacaq ana düyün
- `opt_li`：seçim demetləri siyahısı `[[value, label, meta?], ...]`，`meta` sağ tərəfdə solğun köməkçi mətn, məsələn, məqalə sayıdır, monospace rəqəmlərdən istifadə olunur
- `val`: əvvəlcədən seçilmiş dəyər
- Seçim düyünləri `data-val` (dəyər)、`.OptTxt` (mətn) və isteğe bağlı `.OptMeta` (köməkçi mətn) atributlarına malikdir; bu, klonlandıqdan sonra DOM əsasında yenidən hidrasiya etməyi asanlaşdırır
- `onChange(val)`: seçim dəyişdikdə çağırılan geri çağırma funksiyası
- `{ setVal, getVal, setOpts, unmount }` qaytarır: dəyəri təyin etmək, dəyəri almaq, seçimləri dinamik yeniləmək və yoxetmə təmizləmə funksiyası
