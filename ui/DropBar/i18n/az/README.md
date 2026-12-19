# Uyumlu ikon düymə paneli

`webc add DropBar` əmrini işə salın. Düymə paneli bir sıra dairəvi ikonu ardıcıllıqla göstərir. Yer çatmadıqda sonuncu mövqedə üçbucaqlı düymə görünür; ona klikləməklə [DropGrid](https://webc.site/zh/ui/DropGrid) genişləndirilir. Konteyner genişləndikdə daha çox düymə yenidən sətrə qayıdır.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Daha çox giriş üsulu', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` konteyneri, `[callback, ikon sinfi]` siyahısını və isteğe bağlı düymə paneli stil sinfini qəbul edir. `.Google > .Ico` kimi ikon stilləri həm sətrdəki, həm də paneldəki elementlərə tətbiq olunur.
- `init(title, label_li, aria_li?)` genişləndirmə düyməsinin ekran oxuyucusu adını, panel mətnini və isteğe bağlı sətrdaxili düymələrin ekran oxuyucusu mətnini təyin edir. Üçüncü parametr buraxıldıqda panel mətni təkrar istifadə olunur.
- `unmount()` ölçü izləməsini dayandırır, açılan qatı bağlayır və düymələri silir.
