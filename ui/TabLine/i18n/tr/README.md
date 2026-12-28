# Kısa alt çizgi etiket çubuğu

`webc add TabLine` komutunu çalıştırın. "Son okumalar" ve "Favorilerim" gibi aynı alanda birden fazla görünüm arasında geçiş yapmak için uygundur. Mevcut etiket, koyu renkli metin ve kısa alt çizgi ile belirtilir. Kendi içerik panelinizi eklemeniz veya seçimi kaydetmeniz gerekiyorsa [Tab](https://webc.site/zh/ui/Tab) bileşenini kullanabilirsiniz.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Okuma Geçmişi', ['Son okumalar', 'Favorilerim'])
```

- `TabLine(dom, value_li, active_val, onChange)` etiketleri sırayla yükler; değerler sayı veya dize olabilir. Sayfa başlangıç içeriğini kendisi render eder.
- `init(title, label_li)` etiket çubuğunun erişilebilirlik adını ve her bir öğenin metnini tek seferde ayarlar. Dil değiştirildiğinde yeniden çağrıldığında seçili öğeyi ve odağı korur.
- Etiketler arasında tıklama veya sağ/sol yön tuşlarıyla geçiş yapabilirsiniz; `Home` ve `End` tuşları başa ve sona taşır. Seçilen değer değiştiğinde `onChange(value, keyboard)` çağrılır ve geri dönüş değeri gerekmez. `keyboard` parametresi, yön tuşları veya başlangıç/son tuşları aracılığıyla geçiş yapıldığını belirtir; bu, form yeniden oluşturulduktan sonra odağı geri getirmek için kullanışlıdır.
- `setVal('saved')` ile manuel olarak geçiş yapabilirsiniz; `setVal('saved', false)` yalnızca seçili durumunu senkronize eder. Sayfadan ayrılırken `unmount()` çağrılmalıdır.

[Auth](https://webc.site/zh/ui/Auth), bu bileşeni [DropChoice](https://webc.site/zh/ui/DropChoice) ile birleştirir. Telefon şifresi ve SMS ile giriş için tek bir etiket kullanılır; açılır menü mevcut giriş yöntemini belirtir.
