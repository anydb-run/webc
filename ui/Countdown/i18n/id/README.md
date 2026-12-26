# Hitung Mundur Lingkaran

Busur hitam memendek seiring waktu, dengan detik tersisa ditampilkan di pusat lingkaran. Dapat ditempatkan di samping teks tombol atau digunakan secara mandiri.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` mengembalikan fungsi untuk memulai dan unmount. Saat memulai, callback dipanggil segera, lalu diperbarui setiap detik. Saat berakhir, callback `0` dipanggil dan lingkaran disembunyikan.
- `init(seconds, end?)` menerima total detik dan stempel waktu batas akhir opsional (milidetik). Jika batas akhir diabaikan, penghitungan dimulai dari saat ini. Untuk melanjutkan hitung mundur yang sudah ada, masukkan total detik semula dan batas akhir; busur akan mempertahankan progresnya.
- Memanggil `init` lagi akan menggantikan penghitungan sebelumnya. `init(0)` mengakhiri segera, `unmount()` membersihkan timer dan menghapus lingkaran.
