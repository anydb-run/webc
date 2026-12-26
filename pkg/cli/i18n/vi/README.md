# @webc.site/cli

Công cụ dòng lệnh `webc`, chịu trách nhiệm tạo khung thành phần, gỡ lỗi cập nhật nóng, xây dựng thành phần Web độc lập theo hai bước, đồng bộ thành phần dựa trên Git và liên kết mềm đường dẫn tương đối, biên dịch đa ngôn ngữ và xây dựng trang trình bày tĩnh.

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

Xây dựng hai bước thành phần độc lập, hoặc đồng bộ thành phần liên kết mềm từ kho `webc` ở thư mục cha.

```sh
# Bước một: biên dịch ui/ thành component có thể tải xuống, dễ đọc, dùng đường dẫn tương đối, không phụ thuộc npm (dist/dl)
webc dl

# Bước hai: từ dist/dl tạo sản phẩm đã nén và có thể import qua URL trực tuyến, hướng đến phát hành CDN/npm (dist/pub)
webc pub

# Clone hoặc cập nhật ../webc ở thư mục cha, quét tham chiếu dự án và liên kết mềm các thành phần cùng phụ thuộc bắc cầu vào ext/webc
webc add

# Liên kết mềm thành phần chỉ định, hoặc bỏ qua git pull để tái sử dụng kho cục bộ
webc add Copy --no-pull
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

Chữ cái đầu tiên xác định loại scaffold. Thư mục hiện có sẽ không bị ghi đè.

- `webc new motionCurve` sử dụng đặt tên camelCase, tạo tệp entry script thuần `_.js` và `i18n/<from>/README.md` tạm hoãn phát hành.
- `webc new Alert` sử dụng đặt tên PascalCase, tạo tệp entry component, tệp style, tài liệu hướng dẫn, mục từ component và demo độc lập.

- `<name>`: tham số vị trí bắt buộc, tên component
- `--ui-dir`: thư mục gốc của thư viện component, mặc định `ui`
- `--from`: mã ngôn ngữ nguồn, mặc định `zh`
- `--cat`: viết tên phân loại vào `site/compGroup.js` (dạng camelCase nhỏ mặc định gộp vào `cat_js`)

### `check`

Thống nhất thực thi kiểm tra đơn vị style, bảo vệ quy tắc tĩnh của kho, xác thực liên kết mềm `ext/webc` (nếu tồn tại, xác thực theo thư mục cha `../webc/ui`) và `knip`. Khi có lỗi, thoát với mã trạng thái khác không.

### `dev [comp]`

Khởi chạy máy chủ gỡ lỗi cô lập một thành phần hoặc máy chủ phát triển trang trình bày.

- `[comp]`：Tên thành phần tùy chọn, nếu bỏ qua sẽ khởi động dịch vụ hiển thị toàn bộ trang
- --ui-dir: thư mục gốc của thư viện component, mặc định là `ui`
- `--site-dir`: Thư mục mã nguồn trang web, mặc định `site`
- `--conf, -c`: Đường dẫn tệp cấu hình trang, mặc định đọc `<site-dir>/site.nt`
- `--from`：Mã ngôn ngữ nguồn, mặc định là `zh`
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

### `add [comp..]`

Tự động clone hoặc pull tăng tiến kho `webc` ở thư mục cha của dự án chứa (mặc định `../webc`), sau khi quét mã nguồn dự án và các view tích hợp được kích hoạt trong `site.nt`, liên kết mềm các thành phần cần thiết cùng phụ thuộc bắc cầu bằng đường dẫn tương đối tới `ext/webc`. Khi workspace có thay đổi chưa commit hoặc ở chế độ offline, hệ thống giữ bản sao cục bộ và tiếp tục đồng bộ liên kết mềm.

- `[comp..]`: tham số vị trí tùy chọn; khi bỏ qua sẽ tự động quét tham chiếu dự án, khi chỉ định sẽ tạo liên kết mềm theo thành phần cho trước cùng phụ thuộc bắc cầu
- `--ext, --out`: thư mục thành phần bên ngoài đích, mặc định `ext/webc`
- `--from`: chỉ định trực tiếp thư mục `ui` cục bộ, bỏ qua `git clone` và `git pull`
- `--repo`: địa chỉ kho Git sử dụng khi clone `webc`, mặc định `https://atomgit.com/anydb/webc.git`
- `--site-dir`: thư mục cấu hình và thư mục khởi điểm của trang dùng để quét các view tích hợp đã được kích hoạt, mặc định `site`
- `--pull` / `--no-pull`: có thực thi `git pull` khi kho `webc` đã tồn tại ở thư mục cha hay không, mặc định `true`
- `--list`: liệt kê các thành phần đã liên kết mềm cùng trạng thái
- `--check`: kiểm tra xem có liên kết mềm treo, sai sót hay xung đột hay không, thoát với mã trạng thái khác 0 khi phát hiện bất thường
- `--prune`: dọn dẹp các liên kết mềm không còn được tham chiếu bởi mã nguồn dự án hoặc phụ thuộc bắc cầu

