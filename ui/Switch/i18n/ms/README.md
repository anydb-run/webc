# Tukar satu tetapan

Klik teks, klik suis, atau fokus kemudian tekan Space untuk menukar. Suis menggunakan kotak semak asli, menyokong penghantaran borang, penetapan semula, dan operasi papan kekunci.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Avatar sedia ada')
```

- `Switch(dom, checked, onChange)` dimatikan secara lalai. Apabila pengguna menukar, ia akan memanggil `onChange(checked)` pilihan dan menghantar nilai boolean.
- `init(text)` menetapkan label yang boleh dilihat dan nama untuk pembaca skrin. Ia boleh dipanggil semula apabila menukar bahasa, dan status suis akan kekal tidak berubah.
- Gunakan `input.checked` untuk membaca atau menetapkan status. Pemberian nilai melalui kod tidak akan mencetuskan pemanggilan balik. Tetapkan `input.disabled = true` untuk melumpuhkan suis buat sementara waktu.
- Panggil `unmount()` untuk membuang nod dan pendengar peristiwa.
