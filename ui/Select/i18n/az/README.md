# Maye şüşə açılan seçim seçicisi

Xalis funksiya ilə hazırlanmış mat şüşə effektləşdirilmiş üzən açılan seçim idarəetməsi; işləmə zamanı seçim mətnlərinin dinamik yenilənməsini, klaviaturanın istiqamət düymələri ilə keçidi və xarici kliklə bağlanmanı dəstəkləyir.

## İstifadə nümunəsi

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Parametrlər və qaytarılan dəyərlər

- `dom`: quraşdırılacaq ana düyün
- `opt_li`: seçimlər siyahısı; simvol siyahısı və ya `[value, label]` formatlı ikiölçülü siyahı dəstəklənir
- `val`: əvvəlcədən seçilmiş dəyər
- `onChange(val)`: seçim dəyişdikdə çağırılan geri çağırma funksiyası
- `{ setVal, getVal, setOpts, unmount }` qaytarır: dəyəri təyin etmək, dəyəri almaq, seçimləri dinamik yeniləmək və yoxetmə təmizləmə funksiyası
