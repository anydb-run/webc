# WebC · Web Bileşen Çerçevesi

Çerçevesiz, minimal fonksiyonel web bileşen sistemi ve çok dilli statik site oluşturma araç zinciri.

Her modül, kaynak kodu, stiller, çok dilli terim kayıtları ve önizleme girişini içeren bağımsız bir dizinde saklanır; sıfır npm bağımlılığına sahip, doğrudan indirilip değiştirilebilir veya çevrimiçi adres üzerinden içe aktarılabilen yerel ESM çıktıları olarak derlenebilir.

Derleyici, `$i18n` çağrılarını tanımlamak ve yeniden yazmak için [Yuku](https://www.npmjs.com/package/yuku) kullanır. Geliştirme sırasında tuş adlarına göre kelimeler alınır, yayınlama sırasında ise tuş dizinlerine göre kelimeler alınır; dil değiştirildiğinde arayüz metinleri olduğu yerde yenilenir.

## Hızlı Başlangıç

Küresel komut satırı aracını yükleyin ([Bun](https://bun.sh/) öncesinde kurulu olmalıdır):

```sh
bun i -g @webc.site/cli
```

Siteyi başlatın, bileşen oluşturun, yerel önizleme yapın, ortak bileşenleri gerektiğinde içe aktarın ve statik site derleyin:

```sh
# Çalışma alanı dizininde yeni bir site başlatın (webc ve skill'i eşzamanlı klonlayın/güncelleyin ve otomatik sembolik bağlantı oluşturun)
webc init my-site

# Yeni bileşen iskeletini oluşturma
webc new Alert

# Sergi sitesini veya tek bileşen önizlemesini başlatın (http://127.0.0.1:3000 adresinden erişin)
webc dev
webc dev Copy

# Ortak bileşenleri ve bağımlılıklarını ext/webc dizinine indirin (package.json değiştirilmez)
webc add Copy Toast

# Bağımsız bileşen paketini iki aşamada derleyin (dist/dl indirilebilir kaynak, dist/pub çevrimiçi içe aktarma ve npm paketi)
webc dl
webc pub

# Statik siteyi derleyin ve önizleyin
webc site --preview
```

İkinci aşamanın derleme çıktısını tarayıcıda veya ön yüz kodunda doğrudan içe aktarabilirsiniz (saf stil bileşenleri yalnızca yan etki olarak içe aktarılır):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

WebC kaynak deposu içinde geliştirme yaparken:

```sh
bun i
bun dev
bun test
```

## Belge Gezgini

Hızlı Başlangıç:

- [Site oluşturma ve geliştirme](./start/init.md): Araç kurulumu, site başlatma, dizin görevleri ve yerel geliştirme komutları
- [Site yapılandırması ve belge organizasyonu](./start/site.md): `site.nt` yönlendirme, `index.nt` ile `name.md` gruplaması ve şablon geçersiz kılma
- [Bileşen yeniden kullanımı ve sembolik bağlantı yönetimi](./start/add.md): `webc add` ile sembolik bağlantı üzerinden ortak bileşenleri ve aktarılabilir bağımlılıkları yeniden kullanım

Bileşen geliştirme:

- [Bileşen geliştirme akışı](./guide/dev.md): Dört katmanlı yeniden kullanım mimarisi, iskelet oluşturma, mantık yazımı ve kabul süreci
- [Stil ve sorunsuz tasarım kuralları](./guide/styl.md): `Lg`/`Bg`/`Btn` temel sistemi, sınıf adı çakışma önleme ve sıvı cam standardı
- [Demo yazma ve hata ayıklama kılavuzu](./guide/demo.md): Sıfır arka uç önizleme, gerektikçe çok dillilik, canlı güncelleme ve tarayıcı kabul listesi
- [Derleme dönemi çok dillilik ve belge kuralları](./guide/i18n.md): Terim kaydı biçimi, `$i18n` makrosu, dinamik veri kaynağı güncellemesi ve `webc tran` otomatik çeviri
- [Bileşen sayfası](../../ui/): Tüm yayınlanmış modülleri ve gerçek zamanlı etkileşimli demoları görüntüleme

Derleme ve iş birliği:

- [Bileşen iki aşamalı dağıtımı ve çevrimiçi içe aktarma](./ship/pack.md): `webc dl`, `webc pub`, çevrimiçi URL içe aktarma ve bağımsız terim derlemesi
- [Statik site derleme ve dağıtımı](./ship/deploy.md): `page`, `s3`, `app` olmak üzere üç mod, indeks üretimi ve gönderim öncesi kontrol noktası
- [Yapay zekâ iş birliği ve Skill standardı](./ship/skill.md): `webc.skill` otomatik entegrasyonu, standart listesi ve iş birliği döngüsü

## Paket yapısı ve dizinler

- [@webc.site/3d](../../pkg/3d/): WGSL gölgeleyici sıkıştırıcısı, Rspack yükleyici ve WebGPU doğrulama aracı, ayrıntılar için [Üç boyutlu araç belgeleri](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): İskelet, hata ayıklama, çeviri, iki aşamalı dağıtım, bileşen indirme ve site oluşturma komut satırı, ayrıntılar için [Komut satırı belgeleri](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): `$i18n` söz ağacı derleyicisi, bağımlılık taramacısı ve `.nt` dil paketi doğrulayıcısı
- [@webc.site/pugc](../../pkg/pugc/): Pug izomorfik şablon derleyicisi, sunucu taraflı HTML ve tarayıcı taraflı artımlı DOM modülü üretir
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus doğrulaması, başlatma üreteci ve `$i18n` derleme dönüşümünü bütünleştiren [Rsbuild](https://rsbuild.dev/) eklentisi
- [@webc.site/site](../../pkg/site/): Pug ve Markdown tabanlı statik site ve çok dilli paket bölme motoru, ayrıntılar için [Site derleme arayüzü](../../pkg/site/i18n/zh/README.md)

Dizin görevleri:

- `ui/<modül_adi>/`: Bağımsız olarak referans alınabilir ve indirilebilir tüm birincil modüller; saf JS araçları (camelCase adlandırma), temel stiller (PascalCase saf stil yan etki girişi) ve etkileşimli / tipografi / 3B bileşenleri (PascalCase, `demo/` ve `i18n/<dil>/` içerir) olarak sınıflandırılır. Tam liste [Bileşen sayfası](../../ui/) adresindedir.
- `site/`: Sergi site montaj katmanı, [site.nt](../../site/site.nt) ve Pug şablonları temelinde tüm site iskeletini ve etkileşim adalarını kurar.

## Yapay zekâ için Skill standardı

Paylaşılan standart deposu `webc.skill`, programlama ajanlarına yönelik özlü kuralları içerir. `webc init my-site` komutunu çalıştırmak veya alt bir sitede `bun i` (bu komut `webc hook install` işlemini tetikler) komutunu çalıştırmak, her ikisi de üst dizindeki `../webc` ve `../skill` dizinlerini eş zamanlı olarak klonlar veya günceller ve otomatik olarak göreceli sembolik bağlantılar oluşturur. Standartların tam listesi ve iş birliği süreci için [Yapay Zeka İş Birliği ve Skill Standartları](./ship/skill.md) belgesine bakın. Geliştirmeye başlamadan önce WebC kök dizininde [`./misc/compList.js`](../../misc/compList.js) komutunu çalıştırarak mevcut bileşenleri görüntüleyin.

## Test ve doğrulama

Depo kök dizininde `bun test` ve `bun run check` komutları çalıştırılır; bunlar `$i18n` derleme dönemi yeniden yazımı, bağımlılık sınır yalıtımı, başsız bileşen çalışma zamanı, Markdown/MathML ayrıştırıcıları, iki aşamalı dağıtım derlemesi ve statik site derlemesini kapsar. Çeviri ve dağıtım kullanımı için ayrıntılı bilgi [Derleme dönemi çok dillilik ve belge kuralları](./guide/i18n.md), [Statik site derleme ve dağıtımı](./ship/deploy.md) ve [Komut satırı belgeleri](../../pkg/cli/i18n/zh/README.md) adreslerinde.
