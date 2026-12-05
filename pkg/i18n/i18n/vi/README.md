# @webc.site/i18n

Trạng thái runtime đa ngôn ngữ nhẹ nhàng, hỗ trợ cross-Web và [Lynx](https://lynxjs.org/), cùng bộ tải theo yêu cầu.

Sử dụng `globalThis[Symbol.for('webc:i18n')]` để chia sẻ bus trạng thái thời gian thực, đảm bảo nhiều thành phần được import trực tuyến hoặc các phiên bản tải hỗn hợp đồng bộ hóa chuyển đổi ngôn ngữ ngay lập tức trong cùng tab, đồng thời có thể đồng bộ hóa sang các tab khác cùng nguồn thông qua `BroadcastChannel`.

## Sử dụng

Minh họa đến từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js):

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    [['Chào mừng bạn đã sử dụng', ['Xin chào,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Cấu hình hỗ trợ ngôn ngữ, ngôn ngữ ban đầu và trình tải gói ngôn ngữ bất đồng bộ
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Sau khi chuyển đổi ngôn ngữ, tự động tải gói ngôn ngữ mục tiêu và chạy lại các callback của thành phần đã kích hoạt
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## Giao diện

### Biến trạng thái

- `LANG`: Chỉ đọc, xuất ra mã ngôn ngữ hiện đang có hiệu lực
- `LANG_LI`: Chỉ đọc, xuất ra danh sách tất cả các ngôn ngữ khả dụng trong cấu hình

### langConf

`langConf(opts)` khởi tạo hoặc cập nhật cấu hình thời gian chạy, nhận một đối tượng cấu hình có tên:

- `lang_li`: Mảng mã ngôn ngữ khả dụng
- `lang`: Ngôn ngữ ban đầu được chỉ định bắt buộc; nếu bỏ qua, sẽ lần lượt đọc `localStorage.L`, `lang_li[0]` hoặc lùi về `'zh'`
- `from_lang`: Mã ngôn ngữ nguồn để lùi về
- `lang_map`: Đối tượng ánh xạ từ mã ngôn ngữ đến địa chỉ gói ngôn ngữ đã biên dịch
- Tiền tố đường dẫn tương đối của gói sản xuất, mặc định là `'/'`
- `dev_base`：Chế độ phát triển kéo tiền tố đường dẫn theo thành phần, mặc định là `'/_i18n/'`
- `prod_load` / `dev_load`: Trình tải bất đồng bộ tùy chỉnh, phù hợp cho việc kết nối giữa các luồng hoặc kiểm tra bộ nhớ

### langSet

`langSet(code)` chuyển đổi ngôn ngữ hiện tại, cập nhật bộ lưu trữ cục bộ và đồng bộ hóa đến các tab khác cùng nguồn thông qua `BroadcastChannel('webc:lang')`, sau đó thông báo cho tất cả những người đã đăng ký.

### onLang

`onLang(fn)` đăng ký hàm callback thay đổi ngôn ngữ toàn cục; nếu `LANG` đã được khởi tạo thì sẽ thực thi ngay lập tức một lần và trả về hàm hủy liên kết.

### $i18n

Hàm đánh dấu giữ chỗ trong giai đoạn biên dịch. Nếu được gọi trực tiếp trong giai đoạn chạy mà chưa được chỉnh sửa bởi [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) thì sẽ ném ra ngoại lệ.

### Giao diện runtime của sản phẩm biên dịch

Các hàm sau đây được tự động tạo để gọi bởi plugin biên dịch hoặc trình đóng gói thành phần độc lập:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：liên kết tải theo yêu cầu, độc lập và tự chứa cho các thành phần xuất độc lập và URL trực tuyến; khi `langConf` không được gọi rõ ràng, sẽ lần lượt khớp ngôn ngữ ban đầu từ `localStorage.L`, `navigator.language` và `from_lang`, sau đó tải và lưu vào bộ nhớ đệm gói ngôn ngữ theo `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`：Trong chế độ đóng gói toàn bộ, liên kết ID thành phần, sau khi tải xuống gói toàn bộ sẽ gọi `apply` thông qua `bundle_li[comp_id]`, kèm theo số thứ tự yêu cầu để tránh ghi đè hỗn loạn do đồng thời.
- `i18nDev(comp_key, apply)`：Chế độ phát triển lấy bản dịch của một thành phần theo `comp_key` và đăng ký hook để làm mới số phiên bản
- `i18nDevDrop(comp_key)`：Ở chế độ phát triển, tăng số phiên bản của thành phần, xóa bộ nhớ đệm của thành phần đó và ngay lập tức tải lại mục hiện tại
- devUrl(comp_key, code): tính toán URL yêu cầu gói phát triển có tham số phá vỡ bộ nhớ đệm `?v=`
- `i18nApply(code, bundle_li)`：Sau khi luồng chính của Lynx nhận được dữ liệu từ nền, nó sẽ đưa dữ liệu vào bộ nhớ đệm sản xuất và áp dụng ngôn ngữ.
- `i18nReset()`：Xóa bộ nhớ đệm thời gian chạy, đóng `BroadcastChannel` và làm trống trạng thái đăng ký cũng như cấu hình, dùng để cô lập trong kiểm thử đơn vị

### tplBind

Nhập từ `@webc.site/i18n/tpl.js`:

- `tplBind(entry_li)`：Gán mảng các đoạn Lynx cô đọng (số nguyên thông thường biểu thị chỉ số nội suy tham số gốc, mảng một phần tử `[idx]` biểu thị nội suy HTML escape) thành chuỗi có thể gọi hoặc hàm closure.
