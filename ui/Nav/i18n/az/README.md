# Şəffaf üzən yuxarıya yapışan naviqasiya paneli

Şəffaf, çərçivəsiz, iki tərəfli slotlu naviqasiya çubuğu; sürüşdürmə konteyneri ilə aşağı sürüşdükdə avtomatik yığılır, yuxarı sürüşdükdə isə üzə çıxır。

## İstifadə nümunəsi

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametrlər və qaytarılan dəyərlər

- `dom`：quraşdırılacaq host düyünü
- `scroll_view`：seçimli sürüşdürmə izləmə konteyneri; ötürüldükdə aşağı sürüşdükdə yığılma və yuxarı sürüşdükdə göstərmə aktivləşir
- `[left, right, unmount]` qaytarır：sol və sağ slot konteynerləri və quraşdırmadan çıxarma təmizləmə funksiyası
