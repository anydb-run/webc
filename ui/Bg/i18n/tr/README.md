# Kusursuz ipek yumuşaklıkta kanvas arka planı

Tüm site için standartlaştırılmış açık gri-beyaz ipek yumuşaklıkta arka planı ve temel düzen sıfırlamasını sağlar; `.Bg` sınıfı ile bağımsız kanvas kapsayıcılarında yeniden kullanılabilir.

## Temel entegrasyon noktaları

Uygulama giriş noktasında bir kez `import './ui/Bg/_.js'` içe aktarmanız, tüm sayfa arka planı ve yazı tipi kurallarını uygulamak için yeterlidir. Yerel kapsayıcılar için `Bg` sınıfını kullanın. Bağlama geri çağrısı veya kaldırma sapı yoktur.

## Kullanım örneği

```js
const canvas = $div('Bg')
```

## Stil açıklaması

- `@layer base` içinde `html, :host` için küresel sans-serif değişken yazı tipi `t`, akıcı kaydırma ve yazı tipi ince ayarı bir arada ayarlanarak bileşen yerel önceliklerinin üzerine yazılması önlenir
- `html, body` için sabit görünümlü arka plan `svg/bg.svg` ve ana mürekkep rengi `var(--c-ink, #111)` otomatik olarak ayarlanır
- `code, kbd, samp, pre` ve `.Mono` yardımcı sınıfı (`.Mono > input` / `.Mono > textarea` dahil) için monospace yazı tipi `c` bir arada yapılandırılır ve form denetimleri için `font-family: inherit` etkinleştirilir
- `.Bg` stil sınıfı, yerel blokların arka plan dolgusu için doğrudan kullanılabilir
