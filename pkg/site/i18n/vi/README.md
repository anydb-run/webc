# Giao diện xây dựng trang web

Xây dựng tài liệu Markdown và demo thành ứng dụng tĩnh đa ngôn ngữ hoặc ứng dụng ngoại tuyến. Ứng dụng trực tuyến cung cấp trang được dựng trước, thành phần tương tác tải theo yêu cầu, chỉ mục tài liệu đọc được bởi mô hình và bản đồ site đã nén.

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
- `setUiDir(dir)` chỉ định thư mục thành phần, mặc định là `ui`.
- `setFromLang(lang)` chỉ định ngôn ngữ nguồn, nếu bỏ qua sẽ sử dụng `from` hoặc `zh` trong cấu hình.
- `setMode(mode)` chọn `page`, `app` hoặc `s3`, mặc định là `page`.
- `setOut(dir)` thiết lập thư mục gốc đầu ra cho `page` và `app`. Khi build, nội dung được ghi vào thư mục tạm cùng cấp; chỉ khi trang, tài nguyên và gói thành phần đều hoàn tất mới thay thế `<out>/<mode>`. Thư mục tài nguyên độc lập cũng được chuyển cùng lúc; nếu chuyển đổi thất bại thì hoàn tác. Chế độ S3 không tạo cũng không dọn thư mục đầu ra.
- `setCacheDir(dir)` chỉ định thư mục gốc bộ nhớ đệm, mặc định là `.cache/webc-site`.
- `setImportmap(enable = true)` kiểm soát việc có sử dụng ánh xạ nhập liệu trong cấu hình hay không, mặc định là bật.
- `setExtensionless(enable)` kiểm soát việc có bỏ qua phần mở rộng của tài nguyên tĩnh hay không; nếu bỏ qua sẽ sử dụng giá trị trong cấu hình, chế độ `s3` mặc định bỏ qua.
- `setTran(enable)` kiểm soát việc có gọi callback dịch thuật trước khi build hay không. Chế độ S3 mặc định bỏ qua dịch thuật, các chế độ khác đọc `tran` trong cấu hình.
- `setWriteHistory(enable = true)` kiểm soát việc có ghi lịch sử trang hay không. Chế độ S3 luôn chỉ đọc lịch sử.

### Tài nguyên tĩnh

- `setCdnOut(dir)` thiết lập thư mục đầu ra tài nguyên cho build cục bộ.
- `setCdnPrefix(prefix)` thiết lập tiền tố địa chỉ tài nguyên, sẽ tự động bổ sung dấu gạch chéo ở cuối.
- `setSuffix(suffix)` chỉ định hậu tố thống nhất; `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` và `setBinSuffix` ghi đè riêng cho từng loại tài nguyên tương ứng.
- `setEmit(emit)` tùy chỉnh việc ghi tài nguyên tĩnh. Callback nhận `(buf, kind, ext, hash)` và trả về khóa tài nguyên. Khóa Markdown phải giữ hậu tố `.md`.
- `setS3Hooks(false)` cho phép trình phát hành bên ngoài tiếp quản hai nhóm đối tượng, bỏ qua các hàm gọi lại phát hành trong cấu hình.
- `setConcurrency(n = 16)` giới hạn mức độ song song của các hàm gọi lại ghi tài nguyên tùy chỉnh. Việc ghi vào bộ nhớ và đĩa tích hợp sẵn được thực thi trực tiếp.

### Xem trước và callback

- `setPreview(enable)` khởi động dịch vụ xem trước cục bộ sau khi xây dựng.
- `setHost(host)` và `setPort(port)` chỉ định địa chỉ và cổng lắng nghe của chế độ xem trước; nếu bỏ qua sẽ sử dụng `preview.host` và `preview.port` trong cấu hình.
- `setTranslate(translate)` đăng ký hàm dịch. Khi bật dịch, hàm `translate(conf)` sẽ được gọi trước khi xây dựng.
- `setPublish(publish)` đăng ký hàm phát hành thành phần. Chỉ khi `page` bật chế độ xem thành phần và có thành phần chính thức, mới gọi `publish(conf, comp_li, version, dict_map)`. Vui lòng ghi vào `conf.out_dir` của tác vụ hiện tại. `dict_map` cung cấp từ điển đã phân giải theo thư mục thành phần.

