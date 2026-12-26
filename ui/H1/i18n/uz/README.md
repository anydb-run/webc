# Markazlashtirilgan gravyura gradatsion sarlavha

Betting yuqori qismi uchun mo'ljallangan markazlashtirilgan asosiy sarlavha va ikkilamchi sarlavha kombinatsiyasi; `background-clip: text` va Crisp ichki soyasi orqali aniq gravyura teksturasini yaratadi.

## Ulashish bo‘yicha asosiy nuqtalar

O‘rnatilgandan so‘ng `init(title, brief?)` ni chaqirib, sarlavha va ikkilama sarlavhani sinkron ravishda sozlang. Ikkinchi argument tashlab yuborilsa, ikkilama sarlavha tozalanadi. Til almashtirilganda avvalgi node saqlanib qoladi, sahifa yo‘q qilinganda esa `unmount()` chaqiriladi.

## Foydalanish misoli

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimal ko‘p platformali komponentlar kutubxonasi')
```

## Parametrlar va qaytariladigan qiymatlar

- `dom`: host tugunni ulash
- `title`: asosiy sarlavha matni
- `brief`: kichik sarlavha matni
- `[init, unmount]` ni qaytaradi; mazmunni yangilash va komponentni uzish uchun ishlatiladi.
