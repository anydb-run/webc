# Əməliyyatı yerinə yetirməzdən əvvəl istifadəçinin təsdiqini gözləyin

Tokeni yeniləmək, qeydləri silmək və digər əlavə təsdiq tələb edən əməliyyatlar üçün uyğundur. Təsdiq düyməsinə kliklədikdə `true`, ləğv etdikdə, Esc düyməsinə basdıqda, pərdəyə və ya aşağıdakı bağlama düyməsinə kliklədikdə isə `false` qaytarılır. Pəncərə bağlanıb əvvəlki fokus bərpa edildikdən sonra çağırıcı tərəf sorğunu göndərib-göndərməməyə qərar verir.

```js
if (await Confirm('Tokeni yeniləmək istəyirsiniz?')) await refresh()
```

## Düymələri əməliyyata uyğun adlandırın

```js
const accepted = await Confirm(
  'Tokeni silmək istəyirsiniz?',
  'Silindikdən sonra bərpa etmək mümkün deyil; əlaqəli tətbiqlər giriş hüququnu itirəcək.',
  'Tokeni sil',
  'Saxla'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` `Promise<boolean>` qaytarır. Başlıq mütləq göstərilməlidir, izahat isə standart olaraq gizlidir; düymələrə standart olaraq «Təsdiqlə» və «Ləğv et» adları verilir.
- Bütün mətnlər sadə mətn kimi göstərilir. Pəncərə açıldıqda fokus ləğv düyməsində olur; Tab düyməsi ilə düymələr arasında keçid etmək, Enter və ya boşluq düyməsi ilə isə cari əməliyyatı yerinə yetirmək mümkündür.
- Hər çağırış müstəqil şəkildə gözlənilir. Pəncərələr üst-üstə açıldıqda Esc düyməsi yalnız ən yuxarı pəncərəni ləğv edir.

## Mətni yeniləyin və pəncərəni vaxtından əvvəl bağlayın

```js
const [result, init, close] = confirmOpen('Tokeni silmək istəyirsiniz?')
init('Tokeni silmək istəyirsiniz?', 'Silindikdən sonra bərpa etmək mümkün deyil.', 'Sil', 'Saxla')
```

- Səhifənin `$i18n` geri çağırma funksiyasında `init(title, detail?, accept?, cancel?)` funksiyasını çağıraraq mətni olduğu yerdə yeniləmək və fokusun qalmasını təmin etmək mümkündür. Düymələrin standart adları dil dəyişdikcə yenilənir.
- Səhifə yükləmədən çıxarıldıqda `close()` funksiyasını çağırın; bu, yalnız cari təsdiq əməliyyatını ləğv edir və təkrar çağırışların təsiri olmur. `await result` ifadəsinin qaytardığı dəyər `await Confirm(...)` ifadəsinin qaytardığı dəyər ilə eynidir.
- `[Box](https://webc.site/zh/ui/Box)` düzülüşünü fərdiləşdirərkən `confirmMount(card, done)` `[init, unmount]` qaytarır. Düyməyə kliklədikdə `done(true)` və ya `done(false)` funksiyası çağırılır; pəncərənin bağlanması və yükləmədən çıxarılması isə xarici təbəqə tərəfindən idarə olunur.
