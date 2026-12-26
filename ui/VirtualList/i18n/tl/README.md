# VirtualList – Virtual na Listahan

Kasama ang `Scroll`, i-render lang ang nakikitang bahagi ng mahabang listahan; sinusuportahan ang line wrap at mga grid row na may pantay-pantay na taas. Ang demo ay may sampung libong record.

Ang `VirtualList(view, list, estimate, render, grid = false)` ay nagbabalik ng `{ init, reveal, unmount }`.

- Ang `view` ay tinatanggap na `scrollView(inner)`; ang `list` ay ang elementong naglalaman ng mga opsyon, na kadalasan ay ang `inner` mismo.
- Ang `estimate` ay tinatayang taas ng bawat row sa pixel, na hindi kasama ang gap sa pagitan ng grid. Para sa multi-column grid, ipasa ang `grid = true`.
- Ang `render(start, end)` ay sabay-sabay na ina-update ang mga direct child element; kasama sa saklaw ang `start` pero hindi ang `end`. Kapag nag-click, idagdag ang `start` sa local index.
- Ang `init(count)` ay nagre-reset ng posisyon pagkatapos magbago ang data. Kapag 32 o mas kaunti ang items, direktang i-render ang lahat.
- Ang `reveal(index, block)` ay nagpo-position sa tinukoy na item; sa default, i-scroll lang ang kinakailangang distansya, pero maaari ring ipasa ang `'center'` para i-center.
- Ang `unmount()` ay nag-aalis ng mga listener at ibinabalik ang placeholder style; ang mga child element ng listahan ay pinamamahalaan ng caller.
