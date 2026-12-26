# Teks 3D Pelbagai Bahasa

Terjemahan dan tanda glif diserakan secara serentak; susun dahulu garis pepenjuru pada lapisan draf, angkat pelapik yang lebih rendah dan rangka berlubang lapisan atas yang lebih tinggi, kemudian suntih warna pepejal dari bawah ke atas. Semasa digabungkan, lapisan draf pudar; garis pepenjuru hanya muncul di dalam strok lapisan draf, manakala ruang glif kekal telus. Pelayar menguruskan fon, ligatur dan turun baris; teks berbilang baris membatasi tinggi angkat mengikut tepi atas glif sebenar.

Cukup letakkan satu `.Brief` yang hanya mengandungi teks di sebelah [logotip kata 3D](../../../Word3d/i18n/zh/README.md). Apabila digunakan secara berasingan, hos menyediakan peranti, [parameter logotip kata](../../../wgpu/draft/letter.js) dan gelung bingkai.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Sebelum penginisialisasian, tulis tiga warna gradien permukaan dan warna dinding sisi ke dalam `pose`. Setiap bingkai, kemas kini parameter dan panggil `draw(progress, force)`; kemajuan penulisan merentasi 0 hingga 1. Perubahan saiz, fon, dan terjemahan akan membangkitkan hos untuk menyusun semula.
- Selepas kanvas dihantar, ia mengambil alih nod teks asal tanpa memerlukan lapisan teks kedua. Panggil `hide()` apabila hos tidak kelihatan atau untuk mengurangkan kesan dinamik, dan panggil `dispose()` semasa pelepasan. Teks kosong, kandungan berbilang nod, dan persekitaran yang tidak dapat mewujudkan kanvas terus menggunakan susun atur asal.
- [Strok Mandarin](../../js/han.js) hanya mengawal urutan penampilannya. Setiap pasangan digit heksadesimal mengikutnya menunjukkan koordinat melintang dan menegak; spasi menandakan mengangkat pen. Aksara yang tidak dikonfigurasikan dikembangkan mengikut urutan bacaan di sepanjang gergam, dan strok bersambung serta simbol gabungan mengekalkan susunan baris penuh.
