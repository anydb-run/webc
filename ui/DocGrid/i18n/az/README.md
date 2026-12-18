# Reaktiv sənəd və səhifə düzənin uyğunlaşması skeleti

Sırf üsluba əsaslanan reaktiv şəbəkə sistemi, `Lg` düzən nişanlarından istifadə edərək `.PageW` maksimum enli uyğunlaşdırılmış çərçivəni, üç sütunlu sənəd (.DocGrid) və iki sütunlu nümayiş (.Col2) düzən standartlarını təmin edir.

## İstifadə nümunələri

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Üslub siniflərinin izahı

- `.PageW`：`--w-max` (default `1360px`) və `--pad-x` parametrlərindən yenidən istifadə edir, `.Nav` ilə solda və sağda piksel dəqiqliyində hizalanmanı qoruyur (yan panel və digər elementlər üçün artıq mənfi margin kompensasiyası tələb olunmur)
- `.DocGrid`: Üç sütun `.PageW` enini tam doldurur (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), dar ekranlarda sağ tərəfdəki `.Toc` avtomatik yığılıb birtorlu düzənə keçir
- `.DocGrid.NoSide`：sol tərəfdə naviqasiya olmadıqda iki sütunlu düzülüş
- `.DocGrid.NoToc`: Sağ tərəfdəki məzmun yoxdursa sağ sütun boşaldılır və əsas mətn sahəsi qalan eni istifadə edə bilər (.WideSide və .NoSide ilə birləşdirilə bilər)
- `.DocGrid.WideSide`: Sol sütunu genişləndirir (`--w-side-wide`, zaman xətti kartları üçün məzmun uyğundur), `860px`-dən aşağı ekranlarda birtorlu düzənə keçir
- `.Col2`：bərabər enli iki sütunlu konteyner（`.Col` alt sütunları ilə birlikdə istifadə olunur），`900px`-dən aşağı ekranlarda birtorlu düzülüşə keçir