Các thành phần sử dụng đa ngôn ngữ sẽ phụ thuộc vào `$i18n/_.js` thông qua import tương đối. `webc dl` sẽ biên dịch entry của thành phần, các module JS phụ được entry tham chiếu và macro `$i18n` trong `default.js`. `webc add` sẽ tự động liên kết module đó cùng phụ thuộc bắc cầu; khi liên kết riêng lẻ dùng `webc add '$i18n'`, sau khi phát hành lên CDN sẽ tương ứng với `$i18n.js`.

### `site [mode]`

Dùng `webc site app`, `webc site page` hoặc `webc site s3` để chọn chế độ xây dựng. Nếu bỏ qua, mặc định xây dựng `page`. Trong kho lưu trữ, có thể dùng `bun site` thay cho `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` phù hợp với WebView trên điện thoại. Điểm vào sử dụng định tuyến dạng `#/zh/doc/dev`. Dữ liệu trang, bản demo, mục từ và phụ thuộc mã đều được đóng gói vào một tệp JS. Kiểu dáng được nhúng cùng gói, sử dụng phông chữ hệ thống. Giao diện API nghiệp vụ vẫn do ứng dụng cung cấp.
- `page` triển khai toàn bộ `page/` đến thư mục gốc của trang web. Máy chủ cần ánh xạ `/zh/doc/dev` sang `/zh/doc/dev.html`. Điều hướng nội bộ tải JSON theo nhu cầu. Giữ nguyên 404, RSS, site map, icon và gói thành phần `/c/`.
- `s3` chỉ được xây dựng trong bộ nhớ. Miền tên tài nguyên cung cấp các tài nguyên băm và nội dung `<hash>.md`, trong khi trang chính cung cấp các trang web, index và sitemap. Miền tên tài nguyên cần cho phép trang chính đọc ngang miền. Trang chủ sử dụng `index.html`, các trang khác trực tiếp sử dụng các khóa đối tượng như `zh`, `zh/doc/dev`. Liên kết cũ `/zh/` sẽ chuyển hướng 301 đến `/zh`, giữ nguyên tham số truy vấn.

