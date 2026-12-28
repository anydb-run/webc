# Üst çubuk dış bağlantı menüsü

Kod barındırma platformlarını, sosyal medya hesaplarını veya diğer dış bağlantıları tek bir düğme altında toplayın. Her bağlantı yeni bir sekmede açılır; adresi tarayıcının sağ tık menüsüyle de kopyalayabilirsiniz.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` bağlantıları iletilen sıraya göre görüntüler. Her öğe `[anahtar_adı, adres]` formatındadır; lütfen yalnızca güvenilir HTTP veya HTTPS adresleri iletin.
- Boş bir listede düğme gösterilmez. Yalnızca bir öğe varsa, simgeye tıklanınca bağlantı doğrudan açılır. Birden fazla öğe varsa, düğmeye tıklanarak ya da yukarı/aşağı ok tuşları kullanılarak menü açılır; ardından ok tuşlarıyla seçim yapılır ve Enter tuşuyla bağlantı açılır. Esc tuşuna basarak menüyü kapatın ve odağı düğmeye geri getirin.
- `github` ve `atomgit` varsayılan olarak simge ve platform adını içerir. Diğer anahtarlar varsayılan olarak zincir simgesi ve anahtar adını gösterir. Anahtar adı aynı zamanda bağlantının CSS sınıf adıdır; `:is(.LinkMenu.bsky, .LinkMenu .bsky)` kullanarak `--link-icon: url('./svg/bsky.svg')` ayarlayabilirsiniz.
- `$i18n` geri çağırma içinde `init(menü_adı, bağlantı_adları_listesi)` çağrılarak adlar orijinal sırayla güncellenebilir ve odak korunabilir. Bağlantı adları listesi belirtilmezse varsayılan adlar kullanılır. Tek bir bağlantı durumunda, listenin ilk öğesi düğme adı olarak kullanılır.
- `unmount()` menüyü kapatır, düğümü ve dinleyicileri kaldırır; tekrar tekrar çağrılabilir.
