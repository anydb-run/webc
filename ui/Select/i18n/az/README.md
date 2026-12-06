# Yüngül nativ açılan siyahı seçicisi

Şəffaf nativ `select` elementinin üzərinə neytral şüşə effektlü etiket yerləşdirən yüngül açılan siyahı komponenti; həm masaüstü, həm də mobil cihazlarda nativ açılan pəncərə təcrübəsini təmin edir.

## İstifadə nümunəsi

```js
const [setVal, getVal, unmount] = Select(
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
- Qaytarılan `[setVal, getVal, unmount]`: dəyəri təyin etmək, dəyəri əldə etmək və quraşdırmanı ləğv edib təmizləmək funksiyaları
