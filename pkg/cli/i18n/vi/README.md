# @webc.site/cli

`webc` là công cụ dòng lệnh, chịu trách nhiệm tạo khung component, gỡ lỗi hot-reload, build component Web độc lập theo hai bước, tải xuống và cài đặt component không cần npm, biên dịch bản dịch đa ngôn ngữ và đóng gói production cho Web và Lynx.

Mỗi lệnh con đồng thời được xuất dưới dạng module theo đường dẫn, có thể được gọi theo kiểu lập trình trong script Node hoặc Bun.

## Cài đặt

Cài đặt công cụ dòng lệnh toàn cục (cần cài đặt [Bun](https://bun.sh/) trước):

```sh
bun i -g @webc.site/cli
```

## Sử dụng

Tạo và xem trước một component đơn lẻ hoặc toàn bộ site trưng bày:

```sh
# Tạo component, style, mục từ và mẫu xem trước trong ui/Alert
webc new Alert

# Khởi động server phát triển site trưng bày toàn bộ thư viện
webc dev

# Khởi động server gỡ lỗi cho một component, kèm theo dịch vụ Lynx bundle và container desktop
webc dev Copy --lynx --desktop
```

Build component độc lập không phụ thuộc npm theo hai bước, rồi tải xuống thư mục đích:

```sh
# Bước một: biên dịch ui/ thành component có thể tải xuống, dễ đọc, dùng đường dẫn tương đối, không phụ thuộc npm (dist/dl)
webc dl

# Bước hai: từ dist/dl tạo sản phẩm đã nén và có thể import qua URL trực tuyến, hướng đến phát hành CDN/npm (dist/pub)
webc pub

# Tải Copy và các component phụ thuộc từ npm CDN mặc định về src/ui (không sửa package.json)
webc add Copy

# Chỉ tải ngôn ngữ được chỉ định theo nhu cầu và tùy chỉnh nguồn hoặc thư mục đầu ra
webc add I18n --lang zh,en -o public/ui --from https://example.com/c/Copy.js
```

Dịch và build toàn bộ site hoặc ứng dụng hai nền tảng:

```sh
# Kiểm tra cú pháp .nt và thực hiện dịch tăng dần qua @i18n.site/sdk
webc tran

# Chỉ biên dịch gói ngôn ngữ hai nền tảng vào dist/i18n
webc i18n --target all

# Biên dịch gói ngôn ngữ và build sản phẩm production cho Web và Lynx
webc build --target all

# Build site trưng bày độc lập (xuất đồng bộ gói component trực tuyến /c/), có thể khởi động dịch vụ xem trước cục bộ cùng lúc
webc site --preview
```

## Tham số dòng lệnh

### `new <name>`

Tạo khung component hàm thuần trong thư mục component được chỉ định.

- `<name>`: tham số vị trí bắt buộc, tên component
- `--ui-dir`: thư mục gốc của thư viện component, mặc định `ui`
- `--from`: mã ngôn ngữ nguồn, mặc định `zh`

### `dev [comp]`

Khởi động server phát triển cho một component hoặc toàn bộ site trưng bày.

- `[comp]`：Tên thành phần tùy chọn, nếu bỏ qua sẽ khởi động dịch vụ hiển thị toàn bộ trang
- --ui-dir: thư mục gốc của thư viện component, mặc định là `ui`
- `--from`：Mã ngôn ngữ nguồn, mặc định là `zh`
- `--port`：Cổng gỡ lỗi Web, mặc định là `3000` (dịch vụ Lynx sử dụng `port + 1`)
- `--host`：Địa chỉ máy chủ lắng nghe, mặc định là `127.0.0.1`
- --lynx: Khởi động đồng thời máy chủ phát triển biên dịch Lynx và kênh làm mới tự động `/_webc_reload`, mặc định là `false`
- `--desktop`: Bật chế độ gỡ lỗi Lynx và khởi động máy chủ gỡ lỗi desktop `desktop/lynxtron`, mặc định là `false`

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
- `--from`：Nguồn của component, hỗ trợ tên package npm, thư mục cục bộ hoặc địa chỉ HTTP từ xa, mặc định là `@webc.site/ui`
- `-o, --out`：Thư mục ghi đầu ra, mặc định là `src/ui`
- `--lang`：Chỉ định danh sách mã ngôn ngữ cần tải xuống (ngôn ngữ nguồn gốc luôn được giữ lại; nếu bỏ qua sẽ tải tất cả các ngôn ngữ có sẵn)
- `--force`: Ghi đè bắt buộc khi có tệp đã chỉnh sửa thủ công cục bộ, mặc định là `false`

### `site`

Xây dựng trang web trưng bày các thành phần tĩnh có thể phát hành, xuất ra JSON danh sách thành phần và tài liệu Markdown cho từng ngôn ngữ, đồng thời gắn gói phát hành độc lập vào `/c/` (bao gồm cả `/c/dl/`).

- --ui-dir: thư mục gốc của thư viện component, mặc định là `ui`
- `--site-dir`: Thư mục mã nguồn trang web, mặc định `site`
- `--from`: Mã ngôn ngữ nguồn, mặc định `zh`
- `--out`: Thư mục đầu ra, mặc định `dist/site`
- `--suffix`: Hậu tố tên tệp gói ngôn ngữ băm nội dung, mặc định `.js`
- `--s3`: Tải gói ngôn ngữ production lên lưu trữ đối tượng qua [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up), mặc định `false`
- `--tran`: Thực hiện `tran` dịch gia tăng trước khi build, mặc định `false`
- `--preview`: Khởi động dịch vụ xem trước HTTP cục bộ sau khi build (bao gồm SPA fallback), mặc định `false`
- `--port`: Cổng xem trước cục bộ, mặc định `4173`
- `--host`: Địa chỉ máy chủ xem trước cục bộ, mặc định `127.0.0.1`

### `i18n`

Quét toàn bộ mục từ của các thành phần trong thư mục, biên dịch để tạo gói ngôn ngữ theo module thành phần ở chế độ dev hoặc tổng hợp theo băm nội dung ở chế độ production.

- `--dir`: Mảng thư mục cần quét, mặc định `['ui']`
- `--from`: Mã ngôn ngữ nguồn dự phòng, mặc định `zh`
- `--target`: Mục tiêu biên dịch, hỗ trợ `web`, `lynx` hoặc `all`, mặc định `web`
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
- `--retry`：Số vòng thử lại tự động dịch bổ sung khi một số tệp thất bại, mặc định là `1`

### `build`

Thực hiện biên dịch gói ngôn ngữ production, thay thế cây cú pháp trừu tượng `$i18n` và xây dựng hai đầu bằng Rsbuild.

- `--entry`: đường dẫn tệp đầu vào, nếu bỏ qua sẽ tự động tìm `demo/_.js` hoặc `_.js` trong thành phần đầu tiên
- `--dir`: mảng thư mục quét mục từ, mặc định `['ui']`
- `--from`：Mã ngôn ngữ nguồn, mặc định là `zh`
- `--target`: mục tiêu xây dựng, hỗ trợ `web`, `lynx` hoặc `all`, mặc định là `web`
- --suffix: Đặt hậu tố cho gói ngôn ngữ đầu ra, mặc định là `.js`
- `--out`: Thư mục gốc đầu ra, mặc định là `dist`
- `--s3`: Tải gói ngôn ngữ lên bộ lưu trữ đối tượng và chèn URL trực tuyến vào cấu hình điểm vào, mặc định là `false`
- `--tran`: Tự động thực thi `tran` trước khi xây dựng, mặc định là `false`
- `--desktop`: Đồng bộ xây dựng sản phẩm Lynx và sao chép `main.lynx.bundle` vào `desktop/lynxtron`, mặc định là `false`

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

Khi bật `--s3`, gói ngôn ngữ sẽ được tải lên theo mã băm nội dung thông qua [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up); tham số `--suffix` dùng để quyết định ghi vào đối tượng có phần mở rộng hay đối tượng không có hậu tố.
