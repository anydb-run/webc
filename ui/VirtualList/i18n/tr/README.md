# VirtualList Sanal Liste

Sayfa kaydırma elemanı olan `Scroll` ile birlikte kullanılarak uzun listeleri yalnızca görünür aralığa göre render eder; satır sonuna geçme ve eşit yükseklikte ızgara satırlarını destekler. Demo on bin kaydı içermektedir.

`VirtualList(view, list, estimate, render, grid = false)`, `{ init, reveal, unmount }` döndürür.

- `view` parametresi olarak `scrollView(inner)` iletilir; `list`, seçenekleri barındıran elemandır ve genellikle `inner`'ın kendisidir.
- `estimate`, her satırın tahmini yüksekliğini piksel cinsinden belirtir ve ızgara boşluklarını içermez. Çok sütunlu ızgaralar için `grid = true` iletilir.
- `render(start, end)` doğrudan alt öğeleri senkronize olarak günceller; aralık başlangıç noktasını içerir, bitiş noktasını içermez. Tıklama işlemlerinde yerel sıra numarasına `start` değeri eklenmelidir.
- `init(count)`, veri değiştiğinde konumu sıfırlar. 32 öğe ve altı olduğunda tümü doğrudan render edilir.
- `reveal(index, block)` belirtilen öğeye konumlandırır; varsayılan olarak yalnızca gerekli mesafe kadar kaydırma yapar, ortalamak için `'center'` değeri de iletilebilir.
- `unmount()` dinleyicileri kaldırır ve yer tutucu stilleri eski haline getirilir; liste alt öğeleri çağırıcı tarafından yönetilir.
