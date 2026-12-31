# Quy trình phát triển component

Kiến trúc component tái sử dụng bốn lớp và vòng lặp phát triển khép kín.

## 1. Phân lớp và tái sử dụng mã chung

- Lớp nguyên ngữ nền tảng [pkg/](../../../pkg/): lưu trữ trình biên dịch, nguyên ngữ runtime và công cụ build, không viết chủ đề giao diện hay logic nghiệp vụ
- Lớp công cụ JS thuần (`ui/<name>/`, đặt tên camelCase, ví dụ [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): lưu trữ các hành vi và logic công cụ JS thuần có thể tái sử dụng giữa các component; không chứa `_.styl` và `demo/`, có thể tham gia `webc add` với tư cách module hạng nhất, hoặc nhập tệp đơn qua CDN, trên trang demo được phân loại vào mục «Script thuần» hoặc «Yêu cầu và định tuyến» tùy công dụng
- Lớp component kiểu dáng cơ bản (lớp `style`, đặt tên PascalCase): ví dụ [Lg](../../../ui/Lg/) (token thiết kế và hiệu ứng kính), [Bg](../../../ui/Bg/) (nền canvas liền mạch), [Btn](../../../ui/Btn/) (hệ thống nút thống nhất), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); tệp `_.js` không xuất bất kỳ JS nào, chỉ thực hiện import tác dụng phụ của `_.styl` và các component kiểu dáng cơ bản của chính nó
- Lớp component tương tác và nội dung (lớp `ui`, đặt tên PascalCase): tái sử dụng các component kiểu dáng cơ bản và module công cụ JS thuần, xuất giao diện gắn hàm thuần và trả về handle hủy hoặc tập hợp điều khiển (khi có nhiều handle, `unmount` đặt ở cuối; từ 4 mục trở lên trả về đối tượng có tên)
- Lớp lắp ráp trang demo [site/](../../../site/): giữ cấu hình trang [site.nt](../../../site/site.nt), khung Pug và script vào cổng; toàn bộ tương tác, nguyên ngữ và bố cục chung đều được đẩy xuống `ui/` hoặc `pkg/`
- Bố cục demo chia sẻ [ui/_demo/](../../../ui/_demo/): thư mục tiền tố `_` dùng để tái sử dụng hàm tạo dữ liệu ví dụ và kiểu dáng bố cục chung cho `demo/` của component (như `.DemoRow`, `.DemoCol`, `.DemoMsg`); quy trình biên dịch và phân phối tự động bỏ qua các thư mục tiền tố gạch dưới

## 2. Scaffolding và quy hoạch thư mục

- Trước khi tạo mới, hãy xem các component hiện có trong [ui/](../../../ui/) và [Bảng tra cứu nhanh component](../../../skill/ls.md), ưu tiên tái sử dụng hoặc mở rộng các khả năng cơ bản đã có.
- Scaffolding tự động cập nhật [Nhóm component](../../../site/compGroup.js). Công cụ camelCase xếp vào `cat_js`, component PascalCase xếp vào `cat_ui`, cũng có thể dùng `--cat` để chỉ định nhóm đã có. Chạy `bun new motionCurve` ở thư mục gốc của kho để tạo component script thuần camelCase. Scaffolding chỉ tạo tệp `_.js` và `i18n/zh/README.md`. Thay hàm ví dụ, kiểm tra riêng việc nhập độc lập và việc gọi từ phía thực. Tham khảo [ease](../../../ui/ease/) và [textSegment](../../../ui/textSegment/).
- Component có kiểu dáng và demo đặt tên PascalCase, chạy lệnh sau để tạo thư mục đầy đủ.

```sh
bun new Alert
```

- Quy ước cấu trúc thư mục:
  - `ui/<Comp>/_.js`: vào cổng chính của component
  - `ui/<Comp>/_.styl`: kiểu dáng của component
  - `ui/<Comp>/demo/`: vào cổng xem trước độc lập và mục demo `demo/i18n/zh/_.nt` (`dl`/`pub` và `add` tự động bị bỏ qua)
  - `ui/<Comp>/i18n/zh/_.nt`: mục tiếng Trung của component (chỉ chứa văn bản mà chính component sử dụng)
  - `ui/<Comp>/i18n/zh/README.md`: tài liệu hướng dẫn tiếng Trung của component
  - `ui/<Comp>/svg/`: biểu tượng SVG riêng của component (tạo khi cần)

