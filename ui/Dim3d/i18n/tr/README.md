# Mühendislik Çizimlerinde Boyut İşaretleme Örtük Katmanı

WebGPU çizim düzlemiyle uyumlu, gerçek zamanlı sayısal işaretleme gösteren vektörel örtük katman. Yüksek çözünürlüklü ekranlarda netlik korunur; ek doku VRAM veya shader maliyeti yoktur. Cetvel geri çekildikten sonra düğüm otomatik olarak kaldırılır.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host`, örtük katmanı taşıyan konteynerdir; `spec_li`, boyut işaretleme demeti dizisi `[x, y, value_units, align, prefix]` şeklindedir; burada `align` değeri `0` (sol hizalı), `1` (ortalanmış), `2` (sağ hizalı) olur; `prefix` isteğe bağlıdır (örn. çap sembolü `Ø `).
- Seçenekler `opt`: `span` (görünüm çerçevesi kenar uzunluğu, varsayılan `128`), `font_size` (SVG kullanıcı birimi yazı boyutu, varsayılan `3.25`), `ink` (RGB normalize edilmiş dizi), `flip_y` (WebGPU pozitif-yukarı eksen uyumu için Y ekseni ters çevrilecek mi, varsayılan `true`), `count` (ilerlemeye göre kayan sayaç, varsayılan `true`), `slide` (kaydırma ofseti, varsayılan `1.6`), `decimals` (ondalık basamak sayısı, varsayılan `2`).
- `update(prog_li, unit?, alpha?)`: Her öğe için `0..1` ilerleme oranı ve gerçek zamanlı ölçekleme faktörüne göre sayıları ve konumları günceller; ilerleme `1` değerine yaklaştığında kesin son değere otomatik olarak sabitlenir, değişiklik yoksa DOM yazımı atlanır; karede güncelleme olup olmadığını döndürür.
- Sınır koşulları: Birim eki gösterilmez; sayaç titremesini önlemek için sabit genişlikli rakamlar kullanılır. Tüm işaretleme opaklığı `0.002` eşiğinin altına düştüğünde `<svg>` düğümü otomatik olarak kaldırılır; `unmount()` idempotent olarak çağrılabilir.
