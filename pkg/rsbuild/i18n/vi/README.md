# @webc.site/rsbuild

Bộ plugin và middleware máy chủ phát triển của [Rsbuild](https://rsbuild.dev/) thống nhất việc xây dựng cho cả hai nền tảng Web và [Lynx](https://lynxjs.org/).

Chịu trách nhiệm gắn kết việc biên dịch Stylus và kiểm tra ràng buộc kiểu giữa các component, thay thế trực tiếp macro `$i18n` theo thời gian thực, cung cấp giao diện yêu cầu gói ngôn ngữ và làm mới nóng khi tệp thay đổi trong giai đoạn phát triển, cũng như giao diện chỉ mục tài nguyên cho trang trình diễn component.

## Sử dụng

Ví dụ minh họa đến từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rsbuild/examples/basic.js):

```js
import { rsbuildConf } from '@webc.site/rsbuild'
import { lanIpFind, pluginLynxReload } from '@webc.site/rsbuild/lynxReload.js'
import { pluginSite } from '@webc.site/rsbuild/site.js'
import { stylCheck } from '@webc.site/rsbuild/stylCheck.js'

// Tạo cấu hình Web Rsbuild kèm middleware phát triển cho trang trình diễn
const web_conf = await rsbuildConf({
    target: 'web',
    entry: { main: './site/_.js' },
    is_prod: false,
    extra_plugins: [pluginSite({ ui_dir: 'ui' })]
  }),
  // Tạo cấu hình Lynx Rsbuild kèm kênh tải lại SSE
  lynx_conf = await rsbuildConf({
    target: 'lynx',
    entry: { main: './ui/Copy/demo/_.js' },
    is_prod: false,
    extra_plugins: [pluginLynxReload()]
  })

// Kiểm tra quy tắc kiểu của component (cấm @import giữa các component trong tệp _.styl)
stylCheck('.Demo\n  display flex\n', 'ui/Demo/_.styl')

console.log('web env:', Object.keys(web_conf.environments))
console.log('lynx env:', Object.keys(lynx_conf.environments))
console.log('lan ip:', lanIpFind() || 'none')
```

## Giao diện

### rsbuildConf

`await rsbuildConf(opts)` tạo ra đối tượng cấu hình Rsbuild hoàn chỉnh:

- Các tùy chọn chung: `cwd`, `target` (`'web'` hoặc `'lynx'`), `entry`, `out_dir` (mặc định là `'dist'`), `from_lang`, `is_prod`, `manifest`, `define`, `extra_plugins`, `extra_alias`
- Các tùy chọn dành riêng cho Web: `html_template`, `dist_root`, `asset_prefix`, `clean_dist`
- Khi chọn `target: 'lynx'`, sẽ tải [@lynx-js/rsbuild-plugin](https://www.npmjs.com/package/@lynx-js/rsbuild-plugin), tự động chuyển hướng `@webc.site/web`, `clip.js` và `scroll.js` đến các triển khai tương ứng trong [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) và cấu hình chiến lược tách gói `all-in-one`

### pluginWebc

`pluginWebc({ cwd, from_lang, is_prod, manifest })` và đường dẫn luồng sự kiện thường trú `I18N_WATCH_PATH` (`'/_i18n_watch'`) được xuất ra từ điểm vào mặc định:

- Trước khi chuyển đổi tệp `.styl`, thực thi `stylCheck`
- Khi chuyển đổi các module `.js` có chứa `$i18n`, định vị lên tệp `i18n/<from_lang>/_.nt` của component và gọi `i18nTransform`
- Máy chủ phát triển tích hợp sẵn giao diện biên dịch theo yêu cầu `/_i18n/<comp_key>/<lang>.js` và đẩy SSE khi tệp `.nt` được giám sát thay đổi

### stylCheck và stylCompile

Nhập từ `@webc.site/rsbuild/stylCheck.js`:

- `stylCheck(code, file_path)`: kiểm tra xem tất cả các tệp kết thúc bằng `/_.styl` có xuất hiện quy tắc `@import` hay không; khi phát hiện tham chiếu giữa các component, sẽ ném ra lỗi có cấu trúc và gợi ý nhập vào tệp `_.js`
- `stylCompile(code, file_path, compress = false)`: trước tiên thực thi `stylCheck`, sau đó dùng [Stylus](https://stylus-lang.com/) để biên dịch thành chuỗi CSS thuần túy

### pluginLynxReload và lanIpFind

Nhập từ `@webc.site/rsbuild/lynxReload.js`:

- `pluginLynxReload()`: đăng ký điểm cuối SSE `RELOAD_PATH` (`'/_webc_reload'`), mỗi khi Lynx biên dịch tăng dần thành công không lỗi sẽ đẩy `data: reload` đến máy khách chủ
- `lanIpFind()`: trả về địa chỉ IPv4 mạng cục bộ đầu tiên không phải là loopback của máy, dùng để thiết bị di động quét mã hoặc nhập địa chỉ để gỡ lỗi

### Công cụ và plugin cho trang trình diễn

Nhập từ `@webc.site/rsbuild/site.js`:

- `pluginSite({ cwd, ui_dir, from_lang })`: trong chế độ phát triển trang trình diễn, chặn các yêu cầu `/ls/<lang>.json` và `/doc/<Comp>/<lang>.md` để trả về danh sách component và tài liệu một cách linh động
- Các thành phần hỗ trợ được xuất ra: `DEFAULT_SITE`, `siteCompScan`, `siteLangScan`, `docRead`, `briefFromMd`, `lsBuild`, `catalogCodeGen`