## 3. Viết logic component (`ui/<Comp>/_.js`)

- Trước khi phát triển, đọc [Quy ước mã JS](../../../skill/js.md) (hàm thuần không dùng `class`, hàm arrow, gộp khai báo `const`, biến danh sách kết thúc bằng `_li`, chú thích tiếng Anh).
- Node, truy vấn và dọn dẹp đều import nguyên ngữ từ [dom](../../../ui/dom/) (`../dom/_.js`):
  - Vùng chứa và thẻ: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Thao tác và truy vấn: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Sự kiện và hủy: `$on`, `$esc`, `$root`, `$un` (gộp nhiều hàm hủy và đảm bảo dọn dẹp lũy đẳng), `$unPush` (chỉ thu thập handle hủy tùy chọn dạng hàm)
- Cấm gọi trực tiếp `document.createElement`; khi dọn dẹp hoặc thay thế node con trong danh sách động, dùng `$rm` hoặc `$clear`, không dựa vào `.textContent = ''`, đảm bảo hành vi nhất quán giữa trình duyệt và môi trường kiểm tra headless.
- Component không được phép gửi yêu cầu nghiệp vụ trực tiếp. Giao diện bắt buộc được truyền theo vị trí vào `init(load, submit)`; callback của cùng một tính năng tùy chọn được truyền một lần theo vị trí vào `setXxx(a, b, c)` để đăng ký và hủy đăng ký toàn bộ. Demo cung cấp dữ liệu cục bộ, trang chính thức tự tiêm callback yêu cầu. Xem ví dụ đầy đủ trong [Hướng dẫn phát triển component](../../../skill/webc.md).
- Component nhận danh sách hoặc label từ bên ngoài cần hỗ trợ loader `(lang) => ...` hoặc cung cấp handle cập nhật tại chỗ như `init(title, item_li)`. Trạng thái độc lập được cập nhật qua `setActive`, đảm bảo khi chuyển đổi ngôn ngữ đồng bộ thay đổi mà không cần tải lại và giữ nguyên trạng thái tương tác của người dùng (xem chi tiết trong [Quy phạm đa ngôn ngữ và tài liệu](./i18n.md)).
- Phụ thuộc liên component được import trực tiếp bằng đường dẫn tương đối (ví dụ `import '../Btn/_.js'` hoặc `import scrollHide from '../scrollHide/_.js'`). [dl.js](../../../pkg/cli/src/cmd/dl.js) và `webc add` sẽ tự động phân giải các phụ thuộc truyền qua.

## 4. Viết kiểu dáng và biểu tượng (`ui/<Comp>/_.styl`)

- Tuân theo [Quy phạm kiểu dáng và thiết kế liền mạch](./styl.md), ưu tiên tái sử dụng token biến `Lg` và class `Btn`/`Badge`, cấm `@import` xuyên component.

## 5. Viết demo và tài liệu độc lập

- Quy phạm demo xem [Hướng dẫn demo và gỡ lỗi](./demo.md), quy phạm mục từ và README xem [Quy phạm đa ngôn ngữ và tài liệu](./i18n.md).

## 6. Kiểm thử và nghiệm thu trực quan

1. Bổ sung unit test cho component mới trong [ui.component.test.js](../../../test/ui.component.test.js); khi thêm/xóa trong thư mục `ui/` hoặc có thay đổi phụ thuộc liên component, đồng thời cập nhật [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) và [cli.test.js](../../../test/cli.test.js).
2. Chạy `bun test` để xác minh hành vi component, quy trình build hai bước (`dl` -> `pub`), cài đặt phụ thuộc bằng `add` và build trang demo.
3. Thực thi `bun dev <Comp>` và `bun dev`, mở trình duyệt tại `http://127.0.0.1:3000` để kiểm tra chế độ desktop (`1280x800`) và mobile (`390x844`).

## 7. Rà soát lại và dịch đa ngôn ngữ

- Đối chiếu [Quy phạm mã JS](../../../skill/js.md) và [Quy phạm kiểu dáng và thiết kế liền mạch](./styl.md) để rà soát code trùng lặp và xung đột class name.
- Sau khi xác nhận tài liệu và mục từ tiếng Trung đã hoàn tất, chạy `bun run tran` để đồng bộ tạo các phiên bản ngôn ngữ còn lại.
