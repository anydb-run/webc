---
publish: false
---

# Kristal UFO'lar ve Kavisli Yörünge Savaş Uçakları

Bağımsız oyun beş UFO sergiliyor. Savaş uçağını sürükleyerek nişan alın, ateş için basılı tutun. Her isabet bir enerji hücresi düşürür, UFO'lar yatay manevra yapar.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field`, soru tarafının ürettiği 5761 baytlık veridir; hareket başlangıç fazını ve iç içe depolanan desen parlaklığını içerir. Bileşen doğru cevaba, lejanta veya ağa erişmez.
- `onBreak(commands, input, x, y)` komut kaydını, girdi türünü ve kırılma konumunu alır. Koordinat sistemi 1000 × 1200'dür. Süre dolunca `onExpire()` tetiklenir. İki sonuçtan yalnızca biri tetiklenir.
- `setActive(false)` tuşu serbest bırakır ve çizimi durdurur; zaman akmaya devam eder. Kaldırma işlemi için `drop()` kullanılır.
- WebGPU; nebula, kristal yansıması ve UFO kabuğundan sorumludur. Dinamik efektlerin azaltılması, cihaz kaybı veya WebGPU yokluğunda düz UFO'lar, desenler ve aynı işlemler korunur.
- Metinler bileşen sözlüğü tarafından sağlanır. Kaydırma çubuğu ve açıklama ortak bir yatay orta noktayı paylaşır; dil değiştirilince metin, erişilebilirlik adları ve geri sayım rakamları yerinde güncellenir.
