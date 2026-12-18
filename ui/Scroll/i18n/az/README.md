# Yüngül virtual qatlı sürüşmə çubuğu konteyneri

Yerli sürüşmə çubuğunu gizlədir və üfüqi və şaquli oxlar üzərində üzən, sürüklənə bilən sürgülər çəkir.

## Nümunə

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametrlər və qaytarılan dəyərlər

- `dom`：Xarici hündürlüyü və ya eni müəyyən edilmiş ana düyün
- `axis`：sürüşdürmə istiqaməti, `'v'` (şaquli) və ya `'h'` (üfüqi)
- cls: əlavə stil sinfi adı
- Qaytarır `[inner, sync, unmount]`: məzmun konteyneri, ölçülərin yenidən hesablanması funksiyası və məhv funksiyası
