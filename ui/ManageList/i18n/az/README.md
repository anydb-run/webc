# Prioritetli və əməliyyat menyusu olan siyahı

Yüksək prioritetdən aşağıya doğru göstərilir, eyni prioritetə malik elementlərin ilkin ardıcıllığı qorunur. Cari hesabı və ya əsas əlaqə vasitəsini ilk sətirdə yerləşdirmək üçün uyğundur. İlkin siyahı dəyişdirilmir.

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

`render(item, { row, tools, menu, un_li })` hər bir məlumat elementinə görə bir dəfə icra olunur. Əsas məzmunu `row`-a, avatarı və ya əlavə düymələri isə `tools`-a yerləşdirin. Alət bölməsi boş olduqda avtomatik gizlədilir.

`menu([[pick, iconClass?], ...])` [DropMenu](https://webc.site/zh/ui/DropMenu) komponentindən istifadə edir, seçim edildikdən sonra `pick(trigger)` çağırılır. Qaytarılan `init(title, label_li)` mətni olduğu yerdə yeniləyə bilər. Əlavə dinləmələri və alt komponentlərin təmizləmə funksiyalarını `un_li`-yə əlavə edin; səhifədən çıxarkən `unmount()` çağırın.

## Parametrlər və ixraclar

`ManageList(dom, item_li, priority, render)` söndürmə funksiyasını qaytarır.

- `dom` yerləşdirmə konteyneridir, `item_li` ilkin məlumat massividir, `priority(item)` ədədi prioritet qaytarır; elementlər yüksək prioritetdən aşağıya doğru sabit şəkildə sıralanır, ilkin massiv dəyişdirilmir.
- `render(item, context)` hər bir məlumat elementi üçün məzmun yaradır; `context` tərkibinə `row`, `tools`, `menu` və `un_li` daxildir. `row` əsas sətr düyünü, `tools` alət bölməsi düyünü, `un_li` isə dinləmələri və alt komponentlərin təmizləmə funksiyalarını toplayır.
- `menu(action_li)` əməliyyat menyusu yaradır; `action_li`-nin hər bir elementi `[pick, iconClass?]` formatındadır. DropMenu-nun başlanğıc funksiyası `init(title, label_li)` qaytarılır.
