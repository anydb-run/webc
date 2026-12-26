# Tətikləyici düymənin yaxınlığında üzən paneli açın və bağlanma anını idarə edin

Select, SelectSearch, DropMenu və InputDate komponentləri tərəfindən təkrar istifadə oluna bilər. Lg-nin LgPanel stili ilə birləşdirildikdə kənarlıq, yumru bucaqlar, fon və kölgə vahid görünüş alır. Üzən panel brauzerin ən üst qatında yerləşdirilir ki, sürüşdürmə konteyneri tərəfindən kəsilməsin. Məzmunu, rolu, tətikləyici hadisəni və panel açıldıqdan sonra fokusun yönləndirilməsini çağırıcı tərəf müəyyənləşdirir.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` tətikləyici düymə `trigger` və üzən panel `menu` elementlərini ehtiva edir. Dördüncü parametr mövqeləndirmə elementi göstərməyə imkan verir; standart olaraq düymədən istifadə olunur.
- Bəşinci parametr `fit(menu, width, height)` qəfəsini xarici sətrin eninə və mövcud hündürlüyə uyğun dəyişə bilər; panelə üst tərəfdə yerləşdirməyə üstünlük verilir.
- `isOpen()` vəziyyəti yoxlayır. Tətikləyici elementin `aria-expanded` atributu panelin açılıb-açılmadığını göstərir; üzən panelin stilini `:popover-open` seçicisi ilə müəyyənləşdirmək olar. `position()` məzmun dəyişdikdən sonra paneli yenidən mövqeləndirir.
- `close()` paneli yığır, `dismiss()` isə fokusun düyməyə qaytarılmasını da təmin edir. Esc düyməsinə basmaq `dismiss()` ilə eyni nəticəni verir. Panel xaricə klikləndikdə, fokus xaricə keçdikdə, xarici konteyner sürüşdürüldükdə və ya pəncərənin ölçüsü dəyişdikdə yığılır.
- `unmount()` paneli yığır və dinləmələri təmizləyir; elementin silinməsini çağırıcı tərəf həyata keçirir.
