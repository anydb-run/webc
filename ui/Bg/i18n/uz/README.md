# Uzluksiz ipak yumshoq yaltirashli tuval foni

Butun sayt uchun yagona och kulrang ipak yumshoq yaltirashli fon va asosiy maketni qayta sozlashni taqdim etadi; uni `.Bg` orqali alohida tuval konteynerlarida qayta ishlatish mumkin.

## Интеграллаш нуқталари

Илова кириш нуқтасида `import './ui/Bg/_.js'` ни бир марта импорт қилиш орқали бутун саҳифа учун фон ва шрифт қоидалари илловланади. Алоҳида контейнерлар учун `Bg` синфидан фойдаланинг. Mount callback ёки unmount handle мавжуд эмас.

## Ishlatish misoli

```js
const canvas = $div('Bg')
```

## Uslubga oid tushuntirish

- `@layer base` ichida `html, :host` uchun global sans-serif o'zgaruvchan shrift `t`, silliq skrollash va shrift nozik sozlamalarini yagona tarzda belgilang, komponentlarning mahalliy ustunligini bosib qo'ymaslik uchun
- `html, body` uchun doimiy viewport fonini `svg/bg.svg` va asosiy siyoh rangini `var(--c-ink, #111)` avtomatik belgilang
- `code, kbd, samp, pre` hamda `.Mono` yordamchi sinfi (shu jumladan `.Mono > input` / `.Mono > textarea`) uchun monospatsiyali shrift `c`ni yagona tarzda sozlang, shuningdek, shakl elementlari uchun `font-family: inherit`ni yoqing
- `.Bg` uslub sinfi mahalliy bloklarning fonini to‘ldirish uchun bevosita qo‘llanishi mumkin
