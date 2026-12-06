# Mərkəzləşdirilmiş metal qradyentli başlıq

Səhifənin yuxarı hissəsində istifadə olunan, incə metal qradyenti və yüngül şriftli qısa təsvir dizaynına malik mərkəzləşdirilmiş əsas başlıq və alt başlıq kombinasiyası.

## İstifadə nümunəsi

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalist çoxplatformalı komponent kitabxanası')
```

## Parametrlər və qaytarılan dəyər

- `dom`: quraşdırma ana düyünü
- `title`: əsas başlıq mətni
- `brief`: alt başlıq mətni
- Qaytarır `[setTitle, setBrief, unmount]`: başlığı yeniləmə, qısa təsviri yeniləmə və silmə funksiyaları
