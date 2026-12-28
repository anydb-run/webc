# Daftar dengan Prioritas dan Menu Operasi

Ditampilkan dari prioritas tertinggi ke terendah. Item dengan prioritas yang sama tetap mempertahankan urutan aslinya. Cocok untuk menempatkan akun saat ini atau kontak utama di baris pertama. Daftar asli tidak akan diubah.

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

`render(item, { row, tools, menu, un_li })` dieksekusi sekali untuk setiap data. Lampirkan konten utama ke `row`, dan avatar atau tombol tambahan ke `tools`. Area alat akan dihilangkan secara otomatis jika kosong.

`menu([[pick, iconClass?], ...])` menggunakan [DropMenu](https://webc.site/zh/ui/DropMenu). Setelah dipilih, panggil `pick(trigger)`. `init(title, label_li)` yang dikembalikan dapat memperbarui teks secara langsung. Tambahkan listener tambahan dan fungsi pembersihan komponen anak ke `un_li`, lalu panggil `unmount()` saat meninggalkan halaman.

## Parameter dan Ekspor

`ManageList(dom, item_li, priority, render)` mengembalikan fungsi unmount.

- `dom` adalah kontainer pemasangan, `item_li` adalah array data asli, `priority(item)` mengembalikan nilai prioritas numerik. Data diurutkan secara stabil dari tertinggi ke terendah, dan array asli tidak akan diubah.
- `render(item, context)` membuat konten untuk setiap data. `context` berisi `row`, `tools`, `menu`, dan `un_li`. `row` adalah node baris utama, `tools` adalah node area alat, dan `un_li` mengumpulkan listener dan fungsi pembersihan komponen anak.
- `menu(action_li)` membuat menu operasi. Setiap item dalam `action_li` berbentuk `[pick, iconClass?]`. Fungsi ini mengembalikan fungsi inisialisasi DropMenu `init(title, label_li)`.
