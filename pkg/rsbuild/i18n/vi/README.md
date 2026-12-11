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

`rsbuildConf(opts)` tạo ra đối tượng cấu hình Rsbuild hoàn chỉnh:

- Các tùy chọn chung: `cwd`, `entry`, `out_dir` (mặc định `'dist'`), `from_lang`, `is_prod`, `manifest`, `demo_manifest`, `define`, `extra_plugins`, `extra_alias`
- Các tùy chọn đầu ra và trang: `html_template`, `asset_prefix`, `clean_dist`, `disable_html`, `emit_manifest`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest, demo_manifest })` cùng với đường dẫn luồng sự kiện `I18N_WATCH_PATH` (`'/_i18n_watch'`) và các hàm phụ trợ `compDirFind`, `devLangLoad` được xuất ra từ điểm vào mặc định:

- Trước khi chuyển đổi tệp `.styl`, thực thi `stylCheck`
- Khi chuyển đổi các mô-đun `.js` có chứa `$i18n`, sẽ tìm lên trên đến tệp `i18n/<from_lang>/_.nt` gần nhất (và tự động cắt tại ranh giới thư mục `demo/` để ngăn các tệp demo sử dụng nhầm mục từ của chính thành phần)
- Ở chế độ sản xuất, các mục từ của gói chính được biên dịch thành `i18nReg` thông qua `manifest`, còn gói demo được biên dịch thành `i18nComp` thông qua `demo_manifest`; máy chủ phát triển tích hợp sẵn giao diện biên dịch theo yêu cầu tại `/_i18n/<comp_key>/<lang>.js` và cơ chế đẩy SSE để theo dõi các tệp `.nt`

### boot và runtimeMapBuild

Nhập từ `@webc.site/rsbuild/boot.js`:

- `runtimeMapBuild()`：phân tích đường dẫn thực tế của `@webc.site/i18n` và trình chèn CSS tích hợp, đồng thời trả về `alias` của Rsbuild và `dl_map` dùng cho việc build `dl`
- `i18nBootCode(opts)`: Tạo mã khởi tạo dùng chung cho `langConf` và cơ chế theo dõi phát triển tại `/_i18n_watch`

### stylCheck và stylCompile

Nhập từ `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kiểm tra xem tất cả các tệp kết thúc bằng `/_.styl` có xuất hiện quy tắc `@import` hay không; khi phát hiện tham chiếu giữa các component, sẽ ném ra lỗi có cấu trúc và gợi ý nhập vào tệp `_.js`
- `stylCompile(code, file_path, compress = false)`: trước tiên thực thi `stylCheck`, sau đó dùng [Stylus](https://stylus-lang.com/) để biên dịch thành chuỗi CSS thuần túy
