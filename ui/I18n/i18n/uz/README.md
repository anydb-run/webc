# Кўп тилли алмаштириш тугмаси ва виртуал скроллаш танлов поп-апи

`@i18n.site/lang` til roʻyxatini integratsiya qilib, `Box` va `Scroll` elementlaridan foydalanib, sahifani yangilamadan tilni almashtirish imkonini taqdim etadi.

Tugmani bosilgach, avval `Load` oyna chiqadi, so'ng tillar ro'yxati va skroll komponenti yuklanadi. Kutilayotganda oynani yopish mumkin, yuklash muvaffaqiyatsiz bo'lsa, oyna ichida qayta urinish qilish mumkin.

## Integratsiya nuqtalari

Maxsus ilova kirish nuqtasi avval `ui/$i18n/_.js` dan import qilib, `init(lang_li, from_lang, initial)` funksiyasini chaqiradi. `I18n(dom)` standart holatda runtime tillar ro'yxatidan foydalanadi. `code_li` ni belgilash orqali doirani cheklash mumkin. Tanlanishda komponent avval `setLang(code)` ni chaqiradi, so'ng ixtiyoriy `onPick(code)` ni bajaradi; manzilni yangilash uchun shu yerda qo'llash qulay.

## Foydalanish misoli

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## Interfeys tavsifi

- Ички `I18n(dom, code_li, pop_dom, onPick)` функцияси: тил белгиси тугмасини ўрнатади ва `unmount()` функциясини қайтаради
- `i18nOpen(pop_dom, code_li, onPick, onClose)` nomli eksport funksiyasi tillar tanlash oynasini to'g'ridan-to'g'ri ochadi va yopish funksiyasini qaytaradi. Masalan: `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`.
