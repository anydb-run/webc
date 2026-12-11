# Mərkəzləşdirilmiş qabartma qradyent başlıq

Səhifənin yuxarı hissəsində mərkəzləşdirilmiş əsas başlıq və alt başlıq kombinasiyasıdır; `background-clip: text` və Crisp daxili kölgəsi vasitəsilə aydın gravür teksturası yaradır.

## İstifadə nümunəsi

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalist çoxplatformalı komponent kitabxanası')
```

## Parametrlər və qaytarılan dəyər

- `dom`: quraşdırma ana düyünü
- `title`: əsas başlıq mətni
- `brief`: alt başlıq mətni
- Qaytarır `[setTitle, setBrief, unmount]`: başlığı yeniləmə, qısa təsviri yeniləmə və silmə funksiyaları
