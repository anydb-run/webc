# @webc.site/rsbuild

Plugin biên dịch, trình kiểm tra kiểu và trình tạo mã khởi tạo chung của [Rsbuild](https://rsbuild.dev/) dành cho webc.

Chịu trách nhiệm gắn kết quá trình biên dịch Stylus và kiểm tra ràng buộc kiểu giữa các thành phần, viết lại macro `$i18n` theo ranh giới thành phần/demo, cung cấp gói ngôn ngữ theo yêu cầu và giao diện làm mới nóng SSE trong giai đoạn phát triển, đồng thời tạo ánh xạ đường dẫn runtime và mã khởi tạo.

## Sử dụng

Ví dụ minh họa đến từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Tạo cấu hình kèm plugin biên dịch WebC Stylus và $i18n
const web_conf = rsbuildConf({
  entry: { index: './ui/Copy/demo/_.js' },
  is_prod: false
})

// Kiểm tra quy tắc kiểu của component (cấm @import giữa các component trong tệp _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
```

## Giao diện

### rsbuildConf

`rsbuildConf(opts = {})` tạo đối tượng cấu hình Rsbuild hoàn chỉnh:

- `cwd`: thư mục gốc của dự án, mặc định là `process.cwd()`.
- `entry`: đối tượng điểm vào của Rsbuild, ví dụ `{ index: './ui/Demo/demo/_.js' }`.
- `out_dir`: thư mục đầu ra, tính tương đối so với `cwd`, mặc định là `'dist'`.
- `html_template`: đường dẫn mẫu trang, chỉ có hiệu lực khi plugin HTML chưa bị vô hiệu hóa.
- `asset_prefix`: tiền tố cho địa chỉ tài nguyên, nếu bỏ qua sẽ dùng giá trị mặc định của Rsbuild.
- `clean_dist`: có dọn dẹp thư mục đầu ra trước khi xây dựng hay không, mặc định được bật ở chế độ production.
- `flat_hash`: khi đặt thành `true`, các tài nguyên sẽ được trải phẳng vào thư mục gốc của đầu ra, sử dụng hash nội dung 12 ký tự và hậu tố do `flat_ext_li` chỉ định. Chế độ này được dùng cho bản xem trước demo và xây dựng trang web.
- `single_bundle`: khi đặt thành `true`, các khối mã bất đồng bộ và kiểu nhúng sẽ bị tắt, đồng thời hình ảnh và các tài nguyên khác được chuyển thành Data URL để tạo một gói ngoại tuyến duy nhất.
- `imports`: ánh xạ các phụ thuộc bên ngoài, khóa là tên module hoặc tiền tố có `/` ở cuối, các lệnh import khớp sẽ được giữ nguyên dưới dạng import ESM bên ngoài.
- `flat_ext_li`: danh sách hậu tố `[js, css, font, svg, png]` trong chế độ `flat_hash`, mặc định là `['.js', '.css', '.woff2', '.svg', '.png']`.
- `from_lang`: ngôn ngữ nguồn, mặc định là `zh`.
- `is_prod`: có bật chế độ production hay không, mặc định là `false`. Sau khi bật sẽ đặt `mode: 'production'` và truyền cho các plugin.
- `manifest` và `demo_manifest`: danh sách gói ngôn ngữ ở chế độ production, dùng để tạo `i18nReg` và `i18nDemo`.
- `define`: bảng thay thế hằng số trong quá trình biên dịch.
- `disable_html`: khi đặt thành `true` sẽ tắt plugin HTML.
- `emit_manifest`: khi đặt thành `true` sẽ tạo tệp manifest của Rsbuild.
- `onI18n`: hàm callback khi từ điển được cập nhật `onI18n(comp_key)`, nếu bỏ qua sẽ dùng SSE để phát sóng làm mới.
- `extra_plugins`: danh sách plugin Rsbuild được thêm vào sau các plugin của WebC.
- `extra_alias`: các alias đường dẫn được thêm vào sau alias thời gian chạy, có thể ghi đè lên ánh xạ tích hợp sẵn.

Cấu hình luôn sử dụng môi trường `web`, khi lắng nghe sẽ bỏ qua các thư mục `.git`, `node_modules` và `i18n` ở bất kỳ cấp nào.

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest, onI18n })` được xuất ra từ điểm vào mặc định, tất cả các trường đều có thể bỏ qua, `cwd` mặc định là `process.cwd()`, `from_lang` mặc định là `zh`, `is_prod` mặc định là `false`, manifest mặc định là đối tượng rỗng.

Tiền tố yêu cầu phát triển `DEV_I18N_PREFIX` và đường dẫn luồng sự kiện `I18N_WATCH_PATH` được xuất ra từ `@webc.site/rsbuild/const.js`, lần lượt là `/_i18n/` và `/_i18n_watch`. Các hành vi của plugin bao gồm:

- Trước khi chuyển đổi `.styl` sẽ thực thi `stylCheck`, sau đó biên dịch qua `@1-/stylus`.
- Biên dịch các mẫu `.pug` thành module cập nhật DOM phía trình duyệt.
- Sử dụng `i18nFile` của `@webc.site/compile` để chuyển đổi các module có import macro `$i18n`, định vị tệp `i18n/<from_lang>/_.nt` gần nhất theo chiều lên trên và tự động cắt ngắn tại ranh giới thư mục `demo/` để ngăn các tệp demo sử dụng nhầm các mục từ của chính component.
- Ở chế độ production, các mục từ của gói chính sẽ được biên dịch từ `manifest` thành `i18nReg`, còn các mục từ của gói demo sẽ được biên dịch từ `demo_manifest` thành `i18nDemo`.
- Máy chủ phát triển cung cấp giao diện biên dịch theo yêu cầu `/_i18n/<comp_key>/<lang>.js` và đẩy SSE `/_i18n_watch`. Sau khi lắng nghe thay đổi của tệp `.nt`, sẽ gọi `onI18n(comp_key)`, nếu bỏ qua sẽ phát sóng tới các client SSE.

### boot và runtimeMapBuild

Nhập từ `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`: phân tích đường dẫn thực tế của `@webc.site/rsbuild/css.js` và `@webc.site/pugc/rt.js`, trả về `{ alias, dl_map }`. `alias` dùng để Rsbuild phân tích các import thời gian chạy, `dl_map` ánh xạ tên module thành `[tên tệp tải xuống, đường dẫn tuyệt đối]`.
- `i18nBootCode(opts)`: tạo chuỗi mã khởi tạo ngôn ngữ. `opts` hỗ trợ các trường sau:
  - `ui_root`: thư mục component, dùng để định vị `ui/$i18n/_.js`.
  - `lang_li`: danh sách các ngôn ngữ khả dụng.
  - `from_lang`: ngôn ngữ nguồn, mặc định là chuỗi rỗng.
  - `lang_expr`: chuỗi biểu thức được truyền làm ngôn ngữ ban đầu, nếu bỏ qua sẽ do thời gian chạy tự phát hiện.
  - `lang_hash_li`: danh sách hash của các gói ngôn ngữ toàn trang, khi được truyền vào sẽ tạo `setPacks(lang_base, lang_hash_li)`.
  - `lang_base`: tiền tố của gói ngôn ngữ, mặc định là `'/'`.
  - `dev_watch`: khi đặt thành `true` sẽ import `devWatch` từ `$i18n/dev.js` và kết nối với luồng sự kiện cập nhật nóng.

### stylCheck và stylCompile

Nhập từ `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kiểm tra xem tất cả các tệp có đuôi `/_.styl` có xuất hiện quy tắc `@import` hay không, khi phát hiện tham chiếu chéo giữa các component sẽ ném ra lỗi có cấu trúc `[10, message]` và gợi ý import trong tệp `_.js`.
- `stylCompile(code, file_path)`: trước tiên thực thi `stylCheck`, sau đó biên dịch thành chuỗi CSS giữ nguyên cấu trúc lồng nhau gốc qua `@1-/stylus`. Điểm vào này được dùng chung cho bản xem trước phát triển, xây dựng trang web và phân phối component.

### Chèn kiểu và luồng sự kiện

- `css(txt, root = globalThis.document)`：Nhập từ `@webc.site/rsbuild/css.js`. Chèn văn bản kiểu vào tài liệu hoặc Shadow Root được chỉ định, khử trùng lặp theo container, trả về `CSSStyleSheet` hoặc phần tử `<style>` đã chèn; trả về `null` nếu trùng lặp hoặc không hợp lệ.
- `cssLoad(url, doc = globalThis.document)`：Chèn liên kết stylesheet trỏ tới `url` vào tài liệu, khử trùng lặp theo địa chỉ, trả về phần tử `<link>` hoặc `null`.
- `sseHub()`：Nhập từ `@webc.site/rsbuild/sse.js`, trả về `{ serve, broadcast, close }`. `serve(req, res)` tiếp quản phản hồi SSE, `broadcast(data = 'reload')` phát sóng thông điệp, `close()` kết thúc và xóa tất cả các client.
