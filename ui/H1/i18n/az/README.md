# Mərkəzləşdirilmiş qabartma qradyent başlıq

Səhifənin yuxarı hissəsində mərkəzləşdirilmiş əsas başlıq və alt başlıq kombinasiyasıdır; `background-clip: text` və Crisp daxili kölgəsi vasitəsilə aydın gravür teksturası yaradır.

## Birləşdirmənin əsas nöqtələri

Mount edildikdən sonra başlıq və alt başlığı sinxron təyin etmək üçün `init(title, brief?)` çağırılır. İkinci parametrdən istifadə edilmədikdə alt başlıq təmizlənir. Dil dəyişdirildikdə orijinal saxlanılır, səhifə məhv edildikdə isə `unmount()` çağırılır.

## İstifadə nümunəsi

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalist çoxplatformalı komponent kitabxanası')
```

## Parametrlər və qaytarılan dəyər

- `dom`: quraşdırma ana düyünü
- `title`: əsas başlıq mətni
- `brief`: alt başlıq mətni
- `[init, unmount]` qaytarılır; məzmunu yeniləmək və komponenti sökmək üçün istifadə olunur