Cả hai chế độ trực tuyến đều xuất bản [llms.txt](https://llmstxt.org/) và `sitemap.xml` vào thư mục gốc của trang web. Mô hình chọn ngôn ngữ từ `/llms.txt`, sau đó tìm nội dung chính Markdown tương ứng từ `/zh/llms.txt`. Công cụ tìm kiếm chỉ cần gửi `/sitemap.xml`, tệp này sẽ liệt kê các phân mảnh gzip của từng ngôn ngữ. Địa chỉ nội dung chính của `page` có dạng `/zh/doc/dev.md`, còn địa chỉ nội dung chính của `s3` được tạo thành từ `s3.prefix` và tên tệp. Vui lòng đảm bảo nội dung chính có thể được đọc công khai.

Ghi cấu hình xuất bản vào `site/site.nt`, trong đó `url` dùng để tạo địa chỉ chuẩn và liên kết tuyệt đối trong chỉ mục.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` chỉ định thư mục gốc đầu ra của `page` và `app`. `from` chỉ định ngôn ngữ nguồn dùng khi quét trang và dịch.
- `lang.default` là ngôn ngữ dùng khi ngôn ngữ của khách truy cập không khớp, mặc định là `en`, phải là ngôn ngữ mà trang web hỗ trợ; `lang.order` chỉ định thứ tự ưu tiên của menu ngôn ngữ.
- Khi bản dịch của trang đã xuất bản bị thiếu, trống hoặc được đánh dấu là bản nháp, quá trình build sẽ liệt kê tất cả các mục thiếu trong một lần và giữ lại thư mục xuất bản trước đó.
- `page.prefix` chỉ định đường dẫn tài nguyên, mặc định là `/a/`. Sau khi đổi thành `/static/`, tài nguyên cũng sẽ được ghi vào `page/static/`.
- Điền tên miền và đường dẫn tài nguyên độc lập vào `s3.prefix`. Trước khi phát hành, hãy thay thế tên miền ví dụ. Đặt `s3.extensionless` thành `false` để giữ lại phần mở rộng gốc của các loại tệp.
- `page` có thể thiết lập `cdn_out` để chỉ định thư mục đầu ra tài nguyên riêng. Thư mục đầu ra được giải quyết tương đối so với thư mục làm việc, sẽ được dọn dẹp khi build, hãy sử dụng thư mục chuyên dụng.
- Đặt `tran: true` ở cấp trên cùng cho phép chạy dịch tăng phân trước khi build cục bộ. Chế độ S3 chỉ đọc bản dịch có sẵn.

`publish.js` và `site.nt` nằm trong cùng thư mục, được nạp khi build. Ví dụ dưới đây cho Page đóng gói phụ thuộc, cho S3 tải phiên bản `lang` chỉ định từ jsDelivr. Nếu Page cũng dùng cùng mapping, thêm `page: { importmap }` vào đối tượng export.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Khóa của `importmap` có thể khớp chính xác với mô-đun, hoặc dùng tiền tố gói kết thúc bằng `/` để khớp đường dẫn con. Giá trị của ánh xạ tiền tố cũng phải kết thúc bằng `/`. Nếu bỏ qua ánh xạ, sẽ đóng gói phụ thuộc cục bộ. App luôn đóng gói phụ thuộc.
- Trong `publish.js`, cấu hình `s3.publish(assets, pages)`. Trình xây dựng thu thập toàn bộ danh sách trong bộ nhớ và chờ hàm gọi lại khi hoàn tất việc xuất bản. Cả hai nhóm đối tượng đều dùng đường dẫn làm khóa và `[Buffer, loại MIME]` làm giá trị. Nếu không cấu hình hàm gọi lại, hệ thống chỉ thực hiện xây dựng.
- S3 tạo và nén HTML theo từng ngôn ngữ. Trang web tải các kiểu dáng, ánh xạ nhập khẩu và tập lệnh nghiệp vụ thông qua tệp `/B.js` cố định. Các liên kết đa ngôn ngữ được ghi vào sơ đồ trang web.
- Khi phát hành, đặt `Content-Type` theo loại đối tượng. Tải các tài nguyên có băm lên trước. Lần đầu kết nối, ghi `B.js` trước, sau đó ghi trang thường và trang chủ. Các lần phát hành sau, chuyển `B.js` sau trang chủ. Đặt `Cache-Control: no-store` cho `/B.js`, và cho CDN cùng service worker bỏ qua bộ nhớ đệm.
- `webc site s3 --preview` cung cấp trực tiếp các trang và tài nguyên tĩnh từ bộ nhớ, bỏ qua hàm gọi lại khi xuất bản. Ngoại trừ đường dẫn gốc, các địa chỉ có dấu gạch chéo ở cuối sẽ được chuyển hướng 301 đến địa chỉ không có dấu gạch chéo cuối cùng, đồng thời giữ nguyên các tham số truy vấn.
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
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, mặc định `comp` rỗng, `port` là `3000`, `host` là `127.0.0.1`. Trả về `{ web, url }`, chế độ toàn trang còn bao gồm `conf` đã chuẩn hóa.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, mặc định đầu ra là `dist/dl`, trả về `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, mặc định đọc từ `dist/dl`, đầu ra là `dist/pub`, tên gói là `@webc.site/ui`, trả về `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })`, clone hoặc pull kho `webc` ở thư mục cha và liên kết mềm các thành phần cùng phụ thuộc bắc cầu bằng đường dẫn tương đối, trả về `{ created, skipped, repo, action }`; đồng thời xuất `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` và các hằng trạng thái `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, mặc định quét `['ui']`, chế độ `prod`, đầu ra là `dist/i18n`, trả về `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Khi `clear` là đúng thì trả về `{ cleared }`, nếu không thì trả về kết quả dịch của SDK. `on_progress(ev)` nhận sự kiện tiến độ, các trường sự kiện bao gồm `kind`, `done`, `total`, `hit`, `fail`, `out` và `msg`. Mô-đun cũng xuất `progressRender(plain, out)`, trả về hàm gọi lại hiển thị tiến độ.
- `cmd/site.js`: `site(cwd)` trả về tác vụ xây dựng trang đã cấu hình hàm gọi lại dịch và hàm gọi lại phát hành thành phần, có thể tiếp tục thiết lập theo chuỗi và gọi `build()`.

Giá trị mặc định của các tùy chọn được tập trung trong `@webc.site/cli/const.js`, bao gồm `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` và `DEFAULT_RETRY`.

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
