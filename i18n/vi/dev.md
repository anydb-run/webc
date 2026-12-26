# Quy trình phát triển component

Kiến trúc component tái sử dụng bốn lớp và vòng lặp phát triển khép kín.

## 1. Phân tầng và tái sử dụng mã công

- Lớp nguyên ngữ nền tảng [pkg/](../../pkg/): lưu trữ trình biên dịch, nguyên ngữ thời gian chạy và công cụ xây dựng, không viết chủ đề trực quan hay logic nghiệp vụ
- Lớp công cụ JS thuần túy (`ui/<name>/`, đặt tên theo camelCase nhỏ, ví dụ [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): lưu trữ các hành vi và logic công cụ JS thuần túy dùng chung giữa các thành phần; không chứa `_.styl` và `demo/`, có thể tham gia `webc add` và nhập tệp đơn qua CDN với tư cách mô-đun hạng nhất, trên trang trình diễn được phân loại vào mục "Script thuần túy" hoặc "Yêu cầu và định tuyến" theo công dụng
- Lớp thành phần kiểu dáng cơ bản (lớp `style`, đặt tên theo PascalCase): ví dụ [Lg](../../ui/Lg/) (token thiết kế và chất liệu kính), [Bg](../../ui/Bg/) (nền canvas liền mạch), [Btn](../../ui/Btn/) (hệ thống nút thống nhất), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); `_.js` không có export JS nào, chỉ import tác dụng phụ của chính `_.styl` và các thành phần kiểu dáng cơ bản
- Tầng component tương tác và nội dung (loại `ui`, đặt tên PascalCase): tái sử dụng component style cơ sở và module công cụ thuần JS, xuất interface gắn node dạng hàm thuần và trả về handle unmount hoặc bộ điều khiển (tuple đa handle thì `unmount` đặt cuối, từ 4 phần tử trở lên trả về đối tượng đặt tên)
- Tầng lắp ráp trang triển lãm [site/](../../site/): giữ nguyên cấu hình trang [site.nt](../../site/site.nt), khung Pug và script entry, toàn bộ tương tác chung, nguyên thủy và bố cục đều hạ xuống `ui/` hoặc `pkg/`
- Bố cục trình diễn dùng chung [ui/_demo/](../../ui/_demo/): thư mục có tiền tố `_` dùng cho `demo/` của thành phần để tái sử dụng các hàm tạo dữ liệu ví dụ và kiểu bố cục chung (như `.DemoRow`, `.DemoCol`, `.DemoMsg`), quy trình biên dịch và phân phối tự động bỏ qua các thư mục có tiền tố dấu gạch dưới

## 2. Scaffolding và quy hoạch thư mục

- Trước khi tạo mới, hãy xem các component có sẵn trong [ui/](../../ui/) và [Chỉ mục component](./README.md#内置组件), các năng lực cơ sở có thể tái sử dụng thì ưu tiên tái sử dụng hoặc mở rộng.
- Trước tiên, đăng ký tên trong [phân nhóm thành phần](../../site/compGroup.js). Chạy `bun new motionCurve` ở thư mục gốc của kho để tạo thành phần script thuần dạng camelCase. Khung scaffold chỉ sinh ra `_.js` và `i18n/zh/README.md`. Thay hàm mẫu, lần lượt kiểm tra import độc lập và phía gọi thực tế. Có thể tham khảo [ease](../../ui/ease/) và [textSegment](../../ui/textSegment/).
- Thành phần kèm style và demo dùng đặt tên PascalCase, chạy lệnh dưới đây để sinh thư mục hoàn chỉnh.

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
  - Thao tác và truy vấn: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Sự kiện và gỡ bỏ: `$on`, `$esc`, `$root`, `$un` (tập hợp nhiều hàm gỡ bỏ và đảm bảo dọn dẹp lũy đẳng), `$unPush` (chỉ thu thập các trình xử lý gỡ bỏ tùy chọn thuộc kiểu hàm)
- Cấm gọi trực tiếp `document.createElement`; khi dọn dẹp hoặc thay thế node con của danh sách động thì dùng `$rm` hoặc `$clear`, không dựa vào `.textContent = ''`, đảm bảo hành vi nhất quán giữa trình duyệt và môi trường test headless.
- Thành phần không được phép gửi yêu cầu nghiệp vụ một cách trực tiếp. Các giao diện bắt buộc phải được truyền theo vị trí vào `init(load, submit)`, các hàm callback của cùng một chức năng tùy chọn được truyền một lần theo vị trí vào `setXxx(a, b, c)` để đăng ký và hủy đăng ký toàn bộ nhóm. Bản demo cung cấp dữ liệu cục bộ, trang web chính thức cần tự mình tiêm callback yêu cầu. Xem ví dụ đầy đủ trong [Hướng dẫn phát triển thành phần](../../skill/webc.md).
- Thành phần nhận danh sách hoặc thẻ từ bên ngoài cần hỗ trợ bộ tải `(lang) => ...` hoặc cung cấp trình xử lý cập nhật tại chỗ như `init(title, item_li)`, trạng thái độc lập được cập nhật qua `setActive`, đảm bảo khi chuyển ngôn ngữ thay đổi đồng bộ mà không cần tải lại trang và vẫn giữ nguyên trạng thái tương tác của người dùng (xem chi tiết trong [Quy chuẩn đa ngôn ngữ và tài liệu](./i18n.md)).
- Phụ thuộc giữa các component import trực tiếp bằng đường dẫn tương đối (ví dụ `import '../Btn/_.js'` hoặc `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) và `webc add` sẽ tự động phân tích phụ thuộc chuyển tiếp.

## 4. Viết style và icon (`ui/<Comp>/_.styl`)

- Tuân theo [Quy ước style và thiết kế liền mạch](./styl.md), ưu tiên tái sử dụng token biến `Lg` và class `Btn`/`Badge`, cấm `@import` giữa các component.

## 5. Viết demo độc lập và tài liệu

- Quy ước demo xem [Hướng dẫn demo và debug](./demo.md), quy ước mục từ và README xem [Quy ước đa ngôn ngữ và tài liệu](./i18n.md).

## 6. Kiểm thử và nghiệm thu thị giác

1. Bổ sung kiểm thử đơn vị cho thành phần mới trong [ui.component.test.js](../../test/ui.component.test.js); khi có thêm/bớt trong thư mục `ui/` hoặc thay đổi phụ thuộc giữa các thành phần, đồng thời cập nhật [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) và [cli.test.js](../../test/cli.test.js).
2. Chạy `bun test` để xác minh hành vi của component, quy trình build hai bước (`dl` -> `pub`), cài đặt phụ thuộc `add` và build trang trình diễn.
3. Thực thi `bun dev <Comp>` và `bun dev`, mở `http://127.0.0.1:3000` trong trình duyệt để kiểm tra phiên bản máy tính để bàn (`1280x800`) và di động (`390x844`).

## 7. Rà soát lại và dịch đa ngôn ngữ

- Đối chiếu [Quy ước mã JS](../../skill/js.md) và [Quy chuẩn thiết kế kiểu dáng liền mạch](./styl.md) để rà soát mã trùng lặp và xung đột tên class.
- Sau khi xác nhận tài liệu và mục từ tiếng Trung đã được chốt, chạy `bun run tran` để đồng bộ sinh các phiên bản ngôn ngữ còn lại.
