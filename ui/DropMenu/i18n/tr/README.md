# Açılır işlem menüsü

Üçgen düğmeyle işlem menüsünü genişletin. Menü, tarayıcının en üst katmanında görüntülenir ve bir açılır pencere veya kaydırılabilir liste içine yerleştirilebilir. Menünün dışına tıklandığında veya liste kaydırıldığında otomatik olarak daralır.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Daha fazla işlem', ['Yeniden adlandır', 'Kopya oluştur'])
```

- `DropMenu` metin tabanlı işlemler için uygundur. Tek öğede simge ve metin birlikte ortalanır. Çok öğeli menüde genişlik en uzun satıra göre belirlenir ve metinler sola hizalanır.
- Her menü öğesi `[geri çağırma, simge stil sınıfı?]` biçimindedir. Bir sınıf adı iletildiğinde, simgeyi ayarlamak için `.sınıfAdı > .Ico` kullanılabilir.
- Üçüncü parametre, tetikleyici düğmenin stil sınıf adıdır. `DropMenu` varsayılan olarak `BtnIco` kullanır.
- `$i18n` geri çağırmasında `init(menüAdı, menüÖğesiMetinListesi)` çağrılarak dil değiştirilebilir. Düğme ve menü aynı erişilebilirlik adını paylaşır; imleç üzerine getirildiğinde ipucu balonu gösterilmez.
- Yukarı/aşağı yön tuşlarıyla menüyü açın veya odağı taşıyın; Enter ile yürütün, Esc ile menüyü kapatıp tetikleyici düğmeye dönün.
- `unmount()` çağrılarak bileşen ve dinleyiciler kaldırılır.

## Entegrasyon noktaları

Önce her öğe için tıklama geri çağırmasını sağlayın, ardından `init(tetikleyici, etiket_li)` ile düğme ve menü öğesi adlarını aynı sırada ayarlayın. Sadece dil değiştirirken etiketleri yeniden belirlemek yeterlidir. Kaldırma sırasında `unmount()` çağırın.

## Parametreler ve dışa aktarımlar

- Varsayılan olarak `DropMenu(dom, item_li, cls = 'BtnIco')` dışa aktarılır ve `[init, unmount]` döndürür. Her öğe `[pick, iconClass?]` biçimindedir; `cls`, tetikleyici düğmenin stil sınıf adıdır.
- Adlandırılmış olarak `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` dışa aktarılır ve `[init, buttons, unmount]` döndürür. `panel_cls` panel sınıf adı ekler, `fit(menu, width, height)` katman düzenini ayarlar, `nextRow(buttons, index, delta)` çok satırlı ızgarada yön tuşu hareketlerini yönetir.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` oluşturulmuş menü öğesi düğümünü alır ve `[init, unmount]` döndürür. Seçim yapıldıktan sonra önce menü kapatılır, ardından `onPick(index)` çağrılır ve bağlantının yerel yönlendirmesi korunur. Harici bağlantı menüleri doğrudan [LinkMenu](https://webc.site/zh/ui/LinkMenu) bileşenini kullanabilir.

Simge paneli için [DropGrid](https://webc.site/zh/ui/DropGrid), düğmeleri otomatik düzenlemek için [DropBar](https://webc.site/zh/ui/DropBar), mevcut öğeyi belirtmek için [DropChoice](https://webc.site/zh/ui/DropChoice) kullanılır.