## Phát hành bên ngoài

Nhập `release` từ `@webc.site/site`. Dùng `const [url, compile] = release(cwd)` để đọc địa chỉ trang web, sau khi khớp tên miền tài nguyên thì gọi `await compile(cdn_prefix, progress)`. `progress` tùy chọn nhận tên giai đoạn và số lượng.

Cả hai bước dùng chung một lần đọc `site.nt`. Trình xây dựng trả về `[assets, pages, lang_li]`, bên gọi chịu trách nhiệm tải lên và bỏ qua hàm gọi lại khi phát hành của trang web.

## Kết quả xây dựng

Định tuyến, bản demo và từ điển dùng chung phạm vi phát hành. Trang web hiển thị được quét từ các thành phần chính thức và điểm vào của trang web, còn trang web nghiệp vụ chỉ thu thập thành phần theo các tham chiếu của trang web. Tham chiếu trực tiếp hoặc gián tiếp đến bản nháp sẽ báo ra chuỗi phụ thuộc. Trình kết xuất phía máy chủ và việc phân phối thành phần dùng chung cùng một bộ từ điển. Bản dựng sản xuất cung cấp trực tiếp mã nguồn điểm vào cho trình đóng gói, rồi đọc tập lệnh và kiểu dáng từ đồ thị phụ thuộc của điểm vào. Chỉ có dịch vụ phát triển và `webc gen` mới ghi vào `site/.gen`.

`page` và `s3` dùng chung quy trình tạo biểu tượng, tệp tĩnh và tập lệnh luồng dịch vụ. Tệp tĩnh được kiểm tra cùng với kiểu dáng trong cấu hình, liên kết tượng trưng trỏ đến tài nguyên bản nháp sẽ dừng quá trình xây dựng. Bản dựng trên đĩa sao chép trực tiếp các tệp tĩnh thông thường, biểu tượng được tạo chỉ ghi vào thư mục đầu ra. Gói thành phần của `page` trực tiếp sử dụng danh sách tải xuống và tệp trong bộ nhớ. Trang web nghiệp vụ thông thường không tạo thư mục thành phần hay điểm vào bản demo. `app` tuần tự hóa dữ liệu trang theo từng ngôn ngữ, sau khi đóng gói xong mới ghi dữ liệu làm tham số vào tập lệnh ngoại tuyến, tránh để trình đóng gói phải phân tích toàn bộ dữ liệu trang của cả trang web.

`await job.build()` trả về bản tóm tắt của lần xây dựng này:

