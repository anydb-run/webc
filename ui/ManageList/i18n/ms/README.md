# Senarai dengan keutamaan dan menu operasi

Memaparkan mengikut keutamaan dari tinggi ke rendah; keutamaan yang sama mengekalkan susunan asal. Sesuai untuk meletakkan akaun semasa atau maklumat hubungan utama pada baris pertama. Senarai asal tidak akan diubah.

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
    init(name, ['Pilih'])
  }
)
```

`render(item, { row, tools, menu, un_li })` dilaksanakan sekali untuk setiap data. Gantung kandungan utama pada `row`, manakala avatar atau butang tambahan pada `tools`. Kawasan alat akan dipadamkan secara automatik apabila kosong.

`menu([[pick, iconClass?], ...])` menggunakan [DropMenu](https://webc.site/zh/ui/DropMenu); selepas dipilih, ia memanggil `pick(trigger)`. `init(title, label_li)` yang dikembalikan boleh mengemas kini teks di tempat. Tambah fungsi pendengar tambahan dan pembersihan subkomponen ke dalam `un_li`; apabila meninggalkan halaman, panggil `unmount()`.

## Parameter dan eksport

`ManageList(dom, item_li, priority, render)` mengembalikan fungsi nyahpasang.

- `dom` ialah bekas gantungan, `item_li` ialah tatasusunan data asal, `priority(item)` mengembalikan keutamaan berangka; data disusun secara stabil dari tinggi ke rendah, dan tatasusunan asal tidak akan diubah.
- `render(item, context)` mencipta kandungan untuk setiap data; `context` mengandungi `row`, `tools`, `menu`, dan `un_li`. `row` ialah nod baris utama, `tools` ialah nod kawasan alat, dan `un_li` mengumpul fungsi pendengar serta pembersihan subkomponen.
- `menu(action_li)` mencipta menu operasi; setiap item dalam `action_li` ialah `[pick, iconClass?]`, dan ia mengembalikan fungsi pemula DropMenu `init(title, label_li)`.
