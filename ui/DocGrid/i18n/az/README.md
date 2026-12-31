# Reaktiv sənəd və səhifə düzənin uyğunlaşması skeleti

Sırf üsluba əsaslanan reaktiv şəbəkə sistemi, `Lg` düzən nişanlarından istifadə edərək `.PageW` maksimum enli uyğunlaşdırılmış çərçivəni, üç sütunlu sənəd (.DocGrid) və iki sütunlu nümayiş (.Col2) düzən standartlarını təmin edir.

## Birləşdirmənin əsas nöqtələri

Səhifənin giriş nöqtəsində üslubları idxal edin və mövcud düyünləri sol panel, əsas mətn, məzmun tərkibi sırası ilə yerləşdirin. Məzmun tərkibi olmadıqda konteynerə `NoToc`, sol panel olmadıqda isə `NoSide` əlavə edin. Kırılma nöqtələrindəki keçid CSS tərəfindən idarə olunur; səhifədə pəncərə ölçüsü dinamiklərini qeydiyyatdan keçirmək tələb olunmur.

## İstifadə nümunələri

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Üslub siniflərinin izahı

- `.PageW`：`--w-max` (default `1360px`) və `--pad-x` parametrlərindən yenidən istifadə edir, `.Nav` ilə solda və sağda piksel dəqiqliyində hizalanmanı qoruyur (yan panel və digər elementlər üçün artıq mənfi margin kompensasiyası tələb olunmur)
- `.DocGrid` əsas mətnin iki panel arasındakı qalan eni tutmasını təmin edir. Sol panelin maksimum eni `236px`, məzmun tərkibinin maksimum eni `216px`-dir və müvafiq olaraq konteyner eninin `34%` və `24%` həddi ilə məhdudlaşdırılır. Baxış sahəsi eni `1100px`-dən çox olmadıqda sağdakı `.Toc` gizlədilir, `760px`-dən çox olmadıqda isə tək sütuna yığılır.
- `.DocGrid.NoSide`：sol tərəfdə naviqasiya olmadıqda iki sütunlu düzülüş
- `.DocGrid.NoToc`: Sağ tərəfdəki məzmun yoxdursa sağ sütun boşaldılır və əsas mətn sahəsi qalan eni istifadə edə bilər (.WideSide və .NoSide ilə birləşdirilə bilər)
- `.DocGrid.WideSide` sol panelin maksimum enini `252px`-ə qədər artırır; zaman xətti kartları üçün uyğundur. Baxış sahəsi eni `1180px`-dən çox olmadıqda məzmun tərkibi gizlədilir, `860px`-dən çox olmadıqda isə tək sütuna yığılır.
- `.Col2` Flex vasitəsilə iki `.Col` alt sütununun bərabər enli olmasını təmin edir. Baxış sahəsi eni `900px`-dən çox olmadıqda iki sütun şaquli yerləşdirilir.