- `mode`: chế độ xây dựng hiện tại.
- `page` và `app` trả về `out_dir` và `cdn_out_dir`.
- Chế độ S3 trả về `s3: [assets, pages]`. Hai mảng tương ứng với tên miền tài nguyên độc lập và trang web chính, được lưu theo khóa đối tượng dưới dạng `[Buffer, loại MIME, checksum đầy đủ?]`. Trình ghi tài nguyên tích hợp sẵn cung cấp checksum đầy đủ để trình phát hành tái sử dụng, còn checksum của kết quả ghi từ trang và trình ghi tùy chỉnh do trình phát hành tính toán. Khóa của trang chủ là `index.html`, khóa của trang chủ theo ngôn ngữ và tài liệu có dạng `zh`, `zh/doc/dev`, kiểu là `text/html; charset=utf-8`.
- `comp_li`: danh sách tên các thành phần tham gia xây dựng.
- `lang_li`: danh sách ngôn ngữ của trang, sắp xếp theo thứ tự trình đơn ngôn ngữ.
- `route_li`: danh sách đường dẫn đầu ra của các trang, không có tiền tố ngôn ngữ.
- `lang_hash_li`: danh sách mã băm tài nguyên `[i18n_hash, data_hash]` cho mỗi ngôn ngữ.
- `cdn_prefix` là tiền tố địa chỉ tài nguyên dùng chung cho script, dữ liệu, từ điển và font chữ.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url` là địa chỉ gốc của trang web; `name` và `author` dùng cho thông tin siêu dữ liệu của trang.
- `from` chỉ định ngôn ngữ nguồn. Trình xây dựng khám phá trang từ thư mục của ngôn ngữ đó, đọc trạng thái xuất bản và ghi lại thời gian sửa đổi của bản gốc.
- `lang.default` chỉ định ngôn ngữ được sử dụng khi người dùng không khớp ngôn ngữ nào, mặc định là `en`, phải có trong danh sách ngôn ngữ của site. Khi truy cập trang không có tiền tố ngôn ngữ, trước tiên khớp với lựa chọn đã lưu, sau đó khớp với ngôn ngữ trình duyệt, cuối cùng dùng `lang.default`.
- `lang.order` chỉ định ngôn ngữ ưu tiên đầu danh sách theo thứ tự liệt kê. Ví dụ trên đặt tiếng Anh và tiếng Trung giản thể lên đầu, mỗi ngôn ngữ chỉ được chỉ định một lần, ngôn ngữ chưa kích hoạt sẽ bị bỏ qua.
- Các ngôn ngữ còn lại sắp theo thứ tự có sẵn, ngôn ngữ tùy chỉnh xếp cuối theo mã. Khi bỏ `lang.order`, tất cả ngôn ngữ giữ nguyên thứ tự có sẵn. Builder trực tiếp tạo `LANG_LI` đã sắp xếp, việc sắp xếp không thay đổi `lang.default`.
- `out` chỉ định thư mục gốc đầu ra.
- `li` Cấu hình liên kết ngoài trên thanh đầu theo thứ tự ghi. Tên khóa bắt đầu bằng chữ cái thường, có thể chứa chữ cái thường, chữ số, dấu gạch nối và dấu gạch dưới, tương ứng với tên lớp biểu tượng của [LinkMenu](https://webc.site/zh/ui/LinkMenu). Giá trị là địa chỉ HTTP hoặc HTTPS đầy đủ. Khi để trống thì ẩn lối vào, khi chỉ có một mục thì mở liên kết trực tiếp.
- Mẫu, từ điển, điểm vào và lịch sử lần lượt nằm tại `pug/`, `i18n/`, `entry/`, `history.csv` trong thư mục site.
- `doc_comp` chỉ định các thành phần được sử dụng cho tài liệu Markdown, mặc định là `Code`, `H1`, `Md`, `O`.
- `css` là danh sách các bảng kiểu toàn cục; chế độ `app` sẽ bỏ qua.
- `math.font` là bảng kiểu phông chữ được tải khi trang có công thức, `md` điều khiển địa chỉ cơ sở của liên kết tài liệu, mục lục và hình ảnh cũng như hành vi mở liên kết ngoài trong cửa sổ mới.
- `favicon` điều khiển tệp nguồn biểu tượng trang web, màu nền, khoảng trắng, tên và màu chủ đề; chế độ `app` không tạo biểu tượng.
- `preview.host` và `preview.port` là các giá trị mặc định của dịch vụ xem trước.
- Mặc định dùng `pug/404.pug` và `view/http404.js` có sẵn để render trang 404, có thể ghi đè bằng `site/pug/404.pug` hoặc `site/view/http404.js` ở local, hoặc đặt `not_found: false` trong `site.nt` để tắt.

### Cấu hình mục tiêu và phát hành

Các đoạn `page`, `app`, `s3` lần lượt ghi đè cấu hình của chế độ tương ứng; tệp `publish.js` trong thư mục site mặc định xuất đối tượng `{ page, app, s3 }`, được hợp nhất vào cấu hình đích tương ứng.

- `prefix` đặt tiền tố cho địa chỉ tài nguyên tĩnh; `page` mặc định là `/a/`, còn `s3` phải được đặt thành địa chỉ khác nguồn với trang web.
- `cdn_out` thiết lập thư mục tài nguyên cục bộ, chỉ dùng cho đầu ra cục bộ. `suffix` thiết lập hậu tố tài nguyên. Markdown luôn giữ `.md`.
- `extensionless` điều khiển việc có bỏ qua hậu tố tài nguyên hay không.
- `importmap` đặt ánh xạ cho các phụ thuộc bên ngoài. Cả tên và địa chỉ đều phải kết thúc bằng `/` hoặc đều không kết thúc bằng `/`. Chế độ `app` phải đóng gói trước tất cả các phụ thuộc và không được giữ lại ánh xạ nhập.
- Trong `publish.js`, cấu hình `s3.publish(assets, pages)`. Trình xây dựng thu thập danh sách đầy đủ trong bộ nhớ và chờ các hàm gọi lại phát hành hoàn tất. Cả hai nhóm đối tượng đều dùng đường dẫn làm khóa và `[Buffer, loại MIME]` làm giá trị. Khi chưa cấu hình hàm gọi lại thì chỉ thực hiện xây dựng.
- S3 tạo và nén HTML theo ngôn ngữ. Các liên kết đa ngôn ngữ được ghi vào sơ đồ trang web.
- Đồ họa màn hình đầu được duy trì tại [wait.svg](../../src/svg/wait.svg). Khi build chỉ inline một bản SVG, `.W:before` và `.W:after` cùng dùng chung một địa chỉ `data:`, không cần thêm yêu cầu tải ảnh. Hai vòng tròn đồng tâm xoay với tốc độ khác nhau, tạo cảm giác chảy cho mép trong. Sửa đồ họa sẽ thay đổi tất cả HTML sử dụng nó.
- Cổng nhập cố định `/B.js` trước tiên đăng ký import map, sau đó tải đồng thời stylesheet và script module. Khi tất cả yêu cầu hoàn tất, xóa class `W` khỏi `body`. Khi hệ thống đặt chế độ giảm chuyển động, đồ họa sẽ đứng yên; khi vô hiệu hóa script, trực tiếp hiển thị nội dung tĩnh.
- Khi phát hành, thiết lập `Content-Type` theo loại đối tượng. Tải lên các tài nguyên băm trước. Khi tích hợp lần đầu, ghi `B.js` trước, sau đó ghi các trang thông thường và trang chủ. Các lần phát hành sau, chuyển `B.js` sau trang chủ. Đặt `Cache-Control: no-store` cho `/B.js`, đồng thời yêu cầu CDN và service worker bỏ qua bộ nhớ đệm.
- `webc site s3 --preview` cung cấp trực tiếp các trang và tài nguyên tĩnh từ bộ nhớ, bỏ qua các hàm gọi lại phát hành. Ngoại trừ đường dẫn gốc, các địa chỉ có dấu gạch chéo ở cuối sẽ được chuyển hướng 301 đến địa chỉ không có dấu gạch chéo, đồng thời giữ nguyên các tham số truy vấn.

### Điều hướng và định tuyến

Điều hướng nội bộ xác định thanh bên cần thiết theo tuyến, nội dung chính và thanh bên được đọc song song. Thanh bên và tìm kiếm cùng địa chỉ dùng chung yêu cầu đang xử lý; chỉ hủy yêu cầu sau khi bên đọc cuối cùng rời đi. Ứng dụng ngoại tuyến đọc trực tiếp dữ liệu nhúng.

`nav` và `route` đều dùng đường dẫn đầu ra `out` làm khóa; các mục trong `nav` xuất hiện trên thanh trên theo thứ tự viết, mục nổi bật khớp dựa vào tiền tố tĩnh của `out` (ví dụ `doc/{path}` khớp với `doc` và `doc/*`). Các mục `nav` có placeholder phải chỉ định rõ `href` (ví dụ `href: doc`).

Các trường được hỗ trợ cho từng mục như sau:

- `i18n`: chỉ `nav` sử dụng, là khóa dịch tương ứng, mặc định lấy `out`.
- `href`: chỉ `nav` sử dụng, là đường dẫn đầu ra đích của liên kết điều hướng, mặc định lấy `out`.
- `src`: mẫu tệp nguồn, hỗ trợ `{lang}`, `{name}` và `{path}`. Khi bỏ qua, được coi là trang ảo chỉ chứa đầu ra.
- `view`: tên chế độ xem được kết xuất, mặc định là `doc`.
- `ignore`: danh sách tên tệp hoặc đường dẫn tương đối cần bỏ qua.
- `rss`: khi đặt thành `true`, sẽ thêm RSS mặc định, cũng có thể điền tên kênh.
- `back`: đích quay lại, gồm `out`, khóa dịch `i18n` và `mode` (`all` hoặc `mob`).
- `href_base`, `dir_base`, `img_base`: ghi đè địa chỉ cơ sở cho liên kết tài liệu, mục lục và hình ảnh.
- `ext_blank`: ghi đè cài đặt liệu liên kết ngoài có mở trong cửa sổ mới hay không.

Điều hướng tài liệu thống nhất sử dụng `doc/{path}` và `href: doc`:

- `README.md` sẽ được gộp vào điều hướng thư mục (thư mục gốc `README.md` có đầu ra là `doc`, thư mục con `<dir>/README.md` có đầu ra là `doc/<dir>`).
- Khi trang web định nghĩa điều hướng `doc/*` chứa `{lang}`, bắt buộc phải khai báo thứ tự thanh bên không rỗng trong `<doc_root>/index.nt` (hỗ trợ danh sách phẳng hoặc ánh xạ lồng nhau, các mục có thể lược bỏ hậu tố `.md`). Nếu thiếu hoặc trống, quá trình build sẽ bị hủy ngay.
- Khi `index.nt` lược bỏ `README`, trang chủ tài liệu `doc` vẫn cố định ở vị trí đầu; các trang chưa liệt kê được thêm vào cuối theo thứ tự abc của đường dẫn.
- Tệp `name.md` trong thư mục con, nếu sau khi bỏ frontmatter chỉ chứa một tiêu đề cấp một (`# Tiêu đề`), sẽ được dùng làm nhãn nhóm của thư mục đó, không tạo trang độc lập; khi thiếu bản dịch sẽ quay về tiêu đề ngôn ngữ nguồn. `name.md` có nội dung chính vẫn được xử lý như trang thông thường.

Các trang được sắp xếp ổn định theo đường dẫn đầu ra; với cùng một đầu ra chỉ giữ lại nguồn khớp đầu tiên.

- Khi phát hành, `publish: false` ở phần đầu văn bản nguồn sẽ loại trừ định tuyến, thành phần, từ điển và chỉ mục đa ngôn ngữ tương ứng. Nếu thành phần công khai hoặc bản demo của nó tham chiếu trực tiếp hay gián tiếp đến bản nháp, build sẽ liệt kê chuỗi phụ thuộc và dừng lại.
- Nếu bản dịch của trang đã phát hành bị thiếu, trống hoặc được đánh dấu riêng là bản nháp, build sẽ gom lỗi và giữ nguyên thư mục phát hành trước đó. Từ điển thiếu từ cũng sẽ ngăn chặn việc phát hành.
- Chế độ phát triển (`webc dev`): các trang và thành phần được đánh dấu `publish: false` vẫn hiển thị phần giới thiệu, nội dung và demo, đồng thời gắn nhãn 「Chưa xuất bản」 ở thẻ và tiêu đề, nhưng không được đưa vào `llms.txt`, `sitemap.xml` và RSS. Bản dịch bị thiếu không ảnh hưởng đến việc duyệt các ngôn ngữ đã có; khi truy cập đường dẫn ngôn ngữ của tài liệu hoặc blog chưa được dịch sẽ trả về 404.

## Chỉ mục đa ngôn ngữ

Trong `site.nt`, đặt `url` thành địa chỉ đầy đủ của trang web chính thức, ví dụ `https://webc.site`. Cả `page` và `s3` đều xuất bản chỉ mục ngôn ngữ và bản đồ trang web trên trang chính. Máy chủ phát triển sử dụng đường dẫn của `page`. Ứng dụng ngoại tuyến chỉ xuất `index.html` và `app.js`.

- `/llms.txt` liệt kê điểm vào chỉ mục theo ngôn ngữ, ngôn ngữ truy cập mặc định đứng đầu.
- `/zh/llms.txt` nhóm theo tài liệu, blog và thành phần, liệt kê tiêu đề, mô tả ngắn và địa chỉ Markdown. Các ngôn ngữ khác thay `zh` bằng mã ngôn ngữ tương ứng.
- `/sitemap.xml` là chỉ mục tổng gửi đến công cụ tìm kiếm. Mỗi ngôn ngữ bắt đầu từ tệp dạng `/zh/sitemap.xml.gz`, khi vượt quá 50.000 địa chỉ hoặc 50 MiB sau khi giải nén thì tiếp tục tạo các phân đoạn như `sitemap-2.xml.gz`. Khi triển khai, cung cấp tệp gzip nguyên bản, tránh nén lại.
- Mỗi bản ghi site map chỉ bao gồm địa chỉ trang web chính thức, liệt kê các bản dịch khả dụng và `x-default` trỏ tới `lang.default`. Khi văn bản gốc có lịch sử, ghi vào `lastmod`. Bản dịch không có lịch sử sửa đổi riêng, bỏ qua trường này.

### Nội dung Markdown

Chỉ các trang có tệp nguồn mới xuất nội dung. Khi xây dựng sẽ xóa siêu dữ liệu đầu, tệp kho và hình ảnh dùng chung địa chỉ gốc của `md`.

- `page` cung cấp trực tiếp các tệp như `/zh/index.md`, `/zh/doc/dev.md`. Nội dung có thể liên kết chéo qua các đường dẫn này.
- Chế độ S3 đặt nội dung chính vào tập hợp tài nguyên, với tên khóa là `<hash>.md` và loại là `text/markdown; charset=utf-8`. Trình xây dựng trước tiên xác định địa chỉ nội dung chính, sau đó tạo các trang và chỉ mục tham chiếu đến địa chỉ đó.
- Trong chế độ `s3`, liên kết chéo tài liệu trong nội dung trỏ đến trang web của ngôn ngữ tương ứng, tránh việc tên tệp của hai tài liệu phụ thuộc lẫn nhau. Trang web cung cấp địa chỉ Markdown của phiên bản hiện tại.

Trang đầu và các lần điều hướng tiếp theo dùng chung nhiệm vụ nạp module theo mã view. Khi chuyển bài, mã view đã nạp được tái sử dụng, còn nội dung trang và trạng thái mount vẫn do trang hiện tại quản lý. Sau khi nạp thất bại, lần điều hướng tiếp theo sẽ yêu cầu nạp lại module.

Trang web dùng `rel="describedby"` trỏ đến chỉ mục ngôn ngữ, dùng `rel="alternate" type="text/markdown"` trỏ đến nội dung chính. Khi chuyển trang hoặc ngôn ngữ, địa chỉ chuẩn, liên kết chéo giữa các ngôn ngữ, tóm tắt chia sẻ và dữ liệu có cấu trúc được cập nhật đồng bộ. Trang 404 được đánh dấu `noindex`.

Định dạng tham khảo [đề xuất llms.txt](https://llmstxt.org/), [giao thức sitemap](https://www.sitemaps.org/protocol.html) và [hướng dẫn trang web đa ngôn ngữ của Google](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Tệp công khai

`public/` ở thư mục gốc dự án tương ứng với đường dẫn gốc của trang web. Khi phát triển, Rsbuild cung cấp tệp, `page` sao chép chúng vào thư mục đầu ra, chế độ S3 đọc chúng vào bộ sưu tập đối tượng trang chính. Ứng dụng ngoại tuyến không bao gồm các tệp này.

- Biểu tượng trang web đọc `logo.svg` trong thư mục trang. Build cục bộ sao chép tệp nguồn thành `public/favicon.svg`. Chế độ S3 tạo đối tượng cùng tên trong bộ nhớ. Cả hai chế độ đều tạo `favicon.ico`, PNG và danh sách ứng dụng. Trình duyệt đọc biểu tượng tab từ `/favicon.ico`.
- Khi quét tuyến, máy chủ phát triển chỉ đọc văn bản nguồn; chỉ khi truy cập trang, thư mục hoặc chỉ mục mới đọc bản dịch của ngôn ngữ tương ứng. Bản dịch và kết quả thiếu bản dịch đều được lưu đệm đến lần quét tiếp theo. Trước khi xuất bản vẫn kiểm tra bản dịch của tất cả các trang.
- Máy chủ phát triển gộp các lần lưu trong khoảng thời gian ngắn tại các thư mục site, component và extension thành một lần quét. Các lần quét được thực hiện theo trình tự; khi thành công sẽ chuyển route. Nếu cấu hình sai, giữ nguyên trang hiện tại; sau khi sửa xong chỉ cần lưu lại là có thể thử lại.
- Máy chủ phát triển theo dõi tệp nguồn biểu tượng. Sau khi lưu, biểu tượng sẽ tự động được tạo lại và thông báo làm mới trang. Nếu SVG tạm thời không thể phân tích, phiên bản biểu tượng trước đó sẽ được giữ lại và tiếp tục cập nhật sau khi đã sửa lỗi.
- Manifest ứng dụng cung cấp biểu tượng trong suốt và biểu tượng có thể cắt cho các kích thước 192 và 512 pixel. Biểu tượng có thể cắt và biểu tượng cảm ứng Apple sử dụng `favicon.bg` làm màu nền. `favicon.pad` biểu thị khoảng trắng một bên trên canvas 64 đơn vị, mặc định là 12. Biểu tượng có thể cắt cần có ít nhất 14 đơn vị khoảng trắng để đảm bảo bốn góc của hình vuông nằm trong [vùng an toàn hình tròn](https://www.w3.org/TR/appmanifest/#icon-masks).
- Nộp các tệp nguồn biểu tượng, cấu hình trang web và các tệp công khai được duy trì thủ công. Các biểu tượng và manifest ứng dụng được tạo tự động trong `public/` không cần nộp, tên tệp được liệt kê trong `.gitignore` ở thư mục gốc của dự án.
- Lần khởi động đầu tiên sẽ tạo tệp `robots.txt` còn thiếu, sau đó các thay đổi thủ công sẽ được giữ lại. Khi tên miền thay đổi, vui lòng cập nhật đồng bộ địa chỉ sơ đồ trang web trong tệp này.
- Có thể đặt tệp xác minh tên miền vào `public/`. Sơ đồ trang web và RSS được tạo dựa trên định tuyến, không cần duy trì thủ công.

## Xuất phụ trợ

Khi nhập theo đường dẫn, các giao diện phụ trợ xây dựng sau cũng sẽ được cung cấp:

- `confLoad(options)` trong `@webc.site/site/conf.js`: tham số bao gồm `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`, trả về cấu hình site đã chuẩn hóa.
- `@webc.site/site/dev.js` xuất mặc định hàm khởi động máy chủ phát triển, tham số bao gồm `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`.
- `routeScan(conf)` của `@webc.site/site/route.js`: trả về `{ use_ui, dict_dir_li, lang_li, comp_li, page_li, doc_groups, doc_order }`. Trang có tệp nguồn đọc nội dung chính qua `page.source.text(lang)`. Những nơi trước đây gọi `text.get(lang)` nay chuyển sang gọi hàm này; khi xác định có bản dịch hay không thì so sánh với `undefined`.
- [Công cụ dòng lệnh](https://www.npmjs.com/package/@webc.site/cli) đã cấu hình callback dịch và phát hành thành phần.
