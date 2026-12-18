# Giao diện xây dựng trang web

Xây dựng cấu hình trang web, tài liệu Markdown, bản demo thành phần và tài nguyên công khai thành một trang web tĩnh có thể triển khai, đồng thời xuất ra các đảo tương tác, gói ngôn ngữ, sơ đồ trang web và biểu tượng được tải theo yêu cầu. Hỗ trợ ba chế độ `page`, `app` và `s3`.

Nhập `init` từ `@webc.site/site` và truyền vào thư mục gốc của dự án. Mỗi lần gọi `init(cwd)` sẽ tạo một tác vụ độc lập. Gọi `setXxx` theo yêu cầu rồi thực thi `await job.build()`. Mặc định đọc `site/site.nt` và sử dụng chế độ xây dựng `page`. Tất cả các phương thức thiết lập đều trả về tác vụ hiện tại, có thể gọi chuỗi.

## Cách sử dụng

Bản demo lấy từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js):

```js
import { init } from '@webc.site/site'

// Xây dựng và xuất các trang tĩnh, không thực hiện dịch và ghi lịch sử
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## Các phương thức của tác vụ

### Đầu vào và chế độ xây dựng

- `init(cwd = process.cwd())` tạo một tác vụ xây dựng độc lập.
- `setConf(path)` chỉ định tệp cấu hình trang web, nếu bỏ qua sẽ đọc `site/site.nt`.
- `setSiteDir(dir)` chỉ định thư mục trang web, mặc định là `site`.
- `setUiDir(dir)` chỉ định thư mục thành phần, nếu bỏ qua sẽ sử dụng `ui_dir` hoặc `ui` trong cấu hình.
- `setFromLang(lang)` chỉ định ngôn ngữ nguồn, nếu bỏ qua sẽ sử dụng `from` hoặc `zh` trong cấu hình.
- `setMode(mode)` chọn `page`, `app` hoặc `s3`, mặc định là `page`.
- `setOut(dir)` chỉ định thư mục gốc đầu ra, nếu bỏ qua sẽ sử dụng `out` trong cấu hình; đầu ra thực tế nằm trong `<out>/<mode>`, đối với `s3` còn nằm thêm trong `www` bên dưới. Quá trình xây dựng sẽ dọn dẹp thư mục đầu ra của chế độ hiện tại.
- `setCacheDir(dir)` chỉ định thư mục gốc bộ nhớ đệm, mặc định là `.cache/webc-site`.
- `setExt(ext)` thiết lập phần mở rộng cho đường dẫn điều hướng trang, mặc định là chuỗi rỗng; chế độ `app` luôn không thêm phần mở rộng.
- `setImportmap(enable = true)` kiểm soát việc có sử dụng ánh xạ nhập liệu trong cấu hình hay không, mặc định là bật.
- `setExtensionless(enable)` kiểm soát việc có bỏ qua phần mở rộng của tài nguyên tĩnh hay không; nếu bỏ qua sẽ sử dụng giá trị trong cấu hình, chế độ `s3` mặc định bỏ qua.
- `setTran(enable)` kiểm soát việc có gọi hàm callback dịch trước khi xây dựng hay không; nếu bỏ qua sẽ sử dụng `tran` trong cấu hình.
- `setWriteHistory(enable = true)` kiểm soát việc có ghi lịch sử trang hay không; khi tắt chỉ đọc lịch sử đã có.

### Tài nguyên tĩnh

- `setCdnOut(dir)` thiết lập thư mục đầu ra của tài nguyên.
- `setCdnPrefix(prefix)` thiết lập tiền tố địa chỉ tài nguyên, sẽ tự động bổ sung dấu gạch chéo ở cuối.
- `setSuffix(suffix)` chỉ định hậu tố thống nhất; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` và `setBinSuffix` ghi đè riêng cho từng loại tài nguyên tương ứng.
- `setEmit(emit)` tùy chỉnh việc ghi tài nguyên. `emit(buf, kind, ext, hash)` nhận nội dung tài nguyên, mã loại, phần mở rộng và mã băm nội dung, rồi trả về khóa tài nguyên. Nếu bỏ qua, tài nguyên sẽ được ghi vào thư mục tài nguyên; chế độ `s3` còn gọi `upload(key, buf, mime)`.
- `setConcurrency(n = 16)` thiết lập số lượng tài nguyên được ghi đồng thời.

### Xem trước và callback

- `setPreview(enable)` khởi động dịch vụ xem trước cục bộ sau khi xây dựng.
- `setHost(host)` và `setPort(port)` chỉ định địa chỉ và cổng lắng nghe của chế độ xem trước; nếu bỏ qua sẽ sử dụng `preview.host` và `preview.port` trong cấu hình.
- `setTranslate(translate)` đăng ký hàm dịch. Khi bật dịch, hàm `translate(conf)` sẽ được gọi trước khi xây dựng.
- `setPublish(publish)` đăng ký hàm xuất bản thành phần. Ở chế độ `page`, hàm `publish(conf, cacheDir, version)` sẽ được gọi.

