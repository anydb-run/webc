# webc

Hệ thống thành phần Web hàm thuần túy, không khung sườn và chuỗi công cụ xây dựng tối giản.

Mỗi thành phần lưu trữ mã nguồn, kiểu dáng, mục từ đa ngôn ngữ và điểm vào xem trước trong một thư mục độc lập; giai đoạn xây dựng hỗ trợ xuất ra sản phẩm ESM gốc không phụ thuộc npm, có thể tải xuống và chỉnh sửa trực tiếp hoặc `import` qua URL trực tuyến.

Dựa trên [oxc-parser](https://www.npmjs.com/package/oxc-parser), hệ thống ghi đè các lệnh gọi `$i18n` thành truy cập gói ngôn ngữ theo chỉ số vị trí trong giai đoạn biên dịch; khi chuyển đổi ngôn ngữ, văn bản giao diện được làm mới ngay tại chỗ mà không cần tải lại trang.

Trong giai đoạn phát triển, các mục từ được tải theo yêu cầu của từng thành phần và hỗ trợ cập nhật nóng; gói phát hành độc lập và bản demo thành phần đều tải chậm gói ngôn ngữ tương ứng theo yêu cầu; văn bản chính của toàn trang được hợp nhất theo ngôn ngữ thành tệp băm nội dung, có thể tùy chọn tải lên kho lưu trữ đối tượng hoặc ghi vào thư mục cục bộ.

## Hướng dẫn phát triển

- [Quy trình phát triển thành phần](./dev.md): kiến trúc tái sử dụng bốn lớp, tạo khung sườn, viết logic và quy trình nghiệm thu
- [Quy chuẩn kiểu dáng và thiết kế liền mạch](./styl.md): hệ thống cơ bản `Lg`/`Bg`/`Btn`, phòng ngừa xung đột tên lớp và quy chuẩn kính lỏng
- [Hướng dẫn viết demo và gỡ lỗi](./demo.md): xem trước không cần backend, đa ngôn ngữ theo yêu cầu, cập nhật nóng và danh mục kiểm tra nghiệm thu trên trình duyệt
- [Quy chuẩn đa ngôn ngữ và tài liệu trong giai đoạn biên dịch](./i18n.md): định dạng mục từ, macro `$i18n`, làm mới phản hồi từ nguồn dữ liệu động và dịch thuật

## Cài đặt

Cài đặt công cụ dòng lệnh toàn cục (cần cài đặt [Bun](https://bun.sh/) trước):

```sh
bun i -g @webc.site/cli
```

Khi phát triển bằng mã nguồn của kho này, sau khi cài đặt phụ thuộc có thể chạy nhanh qua script:

```sh
bun i
bun dev
bun test
```

## Sử dụng

Tạo thành phần, khởi động xem trước trang trưng bày, xây dựng gói thành phần độc lập trong hai bước và tải xuống dự án sử dụng:

```sh
# Tạo khung sườn thành phần mới
webc new Alert

# Khởi động xem trước trang trưng bày toàn bộ thành phần (truy cập http://127.0.0.1:3000 trên trình duyệt)
webc dev

# Khởi động gỡ lỗi cô lập một thành phần (truy cập http://127.0.0.1:3000 trên trình duyệt)
webc dev Copy

# Xây dựng và xem trước cục bộ trang trưng bày tĩnh độc lập (HTML + Islands + gói ngôn ngữ tải chậm cho demo)
webc site --preview

# Bước một: Xây dựng thành phần có thể tải xuống, không phụ thuộc npm vào dist/dl
webc dl

# Bước hai: Từ dist/dl xây dựng gói hai lớp gồm tham chiếu URL trực tuyến và phát hành npm vào dist/pub
webc pub

# Tải xuống thành phần và các phụ thuộc của nó vào src/ui từ CDN hoặc thư mục cục bộ mà không cần npm (không thay đổi package.json)
webc add Copy Toast -o src/ui
```

Cũng có thể nhập trực tiếp sản phẩm build của bước 2 thông qua URL trực tuyến trong trình duyệt hoặc mã frontend (thành phần kiểu dáng thuần túy chỉ nhập như tác dụng phụ):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Cấu trúc gói

- [@webc.site/cli](../../pkg/cli/): công cụ dòng lệnh, tích hợp khung sườn, gỡ lỗi, dịch thuật, xây dựng hai bước, tải xuống không npm và quy trình đóng gói trang tĩnh
- [@webc.site/compile](../../pkg/compile/): trình biên dịch cây cú pháp trừu tượng `$i18n`, trình quét phụ thuộc import và trình kiểm tra biên dịch gói ngôn ngữ `.nt`
- [@webc.site/i18n](../../pkg/i18n/): quản lý trạng thái đa ngôn ngữ, bus toàn cục liên thực thể, phát sóng giữa các tab và trình tải theo yêu cầu tại thời điểm chạy
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) tích hợp kiểm tra Stylus, trình tạo hướng dẫn chung và chuyển đổi biên dịch `$i18n`
- [@webc.site/site](../../pkg/site/): engine trang tĩnh và phân gói demo dựa trên Pug và Markdown không chính quy (bao gồm sơ đồ trang, RSS, RealFavicon và dòng thời gian lịch sử)

## Thư mục thành phần

- `ui/<tên module>/`: tất cả các module bậc nhất có thể tham chiếu và tải xuống độc lập đều được đặt phẳng dưới [ui/](../../ui/):
  - Công cụ JS thuần (đặt tên camelCase nhỏ, ví dụ: [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) v.v.): mặc định chỉ chứa `_.js` và `i18n/<ngôn ngữ>/README.md` (các mô-đun cần thử tương tác như `dom` cũng có thể kèm `demo/`), không có `_.styl`
  - Thành phần kiểu dáng cơ bản (loại `style`, đặt tên PascalCase): chỉ chứa `_.styl` và tệp đầu vào tác dụng phụ `_.js` không xuất bất kỳ JS nào (nhập kiểu dáng của chính nó cùng kiểu dáng cơ bản phụ thuộc), tham chiếu trực tiếp qua `import 'https://.../Load.js'`
  - Thành phần tương tác và bố cục (loại `ui`, đặt tên PascalCase): bao gồm `_.js`, `_.styl`, `i18n/<ngôn ngữ>/README.md` và `demo/`, xuất giao diện mount hàm thuần
  - `i18n/<ngôn ngữ>/_.nt`: mục từ khóa-giá trị đặt phẳng một lớp, hỗ trợ nội suy mẫu [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: điểm vào xem trước độc lập và các mục từ `demo/i18n/<ngôn ngữ>/_.nt` dành riêng cho demo, tự động được cô lập khi xây dựng gói thành phần `dl`/`pub` và gói ngôn ngữ của trang chủ, không được đóng gói vào trang chủ
- `site/`: lớp lắp ráp trang trưng bày thành phần, xem [site/](../../site/), lắp ráp khung sườn và đảo tương tác của toàn trang dựa trên [site.nt](../../site/site.nt) và mẫu Pug

## Thành phần tích hợp sẵn

### Kiểu dáng cơ bản

- [Badge](../../ui/Badge/): nhãn huy hiệu kính lỏng
- [Bg](../../ui/Bg/): nền canvas lụa liền mạch ánh sáng dịu
- [Btn](../../ui/Btn/): hệ thống nút kính lỏng thống nhất
- [DocGrid](../../ui/DocGrid/)：Kiểu bố cục lưới tài liệu hai cột và ba cột
- [Lg](../../ui/Lg/): vật liệu cơ bản và token thiết kế kính lỏng
- [Load](../../ui/Load/): hiệu ứng tải vòng tròn CSS thuần và vùng chứa giữ chỗ

### Thành phần tương tác

- [Back](../../ui/Back/): nút quay lại dạng tròn kính mờ
- [Box](../../ui/Box/): hộp bật lên dạng modal (hỗ trợ lớp phủ, nút đóng và đóng bằng phím Esc)
- [Captcha](../../ui/Captcha/): captcha tương tác trực quan nhị phân không phụ thuộc và quy trình popup
- [Card](../../ui/Card/): thẻ và danh sách kính mờ liền mạch
- [CmdTab](../../ui/CmdTab/)：Vỏ chứa chuyển đổi tab dòng lệnh và nguồn cài đặt
- [Copy](../../ui/Copy/)：Thành phần nút sao chép một cú chạm (kèm bong bóng gợi ý và tự đặt lại)
- [I18n](../../ui/I18n/)：Nút chuyển đổi đa ngôn ngữ và hộp thoại chọn cuộn ảo
- [Input](../../ui/Input/)：Ô nhập liệu kính lỏng có nhãn nổi (hỗ trợ RTL và trạng thái lỗi)
- [Menu](../../ui/Menu/)：Menu điều hướng thanh bên kiểu kính mờ
- [Nav](../../ui/Nav/)：Thanh điều hướng nổi trong suốt dính đầu trang
- [NavMenu](../../ui/NavMenu/)：Thanh điều hướng trên cùng có tính phản hồi và menu ngăn kéo di động
- [Pop](../../ui/Pop/)：Thành phần bong bóng gợi ý nổi nhẹ kiểu kính
- [Scroll](../../ui/Scroll/)：Vỏ chứa thanh cuộn chồng ảo nhẹ
- [Search](../../ui/Search/)：Thành phần tìm kiếm bảng lệnh toàn cục (hỗ trợ chuyển ngôn ngữ không làm mới)
- [Select](../../ui/Select/)：Bộ chọn thả xuống kính lỏng (hỗ trợ làm mới tùy chọn động)
- [Side](../../ui/Side/)：Bảng ngăn kéo kính mờ trượt ra từ hai bên
- [Tab](../../ui/Tab/)：Thành phần chuyển tab (hỗ trợ góc lõm liền mạch, cập nhật tab và lưu bền vững)
- [Timeline](../../ui/Timeline/)：Thanh bên dòng thời gian blog theo nhóm năm và ngăn kéo di động
- [Toast](../../ui/Toast/)：Thanh thông báo xếp chồng nhẹ (hỗ trợ trạng thái thường và lỗi)
- [Toc](../../ui/Toc/)：Bảng mục lục nổi cuộn theo nội dung và tô sáng

### Bố cục nội dung

- [Code](../../ui/Code/)：Vỏ chứa hiển thị mã nền sáng và sao chép một cú chạm
- [H1](../../ui/H1/)：Tiêu đề đầu trang chuyển màu kim loại căn giữa
- [Md](../../ui/Md/)：Thành phần kết xuất Markdown an toàn, nhẹ (kèm nút sao chép khối mã được hydrat)
- [O](../../ui/O/)：Tiêu đề phụ phân vùng vòng tròn xanh

### Công cụ JS thuần

- [key](../../ui/key/)：Xác định trạng thái phím và kích hoạt trợ năng
- [lazyMount](../../ui/lazyMount/)：Gắn lười demo hay mô-đun tốn kém qua giao điểm khung nhìn
- [link](../../ui/link/)：Chặn liên kết cùng nguồn và gắn `_blank` cho liên kết ngoài
- [markdown](../../ui/markdown/)：Bộ phân tích Markdown máy trạng thái không regex và bộ lọc bảo mật
- [math](../../ui/math/)：Bộ biên dịch TeX sang MathML không regex, tải theo yêu cầu
- [outTap](../../ui/outTap/)：Lắng nghe nhấp chuột bên ngoài phần tử
- [pjax](../../ui/pjax/)：Bộ chuyển vùng chính trang mượt không làm mới toàn trang
- [rx](../../ui/rx/)：Vỏ chứa giá trị phản ứng tối giản và đăng ký giá trị dẫn xuất
- [scrollHide](../../ui/scrollHide/)：Ẩn khi cuộn xuống, hiện khi cuộn lên
- [scrollSpy](../../ui/scrollSpy/)：Theo dõi vị trí tiêu đề tài liệu khi cuộn
- [store](../../ui/store/)：Đọc ghi khóa-giá trị lưu bền cục bộ

## Kiểm thử và xác minh

Chạy `bun test` tại thư mục gốc kho để thực thi trọn bộ kiểm thử, bao phủ:

- Ghi đè biên dịch `$i18n`, quét phụ thuộc, cô lập biên mục từ `demo/` và xác thực `.nt`
- Runtime thành phần không đầu, bộ phân tích Markdown/MathML không regex và chuyển đổi đa ngôn ngữ thời gian thực
- Xây dựng phân phối hai bước (`dl` -> `pub` -> `add`), quy trình CLI và trang tĩnh độc lập

## Cấu hình dịch

Chạy `webc tran` hoặc truyền `--tran` trong lệnh build, dịch mục từ `.nt` và tài liệu qua [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ví dụ [i18n.nt](../../i18n.nt) tại thư mục gốc kho:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：Dấu đại diện thư mục cần quét để dịch
- `from`：Mã ngôn ngữ nguồn
- `to`：Danh sách mã ngôn ngữ đích, bỏ trống sẽ dịch sang toàn bộ ngôn ngữ đích có sẵn

Chi tiết giao diện từng gói con và danh sách tham số CLI đầy đủ xem tại [Tài liệu CLI](../../pkg/cli/i18n/zh/README.md).
