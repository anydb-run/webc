# Buka lapisan terapung berhampiran butang pencetus dan urus masa penutupannya

Boleh diguna semula oleh Select, SelectSearch, DropMenu dan InputDate. Digabungkan dengan gaya LgPanel daripada Lg untuk menyatukan sempadan, bucu bulat, latar belakang dan bayang-bayang. Lapisan terapung menggunakan lapisan teratas pelayar bagi mengelakkan dipotong oleh bekas tatalan. Pihak yang memanggil bertanggungjawab ke atas kandungan, peranan, peristiwa pencetus dan fokus selepas dibuka.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` mengandungi butang pencetus `trigger` dan lapisan terapung `menu`. Parameter keempat boleh menentukan elemen penentuan kedudukan; secara lalai, butang digunakan.
- Parameter kelima `fit(menu, width, height)` boleh melaraskan saiz grid mengikut lebar baris luar dan ketinggian tersedia, dengan keutamaan dipaparkan di bahagian atas.
- `isOpen()` menyemak status. `aria-expanded` pada elemen pencetus menunjukkan status diperluas, manakala gaya lapisan terapung boleh dipilih menggunakan `:popover-open`. `position()` meletakkan semula kedudukan selepas kandungan berubah.
- `close()` menutup lapisan, manakala `dismiss()` turut mengembalikan fokus kepada butang. Menekan Esc adalah setara dengan `dismiss()`. Lapisan ditutup apabila diklik di luar, fokus dialihkan keluar, baris luar ditatal, atau saiz tetingkap dilaraskan.
- `unmount()` menutup lapisan dan membersihkan pendengar; nod dibuang oleh pihak yang memanggil.