## Kết quả xây dựng

`await job.build()` trả về bản tóm tắt của lần xây dựng này:

- `mode`: chế độ xây dựng hiện tại.
- `out_dir` và `cdn_out_dir`: đường dẫn tuyệt đối đến thư mục gốc của trang web và thư mục tài nguyên tĩnh.
- `comp_li`: danh sách tên các thành phần tham gia xây dựng.
- `lang_li`: danh sách các ngôn ngữ được xây dựng.
- `route_li`: danh sách đường dẫn đầu ra của các trang, không có tiền tố ngôn ngữ.
- `lang_hash_li`: danh sách mã băm tài nguyên `[i18n_hash, data_hash]` cho mỗi ngôn ngữ.
- `pfx_li`: bốn loại tiền tố tài nguyên `[asset, data, i18n, font]`.
- `font_math_key`: địa chỉ phông chữ toán học được sử dụng cho các trang có công thức; nếu không có công thức thì là chuỗi rỗng.
- `emit_cnt` và `dedup_cnt`: số lượng tài nguyên được ghi và sau khi khử trùng.
- `page_count`: số lượng trang chuẩn, không bao gồm bản sao ngôn ngữ và trang chuyển hướng.
- `any_math`: có trang nào cần tải phông chữ toán học hay không.
- `favicon_generated`: lần xây dựng này có tạo lại biểu tượng trang web hay không.
- Khi bật xem trước, còn trả thêm `url` và `server`; dùng `server.stop()` để dừng dịch vụ.

## Cấu hình trang web

