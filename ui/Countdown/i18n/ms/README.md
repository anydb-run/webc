# Kiraan detik lingkaran

Lengkung bulatan hitam akan memendek mengikut masa, manakala nombor saat yang tinggal dipaparkan di tengah. Ia boleh diletakkan di sebelah teks butang atau digunakan secara berasingan.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` mengembalikan fungsi permulaan dan fungsi nyahpasang. Fungsi ini akan memanggil balik serta-merta semasa dimulakan, kemudian dikemas kini setiap saat, dan apabila tamat, ia memanggil balik `0` serta menyembunyikan lingkaran.
- `init(seconds, end?)` menerima jumlah saat dan cap masa tamat pilihan (dalam milisaat). Jika cap masa tamat tidak dinyatakan, kiraan detik bermula dari masa sekarang. Untuk menyambung semula kiraan detik sedia ada, hantar jumlah saat dan cap masa tamat yang asal; lengkung bulatan akan mengekalkan kemajuan semasa.
- Memanggil `init` sekali lagi akan menggantikan kiraan detik sebelumnya. `init(0)` akan menamatkan kiraan detik serta-merta, manakala `unmount()` akan memadamkan pemasa dan membuang lingkaran.
