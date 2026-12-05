# webc

Hệ thống component hàm không framework và chuỗi công cụ xây dựng xuyên Web và Lynx.

Mỗi component được lưu trong thư mục độc lập chứa mã nguồn, style, mục từ đa ngôn ngữ và điểm nhập xem trước; giai đoạn xây dựng hỗ trợ xuất artifact ESM native không phụ thuộc npm, có thể tải xuống chỉnh sửa trực tiếp hoặc `import` qua URL trực tuyến.

Dựa trên [oxc-parser](https://www.npmjs.com/package/oxc-parser), các gọi `$i18n` được viết lại ở giai đoạn biên dịch thành truy cập gói ngôn ngữ theo chỉ số vị trí; khi chuyển ngôn ngữ, văn bản giao diện được làm mới tại chỗ mà không cần tải lại trang.

Giai đoạn phát triển tải mục từ theo nhu cầu từng component và hỗ trợ cập nhật nóng; gói phát hành độc lập tải ngôn ngữ tương ứng theo nhu cầu từng component; xây dựng toàn bộ trang web gộp theo ngôn ngữ thành tệp hash nội dung, tuỳ chọn tải lên object storage hoặc ghi vào thư mục cục bộ.

## Cài đặt

Cài đặt công cụ dòng lệnh toàn cục (cần cài [Bun](https://bun.sh/) trước):

```sh
bun i -g @webc.site/cli
```

## Sử dụng

Tạo component, khởi động xem trước trang demo, xây dựng hai bước gói component độc lập và tải xuống dự án tiêu dùng:

```sh
# Tạo scaffold component mới
webc new Alert

# Khởi động xem trước trang demo toàn bộ component
webc dev

# Khởi động debug cách ly đơn component (tuỳ chọn bật luồng debug Lynx)
webc dev Copy --lynx

# Bước một: xây dựng component đọc được, không phụ thuộc npm, có thể tải xuống vào dist/dl
webc dl

# Bước hai: từ dist/dl xây dựng gói hai lớp tham chiếu URL trực tuyến và phát hành npm vào dist/pub
webc pub

# Tải component cùng phụ thuộc từ CDN hoặc thư mục cục bộ không qua npm vào src/ui (không sửa package.json)
webc add Copy Toast -o src/ui

# Xây dựng tài sản production toàn bộ trang web và gói ngôn ngữ hash nội dung
webc build --target all
```

Cũng có thể import trực tiếp sản phẩm xây dựng bước hai qua URL trực tuyến trong trình duyệt hoặc mã phía trước:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Cấu trúc gói

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): công cụ dòng lệnh, tích hợp scaffold, debug, dịch, xây dựng hai bước, tải không qua npm và quy trình đóng gói toàn bộ trang web
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): trình biên dịch AST `$i18n`, bộ quét phụ thuộc import và bộ xác thực biên dịch gói ngôn ngữ `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): quản lý trạng thái đa ngôn ngữ, bus toàn cục xuyên instance, phát sóng xuyên tab và trình tải runtime hai đầu
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): plugin [Rsbuild](https://rsbuild.dev/) thống nhất cấu hình xây dựng Web và [Lynx](https://lynxjs.org/), kèm middleware trang demo
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): nguyên tử thao tác node native trình duyệt, tiêm style, gắn sự kiện, clipboard và thanh cuộn ảo
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): nguyên tử node hai đầu đồng bộ dựa trên Lynx Element PAPI và cầu nối hai luồng chính-nền
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): hộp giá trị phản ứng thuần hàm tối giản và nguyên tử đăng ký dẫn xuất

## Thư mục component

Mỗi component nằm trong `ui/<tên_component>/`, tự chứa toàn bộ tài nguyên runtime và tài liệu:

- `_.js`: điểm nhập chính của component, xuất hàm mount `(dom, ...args) => unmount`
- `_.styl`: style [Stylus](https://stylus-lang.com/), viết trong phạm vi tên class gốc của component, không `@import` xuyên component
- `i18n/<ngôn_ngữ>/_.nt`: mục từ key-value phẳng một lớp, hỗ trợ chèn mẫu [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<ngôn_ngữ>/README.md`: tài liệu mô tả component, tiêu đề dòng đầu dùng cho tóm tắt chỉ mục trang demo
- `demo/`: điểm nhập xem trước độc lập, tự động bỏ qua khi xây dựng gói tải xuống độc lập

## Component tích hợp sẵn

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): thẻ container có nhãn và mô tả nhiều dòng
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): nút sao chép một chạm, kèm thông báo trạng thái và tự động đặt lại
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): bộ chọn ngôn ngữ dạng dropdown
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): container thanh cuộn nổi tuỳ chỉnh đa nền tảng
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): bảng tab chuyển đổi trạng thái
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): thông báo nhẹ phía trên, hỗ trợ tự đóng, thay thế hàng đợi và nhấn Esc để thoát

## Cấu hình dịch thuật

Khi chạy `webc tran` hoặc truyền `--tran` trong lệnh xây dựng, dịch các mục từ `.nt` và tài liệu qua [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ví dụ `i18n.nt` tại thư mục gốc repo:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: wildcard thư mục cần quét để dịch
- `from`: mã ngôn ngữ nguồn
- `to`: danh sách mã ngôn ngữ đích; khi bỏ qua sẽ dịch sang toàn bộ ngôn ngữ đích có sẵn trong công cụ

Chi tiết giao diện các gói con và danh sách đầy đủ tham số dòng lệnh, xem tài liệu [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
