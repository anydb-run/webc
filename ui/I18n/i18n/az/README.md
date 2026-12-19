# Çoxdilli keçid düyməsi və virtual sürüşmə seçim pəncərəsi

`@i18n.site/lang` dil siyahısını inteqrasiya edir, `Box` və `Scroll` ilə birlikdə səhifə yenilənmədən dil dəyişdirmə təcrübəsi təqdim edir.

Düyməyə kliklədikdə əvvəlcə `Load` pəncərəsi açılır, sonra dil siyahısı və sürüşdürmə komponenti yüklənir. Gözləmə zamanı pəncərəni bağlamaq mümkündür; yükləmə uğursuz olarsa, pəncərə daxilində yenidən cəhd etmək olar.

## Inteqrasiya nöqtələri

Xüsusi tətbiq girişində əvvəlcə `ui/$i18n/_.js` faylından `init(lang_li, from_lang, initial)` funksiyasını idxal edib çağırın. `I18n(dom)` standart olaraq iş vaxtı dil siyahısından istifadə edir. `code_li` göstərildikdə diapazon məhdudlaşdırıla bilər. Seçim edildikdə komponent əvvəlcə `setLang(code)` funksiyasını, sonra isə ixtiyari `onPick(code)` funksiyasını icra edir; ünvanı burada yeniləmək üçün bu mərhələ uyğundur.

## İstifadə nümunəsi

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## İnterfeys təsviri

- Defolt ixrac `I18n(dom, code_li, pop_dom, onPick)`: dil ikonası düyməsini yerləşdirir və `unmount()` qaytarır
- Adlandırılmış ixrac `i18nOpen(pop_dom, code_li, onPick, onClose)` dil seçimi pəncərəsini birbaşa açır və bağlama funksiyasını qaytarır. Məsələn, `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