Cấu hình mặc định lấy từ `site/site.nt`. Các trường cơ bản:

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` là địa chỉ gốc của trang web; `name` và `author` dùng cho thông tin siêu dữ liệu của trang.
- `from`, `out`, `ui_dir`, `ext` cung cấp giá trị mặc định cho quá trình xây dựng, có thể bị ghi đè bởi các phương thức của tác vụ.
- `pug`, `view`, `i18n`, `entry`, `history`, `public` là các vị trí tương đối so với thư mục trang web hoặc thư mục gốc của dự án.
- `doc_comp` chỉ định các thành phần được sử dụng cho tài liệu Markdown, mặc định là `Code`, `H1`, `Md`, `O`.
- `css` là danh sách các bảng kiểu toàn cục; chế độ `app` sẽ bỏ qua.
- `math.font` là bảng kiểu phông chữ được tải khi trang có công thức, `md` điều khiển địa chỉ cơ sở của liên kết tài liệu, mục lục và hình ảnh cũng như hành vi mở liên kết ngoài trong cửa sổ mới.
- `favicon` điều khiển tệp nguồn biểu tượng trang web, màu nền, khoảng trắng, tên và màu chủ đề; chế độ `app` không tạo biểu tượng.
- `preview.host` và `preview.port` là các giá trị mặc định của dịch vụ xem trước.
- `not_found.view` chỉ định chế độ xem cho trang 404; nếu bỏ qua, hệ thống sẽ kiểm tra xem `pug/404.pug` có tồn tại hay không.

### Cấu hình mục tiêu và phát hành

Các đoạn `page`, `app`, `s3` lần lượt ghi đè cấu hình của chế độ tương ứng; mô-đun JS được trỏ bởi `publish` mặc định xuất ra đối tượng `{ page, app, s3 }`, được hợp nhất vào cấu hình mục tiêu tương ứng.

- `prefix` đặt tiền tố cho địa chỉ tài nguyên tĩnh; `page` mặc định là `/a/`, còn `s3` phải được đặt thành địa chỉ khác nguồn với trang web.
- `cdn_out` đặt thư mục đầu ra của tài nguyên tĩnh, `suffix` đặt hậu tố tài nguyên, `ext` đặt phần mở rộng của đường dẫn điều hướng trang.
- `extensionless` điều khiển việc có bỏ qua hậu tố tài nguyên hay không.
- `importmap` đặt ánh xạ cho các phụ thuộc bên ngoài. Cả tên và địa chỉ đều phải kết thúc bằng `/` hoặc đều không kết thúc bằng `/`. Chế độ `app` phải đóng gói trước tất cả các phụ thuộc và không được giữ lại ánh xạ nhập.
- `s3.upload` nhận khóa tài nguyên, nội dung và loại MIME, dùng để tải lên tài nguyên tĩnh. Nếu bỏ qua, hệ thống chỉ ghi vào thư mục cục bộ.

### Điều hướng và định tuyến

`nav` định nghĩa các mục điều hướng, mỗi mục bao gồm `key`, `href` và `match` tùy chọn. `key` tương ứng với khóa dịch, `href` là đường dẫn đầu ra của trang đích, `match` dùng để xác định mục hiện tại có được làm nổi bật hay không.

`route` định nghĩa nguồn và đầu ra của trang, các trường của mỗi mục như sau:

- `src`: mẫu tệp nguồn, hỗ trợ `{lang}`, `{name}` và `{path}`. Nếu bỏ qua, trang sẽ được coi là chỉ có đầu ra.
- `out`: mẫu đường dẫn đầu ra, có thể sử dụng các trình giữ chỗ tương tự như `src`.
- `view`: tên chế độ xem được kết xuất, mặc định là `doc`.
- `ignore`: danh sách tên tệp hoặc đường dẫn tương đối cần bỏ qua.
- `rss`: khi đặt thành `true`, sẽ thêm RSS mặc định, cũng có thể điền tên kênh.
- `back`: mục tiêu quay lại, bao gồm `out`, khóa dịch `label` và `mode` (`all` hoặc `mob`).
- `href_base`, `dir_base`, `img_base`: ghi đè địa chỉ cơ sở cho liên kết tài liệu, mục lục và hình ảnh.
- `ext_blank`: ghi đè cài đặt liệu liên kết ngoài có mở trong cửa sổ mới hay không.

Các trang Markdown có `publish: false` trong Frontmatter sẽ bị bỏ qua. Các trang được sắp xếp ổn định theo đường dẫn đầu ra, và chỉ giữ lại nguồn khớp đầu tiên cho cùng một đầu ra.

## Tệp công khai

Thư mục `public/` trong thư mục gốc của dự án tương ứng với đường dẫn gốc của trang web. Trong quá trình phát triển, Rsbuild cung cấp trực tiếp các tệp này; khi xây dựng `page` và `s3`, chúng được sao chép vào thư mục gốc của trang web. Phiên bản `app` ngoại tuyến không bao gồm các tệp này.

- Biểu tượng trang web mặc định đọc từ `site/logo.svg`, có thể dùng `favicon.src` để chỉ định đường dẫn tương đối so với tệp cấu hình trang web. Khi xây dựng, tệp nguồn được sao chép nguyên vẹn thành `public/favicon.svg`, đồng thời tạo ra `favicon.ico`, định dạng PNG và manifest ứng dụng. Trình duyệt đọc biểu tượng tab từ `/favicon.ico`.
- Máy chủ phát triển theo dõi tệp nguồn biểu tượng. Sau khi lưu, biểu tượng sẽ tự động được tạo lại và thông báo làm mới trang. Nếu SVG tạm thời không thể phân tích, phiên bản biểu tượng trước đó sẽ được giữ lại và tiếp tục cập nhật sau khi đã sửa lỗi.
- Manifest ứng dụng cung cấp biểu tượng trong suốt và biểu tượng có thể cắt cho các kích thước 192 và 512 pixel. Biểu tượng có thể cắt và biểu tượng cảm ứng Apple sử dụng `favicon.bg` làm màu nền. `favicon.pad` biểu thị khoảng trắng một bên trên canvas 64 đơn vị, mặc định là 12. Biểu tượng có thể cắt cần có ít nhất 14 đơn vị khoảng trắng để đảm bảo bốn góc của hình vuông nằm trong [vùng an toàn hình tròn](https://www.w3.org/TR/appmanifest/#icon-masks).
- Nộp các tệp nguồn biểu tượng, cấu hình trang web và các tệp công khai được duy trì thủ công. Các biểu tượng và manifest ứng dụng được tạo tự động trong `public/` không cần nộp, tên tệp được liệt kê trong `.gitignore` ở thư mục gốc của dự án.
- Lần khởi động đầu tiên sẽ tạo tệp `robots.txt` còn thiếu, sau đó các thay đổi thủ công sẽ được giữ lại. Khi tên miền thay đổi, vui lòng cập nhật đồng bộ địa chỉ sơ đồ trang web trong tệp này.
- Có thể đặt tệp xác minh tên miền vào `public/`. Sơ đồ trang web và RSS được tạo dựa trên định tuyến, không cần duy trì thủ công.

## Xuất phụ trợ

Khi nhập theo đường dẫn, các giao diện phụ trợ xây dựng sau cũng sẽ được cung cấp:

- `confLoad(options)` trong `@webc.site/site/conf.js`: tham số bao gồm `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, trả về cấu hình trang web đã được chuẩn hóa.
- `@webc.site/site/dev.js` xuất mặc định hàm khởi động máy chủ phát triển, các tham số bao gồm `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` của `@webc.site/site/route.js`: trả về `{ comp_li, lang_li, page_li }`.
- `publicCopy({ public_dir, out_dir, worker_file })` của `@webc.site/site/public.js` sao chép tệp công khai và xây dựng Service Worker, `faviconWatch(conf, cache_dir, reload)` theo dõi tệp nguồn biểu tượng.
- `historyRead(csv_path)` của `@webc.site/site/history.js` đọc lịch sử trang, `historySync(csv_path, item_li, cwd, now_iso?)` hợp nhất và ghi vào lịch sử.
- [Công cụ dòng lệnh](https://www.npmjs.com/package/@webc.site/cli) đã cấu hình callback dịch và phát hành thành phần.
