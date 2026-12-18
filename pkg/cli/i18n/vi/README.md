# @webc.site/cli

Công cụ dòng lệnh `webc`, chịu trách nhiệm tạo khung thành phần (scaffolding), gỡ lỗi cập nhật nóng (hot reload), xây dựng thành phần Web độc lập theo hai bước, tải xuống và cài đặt thành phần không cần npm, biên dịch dịch thuật đa ngôn ngữ và xây dựng trang trình bày tĩnh.

Mỗi lệnh con đồng thời được xuất dưới dạng module theo đường dẫn, có thể được gọi theo kiểu lập trình trong script Node hoặc Bun.

## Cài đặt

Cài đặt công cụ dòng lệnh toàn cục (cần cài đặt [Bun](https://bun.sh/) trước):

```sh
bun i -g @webc.site/cli
```

## Sử dụng

Tạo và xem trước một component đơn lẻ hoặc toàn bộ site trưng bày:

```sh
# Tạo khung thành phần, kiểu dáng, mục từ và mẫu minh họa bên dưới ui/Alert
webc new Alert

# Khởi động server phát triển site trưng bày toàn bộ thư viện
webc dev

# Khởi động máy chủ gỡ lỗi cho một component
webc dev Copy
```

Chạy `webc add api` để cài đặt cấu hình mặc định cho yêu cầu trang, mã xác minh và hộp thoại đăng nhập. Mỗi mô-đun tham gia khởi tạo giữ lại tệp `default.js` riêng; sau khi chỉnh sửa cục bộ, cài đặt lại sẽ giữ nguyên các thay đổi đó. Sử dụng `--force` sẽ ghi đè lên các chỉnh sửa cục bộ. Xem thêm tại [Khởi tạo toàn trang](https://webc.site/zh/ui/api).

Xây dựng thành phần độc lập qua hai bước và tải xuống thư mục đích.

```sh
# Bước một: biên dịch ui/ thành component có thể tải xuống, dễ đọc, dùng đường dẫn tương đối, không phụ thuộc npm (dist/dl)
webc dl

# Bước hai: từ dist/dl tạo sản phẩm đã nén và có thể import qua URL trực tuyến, hướng đến phát hành CDN/npm (dist/pub)
webc pub

# Tải Copy và các component phụ thuộc từ npm CDN mặc định về src/ui (không sửa package.json)
webc add Copy

# Chỉ tải ngôn ngữ được chỉ định theo nhu cầu và tùy chỉnh nguồn hoặc thư mục đầu ra
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Dịch và xây dựng trang trình bày hoặc gói ngôn ngữ:

```sh
# Kiểm tra cú pháp .nt và thực hiện dịch tăng dần qua @i18n.site/sdk
webc tran

# Chỉ biên dịch gói ngôn ngữ vào dist/i18n
webc i18n

# Xây dựng trang trình bày độc lập (đồng thời xuất gói thành phần trực tuyến /c/ và gói ngôn ngữ minh họa tải lười theo thành phần), có thể khởi chạy xem trước cục bộ
webc site --preview
```

## Tham số dòng lệnh

### `new <name>`

Tạo khung thành phần thuần hàm trong thư mục thành phần được chỉ định, đồng thời tạo `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` và `demo/i18n/<from>/_.nt`.

- `<name>`: tham số vị trí bắt buộc, tên component
- `--ui-dir`: thư mục gốc của thư viện component, mặc định `ui`
- `--from`: mã ngôn ngữ nguồn, mặc định `zh`

### `dev [comp]`

Khởi chạy máy chủ gỡ lỗi cô lập một thành phần hoặc máy chủ phát triển trang trình bày.

- `[comp]`：Tên thành phần tùy chọn, nếu bỏ qua sẽ khởi động dịch vụ hiển thị toàn bộ trang
- --ui-dir: thư mục gốc của thư viện component, mặc định là `ui`
- `--site-dir`: Thư mục mã nguồn trang web, mặc định `site`
- `--conf, -c`: Đường dẫn tệp cấu hình trang, mặc định đọc `<site-dir>/site.nt`
- `--from`：Mã ngôn ngữ nguồn, mặc định là `zh`
- `--ext`: Ghi đè phần mở rộng định tuyến của trang
- `--port`: Cổng gỡ lỗi Web, mặc định là `3000`
- `--host`：Địa chỉ máy chủ lắng nghe, mặc định là `127.0.0.1`

### `dl`

Bước đầu tiên xây dựng: biên dịch thư mục thành phần thành một thư mục ESM độc lập, có thể đọc được và không phụ thuộc vào npm (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, thời gian chạy chia sẻ `_/` và `manifest.json`).

- --ui-dir: thư mục gốc của thư viện component, mặc định là `ui`
- `--from`：mã ngôn ngữ nguồn, mặc định `zh`
- `--out`：thư mục đầu ra, mặc định `dist/dl`
- `--tran`：chạy `tran` dịch gia tăng trước khi xây dựng, mặc định `false`

### `pub`

Bước 2 xây dựng: Chỉ đọc thư mục đầu ra `dl`, tạo gói phát hành hai lớp gồm thư mục gốc chứa tệp nén `<Comp>.js` (CSS nội tuyến, tách và loại trùng lặp `svg/<hash>.js`, thư mục đơn thành phần `i18n/<Comp>/<lang>.js`) cùng thư mục con `dl/`.

- `--dl`: Thư mục kết quả bước 1 xây dựng, mặc định `dist/dl`
- `--out`: Thư mục đầu ra gói phát hành, mặc định `dist/pub`
- `--name`: Tên gói trong `package.json` được tạo, mặc định `@webc.site/ui`
- `--ver`: Chỉ định phiên bản gói, nếu bỏ qua sẽ đọc `package.json` trong thư mục làm việc hiện tại hoặc dùng dự phòng `0.1.0`

### `add <comp..>`

Tải xuống các thành phần không phụ thuộc npm cùng phụ thuộc truyền từ sản phẩm `dl` bước 1 vào thư mục mục tiêu, không sửa đổi `package.json` của host, đồng thời duy trì `cache.csv` trong thư mục đầu ra để bảo vệ tệp đã chỉnh sửa thủ công cục bộ (khi phát hiện chỉnh sửa cục bộ, mặc định bỏ qua, không ghi đè).

- `<comp..>`：Tham số vị trí bắt buộc, hỗ trợ tên thành phần (`Copy`), tên đầy đủ có gói (`@scope/pkg@ver/Comp`) hoặc URL trực tuyến
- `--from, --src`: Nguồn thành phần, hỗ trợ tên gói npm, thư mục cục bộ hoặc địa chỉ HTTP từ xa, mặc định là `@webc.site/ui`
- `-o, --out`：Thư mục ghi đầu ra, mặc định là `src/ui`
- `--lang`：Chỉ định danh sách mã ngôn ngữ cần tải xuống (ngôn ngữ nguồn gốc luôn được giữ lại; nếu bỏ qua sẽ tải tất cả các ngôn ngữ có sẵn)
- `--force`: Ghi đè bắt buộc khi có tệp đã chỉnh sửa thủ công cục bộ, mặc định là `false`

Các thành phần sử dụng đa ngôn ngữ sẽ phụ thuộc vào `$i18n/_.js` thông qua nhập tương đối. `webc dl` sẽ biên dịch tệp vào của thành phần, các mô-đun JS phụ trợ được tham chiếu từ tệp vào và macro `$i18n` trong `default.js`. `webc add` tự động cài đặt mô-đun này; khi cài đặt riêng lẻ, dùng `webc add '$i18n'`. Sau khi phát hành lên CDN, tệp tương ứng là `$i18n.js`.

### `site [mode]`

Dùng `webc site app`, `webc site page` hoặc `webc site s3` để chọn chế độ xây dựng. Nếu bỏ qua, mặc định xây dựng `page`. Trong kho lưu trữ, có thể dùng `bun site` thay cho `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev/index.html
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
  s3/
    www/
      index.html
      zh/doc/dev/index.html
      favicon.svg
      robots.txt
      sitemap.xml
    assets/<hash>
    mime.json
```

- `app` phù hợp với WebView trên điện thoại. Điểm vào sử dụng định tuyến dạng `#/zh/doc/dev`. Dữ liệu trang, bản demo, mục từ và phụ thuộc mã đều được đóng gói vào một tệp JS. Kiểu dáng được nhúng cùng gói, sử dụng phông chữ hệ thống. Giao diện API nghiệp vụ vẫn do ứng dụng cung cấp.
- `page` triển khai toàn bộ `page/` vào thư mục gốc của trang. Mỗi định tuyến mặc định tạo `index.html` trong thư mục tương ứng; truy cập `/zh/doc/dev` có thể đọc được tài liệu đã kết xuất sẵn. Chuyển hướng trong trang tải JSON theo nhu cầu. Giữ lại 404, RSS, sơ đồ trang web, biểu tượng và gói thành phần `/c/`.
- `s3` trước tiên tải lên các đối tượng dưới `assets/` đến tên miền tài nguyên độc lập theo Content-Type được chỉ định trong `mime.json`, sau đó phát hành `www/`. Tên miền tài nguyên cần cho phép trang chính đọc chéo miền; phạm vi Cookie của trang chính nên loại trừ tên miền tài nguyên. Tệp HTML và SEO vẫn ở lại trang chính.

Ghi cài đặt phát hành vào `site/site.nt`; khi chuyển đổi chế độ chỉ cần truyền tên chế độ.

```nt
out: dist/site
ui_dir: ui
from: zh
publish: publish.js

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` là thư mục gốc đầu ra chung cho cả ba chế độ. `ui_dir` chỉ định thư mục thư viện thành phần, `from` chỉ định ngôn ngữ nguồn.
- `page.prefix` chỉ định đường dẫn tài nguyên, mặc định là `/a/`. Sau khi đổi thành `/static/`, tài nguyên cũng sẽ được ghi vào `page/static/`.
- Điền tên miền và đường dẫn tài nguyên độc lập vào `s3.prefix`. Trước khi phát hành, hãy thay thế tên miền ví dụ. Đặt `s3.extensionless` thành `false` để giữ lại phần mở rộng gốc của các loại tệp.
- Cả hai chế độ trang web đều có thể đặt `ext: .html` để giữ phần mở rộng của trang, hoặc đặt `cdn_out` để chỉ định thư mục đầu ra tài nguyên riêng. Thư mục đầu ra được phân giải tương đối so với thư mục làm việc; khi xây dựng sẽ được dọn dẹp, vì vậy hãy sử dụng thư mục chuyên dụng.
- Đặt `tran: true` ở cấp trên cùng để chạy dịch tăng dần trước khi xây dựng; mặc định là tắt.

`publish` trỏ đến tệp cấu hình JS cùng thư mục với `site.nt`, được tải khi xây dựng. Ví dụ dưới đây cho Page đóng gói phụ thuộc, cho S3 tải phiên bản `icode` được chỉ định từ jsDelivr. Nếu Page cũng sử dụng cùng ánh xạ, thêm `page: { importmap }` vào đối tượng xuất.

```js
const importmap = {
  '@i18n.site/icode/': 'https://cdn.jsdelivr.net/npm/@i18n.site/icode@0.1.5/'
}

export default {
  s3: { importmap }
}
```

- Khóa của `importmap` có thể khớp chính xác với mô-đun, hoặc dùng tiền tố gói kết thúc bằng `/` để khớp đường dẫn con. Giá trị của ánh xạ tiền tố cũng phải kết thúc bằng `/`. Nếu bỏ qua ánh xạ, sẽ đóng gói phụ thuộc cục bộ. App luôn đóng gói phụ thuộc.
- Mặc định chỉ ghi xuống đĩa. Để tải lên khi xây dựng, thêm `async upload(key, buf, mime)` vào `s3` trong cấu hình JS. Ghi nguyên vẹn `buf` vào đối tượng tương ứng với `prefix + key`, đặt Content-Type thành `mime`. Trình xây dựng sẽ chờ tải lên hoàn tất; nếu tải lên thất bại cần ném ngoại lệ. Giá trị trả về không tham gia đặt tên.
- Tên tài nguyên được tạo từ mã băm của nội dung cuối cùng. Trình xây dựng xử lý trước các tệp được tham chiếu, sau đó ghi lại tham chiếu và tính mã băm cho tệp cấp trên. Khi các khối hình thành vòng lặp, quá trình xây dựng sẽ thất bại và liệt kê chuỗi tham chiếu.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` hoặc `-c` chỉ định tệp cấu hình trang web; mặc định đọc `site/site.nt`.
- `--preview` khởi động dịch vụ xem trước sau khi xây dựng; địa chỉ lắng nghe do `preview.host` và `preview.port` xác định.

### `i18n`

Quét toàn bộ mục từ của các thành phần trong thư mục, biên dịch để tạo gói ngôn ngữ theo module thành phần ở chế độ dev hoặc tổng hợp theo băm nội dung ở chế độ production.

- `--dir`: Mảng thư mục cần quét, mặc định `['ui']`
- `--from`: Mã ngôn ngữ nguồn dự phòng, mặc định `zh`
- `--mode`: Chế độ biên dịch, hỗ trợ `prod` và `dev`, mặc định `prod`
- `--suffix`: Hậu tố tên tệp gói production, khi đặt chuỗi rỗng sẽ xuất tên băm thô, mặc định `.js`
- `--out`: Thư mục đầu ra cục bộ, mặc định `dist/i18n`
- `--s3`: Tải gói ngôn ngữ production lên lưu trữ đối tượng và ghi liên kết trả về vào `lang_map`, mặc định `false`
- `--tran`: Gọi `tran` để dịch các mục từ trước khi biên dịch, mặc định `false`
- `--include-demo`: Có bao gồm các mục từ trong thư mục `demo` hay không, mặc định `false`

### `tran`

Trước tiên dùng [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) để xác thực cú pháp `.nt` một lớp và biến chèn, sau đó gọi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) để dịch các mục từ và tài liệu.

- `--dir`: Mảng thư mục cần dịch, khi để trống và tồn tại `i18n.nt` thì thực hiện theo quy tắc trong tệp cấu hình
- `-c, --conf`: Chỉ định đường dẫn tệp cấu hình tác vụ
- `--from`: Mã ngôn ngữ nguồn, mặc định `zh`
- `-t, --to`: Chỉ định mảng mã ngôn ngữ đích, hỗ trợ phân tách bằng dấu phẩy hoặc truyền tham số lặp
- `--api-conf`: Đường dẫn tệp cấu hình giao diện mô hình (mặc định đọc `I18N_API_CONF` hoặc thư mục cấu hình hệ thống `i18n.site/api.nt`)
- `-j, --jobs`: Giới hạn tối đa luồng dịch đồng thời toàn cục
- `--theirs`: Khi có đánh dấu xung đột Git, ưu tiên sử dụng phía được hợp nhất, mặc định là `false`
- `--purge`: Xóa bộ nhớ đệm bản dịch của thư mục đích và thoát, không yêu cầu giao diện dịch, mặc định là `false`
- `--check`：Thực hiện kiểm tra cấu trúc `.nt` trước khi dịch, có thể dùng `--no-check` để bỏ qua, mặc định là `true`
- `--plain`：Buộc xuất tiến độ dịch theo từng dòng, mặc định tự động làm mới thanh tiến độ trong terminal, mặc định là `false`
- `--quiet`：Tắt xuất tiến độ dịch theo thời gian thực, mặc định là `false`
- `--retry`: Số vòng tự động thử lại dịch bổ sung khi một số tệp bị lỗi, mặc định `3`

## Giao diện lập trình

Các mô-đun con lệnh nằm trong `@webc.site/cli/cmd/`. Hàm xuất mặc định nhận một đối tượng tùy chọn hoặc truyền tham số theo vị trí; tên tham số là dạng snake_case tương ứng với tùy chọn dòng lệnh.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, tạo thư mục thành phần và trả về đường dẫn tuyệt đối của nó.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, ext, cache_dir, port, host })`, mặc định `comp` rỗng, `port` là `3000`, `host` là `127.0.0.1`. Trả về `{ web, url }`; ở chế độ toàn trang còn bao gồm `conf` đã chuẩn hóa.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, mặc định đầu ra là `dist/dl`, trả về `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, mặc định đọc từ `dist/dl`, đầu ra là `dist/pub`, tên gói là `@webc.site/ui`, trả về `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add({ comp_li, cwd, from, out, lang_li, force, fetchFn, cdn_li })`, mặc định nguồn là `@webc.site/ui`, đầu ra là `src/ui`. `fetchFn` có thể thay thế yêu cầu mạng, `cdn_li` chỉ định danh sách máy chủ CDN. Trả về `{ comp_li, written_li, skipped_li, kept_li, pkg_path, pkg_added, pkg_upgraded, out_dir }`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, mặc định quét `['ui']`, chế độ `prod`, đầu ra là `dist/i18n`, trả về `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Khi `clear` là đúng thì trả về `{ cleared }`, nếu không thì trả về kết quả dịch của SDK. `on_progress(ev)` nhận sự kiện tiến độ, các trường sự kiện bao gồm `kind`, `done`, `total`, `hit`, `fail`, `out` và `msg`. Mô-đun cũng xuất `progressRender(plain, out)`, trả về hàm gọi lại hiển thị tiến độ.
- `cmd/site.js`: `site(cwd)` trả về tác vụ xây dựng trang đã cấu hình hàm gọi lại dịch và hàm gọi lại phát hành thành phần, có thể tiếp tục thiết lập theo chuỗi và gọi `build()`.

Các giá trị mặc định của tùy chọn được tập trung trong `@webc.site/cli/const.js`, bao gồm `DEFAULT_UI_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_DEST`, `DEFAULT_PKG`, `DEFAULT_SUFFIX` và `DEFAULT_RETRY`.

## Tệp cấu hình

### Cấu hình tác vụ dịch `i18n.nt`

Khi chạy `webc tran` mà không chỉ định `--dir`, công cụ sẽ tìm kiếm `i18n.nt` trong thư mục làm việc:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: đường dẫn đến thư mục `i18n` cần quét hoặc mẫu ký tự đại diện
- `from`: mã ngôn ngữ nguồn
- `to`: danh sách mã ngôn ngữ đích; nếu bỏ qua, bản dịch sẽ được thực hiện sang tất cả các ngôn ngữ được hỗ trợ

Cấu hình giao diện mô hình `api.nt`, bảng thuật ngữ `i18n.term.nt` và cơ chế bộ nhớ đệm dịch được quản lý thống nhất bởi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Biến môi trường để tải lên bộ lưu trữ đối tượng

Khi chạy `webc i18n --s3`, gói ngôn ngữ được tải lên theo mã băm nội dung thông qua [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Dùng `--suffix` để quyết định ghi vào đối tượng có phần mở rộng hay không có phần mở rộng.
