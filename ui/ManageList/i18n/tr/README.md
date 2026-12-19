# Öncelik ve işlem menüsü içeren liste

Öncelik yüksekten düşüğe sıralanarak görüntülenir; aynı önceliğe sahip öğeler orijinal sırasını korur. Mevcut hesabı veya ana iletişim bilgilerini ilk satıra yerleştirmek için uygundur. Orijinal liste değiştirilmez.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Seç'])
  }
)
```

`render(item, { row, tools, menu, un_li })` her veri öğesi için bir kez çalıştırılır. Ana içeriği `row`a, avatarı veya ek düğmeleri `tools`a ekleyin. Araçlar alanı boş olduğunda otomatik olarak gizlenir.

`menu([[pick, iconClass?], ...])` [DropMenu](https://webc.site/zh/ui/DropMenu) bileşenini kullanır; seçim yapıldığında `pick(trigger)` çağrılır. Dönen `init(title, label_li)` metni yerinde güncelleyebilir. Ek dinleyicileri ve alt bileşen temizleme işlevlerini `un_li`ye ekleyin; sayfadan ayrıldığında `unmount()` çağrılır.

## Parametreler ve dışa aktarımlar

`ManageList(dom, item_li, priority, render)` bir kaldırma işlevi döndürür.

- `dom` bağlanacak kapsayıcı, `item_li` orijinal veri dizisidir; `priority(item)` sayısal bir öncelik döndürür, öğeler yüksekten düşüğe kararlı şekilde sıralanır ve orijinal dizi değiştirilmez.
- `render(item, context)` her veri öğesi için içerik oluşturur; `context` içinde `row`, `tools`, `menu` ve `un_li` bulunur. `row` ana satır düğümü, `tools` araçlar alanı düğümü, `un_li` dinleyicileri ve alt bileşen temizleme işlevlerini toplar.
- `menu(action_li)` bir işlem menüsü oluşturur; `action_li`deki her öğe `[pick, iconClass?]` biçimindedir ve DropMenu'nun `init(title, label_li)` başlatma işlevini döndürür.
