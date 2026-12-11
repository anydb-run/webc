# Quy trình phát triển component

Kiến trúc component tái sử dụng bốn lớp và vòng lặp phát triển khép kín.

## 1. Phân tầng và tái sử dụng mã công

- Tầng nguyên thủy nền tảng [pkg/](../../pkg/): lưu trữ các nguyên thủy DOM, reactive, bộ biên dịch và công cụ build, không viết chủ đề thị giác hay logic nghiệp vụ
- Tầng công cụ thuần JS (`ui/<name>/`, đặt tên camelCase, như [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): lưu trữ hành vi và logic công cụ thuần JS dùng chung giữa các component; không chứa `_.styl` và `demo/`, có thể tham gia như module hạng nhất vào `webc add`, nhập CDN dạng file đơn và phân loại «Công cụ thuần JS» trên trang triển lãm
- Lớp thành phần kiểu dáng cơ bản (lớp `style`, đặt tên theo PascalCase): ví dụ [Lg](../../ui/Lg/) (token thiết kế và chất liệu kính), [Bg](../../ui/Bg/) (nền canvas liền mạch), [Btn](../../ui/Btn/) (hệ thống nút thống nhất), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` không có export JS nào, chỉ import tác dụng phụ của chính `_.styl` và các thành phần kiểu dáng cơ bản
- Tầng component tương tác và nội dung (loại `ui`, đặt tên PascalCase): tái sử dụng component style cơ sở và module công cụ thuần JS, xuất interface gắn node dạng hàm thuần và trả về handle unmount hoặc bộ điều khiển (tuple đa handle thì `unmount` đặt cuối, từ 4 phần tử trở lên trả về đối tượng đặt tên)
- Tầng lắp ráp trang triển lãm [site/](../../site/): giữ nguyên cấu hình trang [site.nt](../../site/site.nt), khung Pug và script entry, toàn bộ tương tác chung, nguyên thủy và bố cục đều hạ xuống `ui/` hoặc `pkg/`
- Bố cục demo dùng chung [ui/_demo/](../../ui/_demo/): thư mục tiền tố `_` chỉ dùng để `demo/` của component tái sử dụng style bố cục chung (như `.DemoRow`, `.DemoCol`, `.DemoMsg`), quy trình biên dịch và phân phối tự động bỏ qua thư mục tiền tố gạch dưới

## 2. Scaffolding và quy hoạch thư mục

- Trước khi tạo mới, hãy xem các component có sẵn trong [ui/](../../ui/) và [Chỉ mục component](./README.md#内置组件), các năng lực cơ sở có thể tái sử dụng thì ưu tiên tái sử dụng hoặc mở rộng.
- Chạy lệnh để tạo khung thư mục, tên component dùng PascalCase:

```sh
bun new Alert
```

- Quy ước cấu trúc thư mục:
  - `ui/<Comp>/_.js`: entry chính của component
  - `ui/<Comp>/_.styl`: style component
  - `ui/<Comp>/demo/`: entry preview độc lập và mục từ demo `demo/i18n/zh/_.nt` (`dl`/`pub` và `add` tự động bỏ qua)
  - `ui/<Comp>/i18n/zh/_.nt`: mục từ tiếng Trung của component (chỉ đặt các đoạn văn mà chính component sử dụng)
  - `ui/<Comp>/i18n/zh/README.md`: tài liệu mô tả tiếng Trung của component
  - `ui/<Comp>/svg/`: icon SVG dùng riêng cho component (tạo theo nhu cầu)

## 3. Viết logic component (`ui/<Comp>/_.js`)

- Trước khi phát triển, đọc [Quy ước mã JS](../../skill/js.md) (hàm thuần không dùng `class`, arrow function, gộp khai báo `const`, biến danh sách kết thúc bằng `_li`, chú thích bằng tiếng Anh).
- Node, truy vấn và dọn dẹp đều import nguyên ngữ thống nhất từ [dom](../../ui/dom/) (`../dom/_.js`):
  - Container và tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Thao tác và truy vấn: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Sự kiện và unmount: `$on`, `$esc`, `$root`, `$un` (gộp nhiều hàm unmount và đảm bảo dọn dẹp idempotent)
- Cấm gọi trực tiếp `document.createElement`; khi dọn dẹp hoặc thay thế node con của danh sách động thì dùng `$rm` hoặc `$clear`, không dựa vào `.textContent = ''`, đảm bảo hành vi nhất quán giữa trình duyệt và môi trường test headless.
- Giao diện dữ liệu tách rời khỏi backend, việc lấy dữ liệu và callback trạng thái truyền qua tham số; component nhận danh sách hoặc nhãn từ bên ngoài phải hỗ trợ loader `(lang) => ...` hoặc cung cấp các handle cập nhật tại chỗ như `setList`/`setLabels`/`setTitle`, đảm bảo khi chuyển ngôn ngữ thì đồng bộ thay đổi không cần tải lại và giữ nguyên trạng thái tương tác của người dùng (xem chi tiết trong [Quy ước đa ngôn ngữ và tài liệu](./i18n.md)).
- Phụ thuộc giữa các component import trực tiếp bằng đường dẫn tương đối (ví dụ `import '../Btn/_.js'` hoặc `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) và `webc add` sẽ tự động phân tích phụ thuộc chuyển tiếp.

## 4. Viết style và icon (`ui/<Comp>/_.styl`)

- Tuân theo [Quy ước style và thiết kế liền mạch](./styl.md), ưu tiên tái sử dụng token biến `Lg` và class `Btn`/`Badge`, cấm `@import` giữa các component.

## 5. Viết demo độc lập và tài liệu

- Quy ước demo xem [Hướng dẫn demo và debug](./demo.md), quy ước mục từ và README xem [Quy ước đa ngôn ngữ và tài liệu](./i18n.md).

## 6. Kiểm thử và nghiệm thu thị giác

1. Bổ sung unit test cho component mới vào [ui.components.test.js](../../test/ui.components.test.js); khi thêm/xóa trong thư mục `ui/` hoặc thay đổi phụ thuộc giữa các component thì đồng thời cập nhật [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) và [cli.test.js](../../test/cli.test.js).
2. Chạy `bun test` để xác minh hành vi của component, quy trình build hai bước (`dl` -> `pub`), cài đặt phụ thuộc `add` và build trang trình diễn.
3. Thực thi `bun dev <Comp>` và `bun dev`, mở `http://127.0.0.1:3000` trong trình duyệt để kiểm tra phiên bản máy tính để bàn (`1280x800`) và di động (`390x844`).

## 7. Rà soát lại và dịch đa ngôn ngữ

- Đối chiếu [Quy ước mã JS](../../skill/js.md) và [Quy chuẩn thiết kế kiểu dáng liền mạch](./styl.md) để rà soát mã trùng lặp và xung đột tên class.
- Sau khi xác nhận tài liệu và mục từ tiếng Trung đã được chốt, chạy `bun run tran` để đồng bộ sinh các phiên bản ngôn ngữ còn lại.
