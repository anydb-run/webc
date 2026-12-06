# webc

Hệ thống component hàm không framework và chuỗi công cụ xây dựng xuyên Web và Lynx.

Mỗi component được lưu trong thư mục độc lập chứa mã nguồn, style, mục từ đa ngôn ngữ và điểm nhập xem trước; giai đoạn xây dựng hỗ trợ xuất artifact ESM native không phụ thuộc npm, có thể tải xuống chỉnh sửa trực tiếp hoặc `import` qua URL trực tuyến.

Dựa trên [oxc-parser](https://www.npmjs.com/package/oxc-parser), các gọi `$i18n` được viết lại ở giai đoạn biên dịch thành truy cập gói ngôn ngữ theo chỉ số vị trí; khi chuyển ngôn ngữ, văn bản giao diện được làm mới tại chỗ mà không cần tải lại trang.

Giai đoạn phát triển tải mục từ theo nhu cầu từng component và hỗ trợ cập nhật nóng; gói phát hành độc lập tải ngôn ngữ tương ứng theo nhu cầu từng component; xây dựng toàn bộ trang web gộp theo ngôn ngữ thành tệp hash nội dung, tuỳ chọn tải lên object storage hoặc ghi vào thư mục cục bộ.

## Hướng dẫn phát triển

- [Quy trình phát triển component](./dev.md): kiến trúc tái sử dụng bốn lớp, tạo scaffold, viết logic và quy trình nghiệm thu
- [Quy chuẩn thiết kế seamless](./styl.md): hệ thống cơ bản `Lg`/`Bg`/`Btn`, chống xung đột tên class và quy chuẩn thủy tinh lỏng
- [Hướng dẫn viết demo và gỡ lỗi](./demo.md): xem trước không backend, cập nhật nóng và danh mục nghiệm thu trình duyệt
- [Quy chuẩn đa ngôn ngữ thời gian biên dịch và tài liệu](./i18n.md): định dạng entry, macro `$i18n`, làm mới phản ứng từ nguồn dữ liệu động và dịch thuật
- [Hướng dẫn gỡ lỗi đa nền tảng Lynx](./lynx.md): ánh xạ primitive hai đầu, xử lý tương thích CSS tự động, hot reload SSE và xem trước desktop/thực tế

## Cài đặt

Cài đặt công cụ dòng lệnh toàn cục (cần cài [Bun](https://bun.sh/) trước):

```sh
bun i -g @webc.site/cli
```

Khi phát triển từ mã nguồn trong repo này, sau khi cài đặt phụ thuộc, có thể chạy nhanh bằng script:

```sh
bun i
bun dev
bun test
```

## Sử dụng

Tạo component, khởi động xem trước trang demo, xây dựng hai bước gói component độc lập và tải xuống dự án tiêu dùng:

```sh
# Tạo scaffold component mới
webc new Alert

# Khởi động xem trước trang trình bày toàn bộ component (truy cập bằng trình duyệt http://127.0.0.1:3000)
webc dev

# Khởi động gỡ lỗi cách ly component đơn (truy cập bằng trình duyệt http://127.0.0.1:3000)
webc dev Copy

# Khởi động luồng build và gỡ lỗi thời gian thực Web + Lynx hai đầu
webc dev Copy --lynx

# Đồng thời mở cửa sổ Lynxtron desktop và bật hot reload
webc dev Copy --desktop

# Build và xem trước cục bộ trang trình bày tĩnh độc lập
webc site --preview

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

## Xem trước và gỡ lỗi Lynx

Sau khi chạy `webc dev <tên_component> --lynx`, terminal sẽ đồng thời khởi động dịch vụ dev Web và dịch vụ bundle Lynx:

- `http://127.0.0.1:3000` là trang xem trước Web của component này, có thể mở trực tiếp trong trình duyệt để đối chiếu style và tương tác.
- `http://127.0.0.1:3001/main.lynx.bundle` là sản phẩm binary dành riêng cho engine render native của Lynx, trình duyệt thường truy cập sẽ tải file trực tiếp, cần Lynx container tải và xem trước:
  - Lynxtron desktop (hỗ trợ kênh SSE `/_webc_reload` làm mới tự động, xem entry host tại [main.js](../../desktop/lynxtron/main.js)):
    - Lần sử dụng đầu tiên, cài đặt phụ thuộc desktop host: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Sau đó chạy trực tiếp `webc dev Copy --desktop` (hoặc thực thi trong repo `bun dev Copy --desktop`) để tự động mở cửa sổ desktop
    - Nếu dịch vụ `--lynx` đã chạy, cũng có thể khởi động và kết nối thủ công: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer trên điện thoại hoặc emulator: mở địa chỉ LAN được in cùng trong terminal `http://<IP_LAN>:3001/main.lynx.bundle` (thực tế không dùng được `127.0.0.1`), hoặc sinh mã QR từ địa chỉ LAN để quét xem trước.
- Khi build sang target `lynx`, toolchain sẽ động tải adapter theo target, tự động triển khai shorthand `inset` thành định vị bốn cạnh và loại bỏ các thuộc tính `-webkit-*`, Web progressive enhancement mà Lynx không hỗ trợ cùng selector `:focus-within` / `::-webkit-*`, đạt gói zero warning, chi tiết xem [Hướng dẫn gỡ lỗi đa nền tảng Lynx](./lynx.md).

## Cấu trúc gói

- [@webc.site/cli](../../pkg/cli/)：Công cụ dòng lệnh, tích hợp scaffolding, gỡ lỗi, dịch thuật, quy trình build hai bước, không cần tải npm và đóng gói toàn bộ trang web
- [@webc.site/compile](../../pkg/compile/): bộ dịch AST của `$i18n`, bộ quét phụ thuộc import và bộ xác thực biên dịch gói ngôn ngữ `.nt`
- [@webc.site/i18n](../../pkg/i18n/): quản lý trạng thái đa ngôn ngữ, bus cross-instance toàn cục, broadcast cross-tab và runtime loader hai đầu
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) thống nhất cấu hình build Web và [Lynx](https://lynxjs.org/), tải adapter động theo target, bộ xử lý tương thích CSS Lynx và middleware trang trình bày
- [@webc.site/web](../../pkg/web/): primitive node trình duyệt dựa trên `classList`, `<button>` native, `AbortController` và passive listener, clipboard và thanh cuộn ảo
- [@webc.site/lynx](../../pkg/lynx/): primitive node đồng bộ hai đầu dựa trên Lynx Element PAPI (bao gồm ánh xạ class trạng thái hai đầu) và cầu nối thread kép main/background

## Thư mục component

- `ui/<tên_module>/`: tất cả các module first-class có thể tham chiếu và tải xuống độc lập được xếp phẳng trong [ui/](../../ui/):
  - JS tool thuần (đặt tên camelCase, như [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): chỉ chứa `_.js` và `i18n/<ngôn_ngữ>/README.md`, không có `_.styl` và `demo/`, có thể xem trực tiếp cách cài đặt và tài liệu trên trang trình bày
  - Style cơ bản (`Lg`, `Bg`, `Btn`): `_.js` chỉ import `_.styl` của chính nó và các style cơ bản được phụ thuộc, không phụ thuộc `@webc.site/web`
  - Component tương tác và typography (đặt tên PascalCase): bao gồm `_.js`, `_.styl`, `i18n/<ngôn_ngữ>/README.md` và `demo/`, xuất interface mount hàm thuần `(dom, ...args) => unmount`
  - `i18n/<ngôn_ngữ>/_.nt`: mục từ key-value phẳng một lớp, hỗ trợ chèn mẫu [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: entry xem trước độc lập, tự động bỏ qua khi build gói tải xuống độc lập, module JS thuần không cung cấp demo
- `site/`: tầng lắp ráp trang trình bày component, xem [site/](../../site/), chỉ giữ router, kéo dữ liệu `/ls` và `/doc` cùng skeleton trang, tương tác và trạng thái chung đều tái sử dụng từ `ui/`

## Component tích hợp sẵn

### Style cơ bản

- [Bg](../../ui/Bg/): nền canvas lụa ánh sáng mềm seamless
- [Btn](../../ui/Btn/): hệ thống nút thống nhất thủy tinh lỏng
- [Lg](../../ui/Lg/): vật liệu thủy tinh lỏng cơ bản và design token

### Component tương tác

- [Back](../../ui/Back/): nút back kính mờ hình tròn
- [Box](../../ui/Box/): modal popup (hỗ trợ overlay, nút đóng và đóng bằng Esc)
- [Card](../../ui/Card/): thẻ và danh sách kính mờ seamless
- [Copy](../../ui/Copy/): component nút icon copy một chạm (có tooltip và tự động reset)
- [I18n](../../ui/I18n/): nút chuyển ngôn ngữ và modal chọn cuộn ảo
- [Nav](../../ui/Nav/): thanh điều hướng trong suốt nổi sticky
- [Pop](../../ui/Pop/): component tooltip bóng nổi nhẹ trạng thái thủy tinh
- [Scroll](../../ui/Scroll/): container thanh cuộn ảo overlay nhẹ hai đầu
- [Search](../../ui/Search/): component tìm kiếm command panel toàn cục (hỗ trợ cập nhật không refresh khi chuyển ngôn ngữ)
- [Select](../../ui/Select/): bộ chọn kéo thả thủy tinh lỏng (hỗ trợ làm mới tùy chọn động)
- [Tab](../../ui/Tab/): component chuyển tab (hỗ trợ góc lõm seamless và lưu persist)
- [Toast](../../ui/Toast/): thanh thông báo nhẹ xếp chồng (hỗ trợ trạng thái thường và lỗi)

### Nội dung & typography

- [Code](../../ui/Code/): container hiển thị code sáng và copy một chạm
- [H1](../../ui/H1/): tiêu đề gradient kim loại căn giữa
- [Md](../../ui/Md/): component render Markdown an toàn nhẹ
- [O](../../ui/O/): tiêu đề phụ vòng tròn xanh phân vùng

### JS tool thuần

- [key](../../ui/key/): xác định trạng thái nhập bàn phím và kích hoạt accessibility
- [outTap](../../ui/outTap/): theo dõi nhấp chuột ngoài phần tử
- [route](../../ui/route/): routing SPA nhẹ dựa trên History API
- [rx](../../ui/rx/): container giá trị reactive tối giản và đăng ký derivative
- [scrollHide](../../ui/scrollHide/): cuộn xuống ẩn, cuộn lên hiện
- [store](../../ui/store/): đọc/ghi key-value persist cục bộ

## Kiểm thử & xác nhận

Thực thi `bun test` tại thư mục gốc repo để chạy bộ test đầy đủ, bao phủ:

- Viết lại `$i18n` thời gian biên dịch, quét phụ thuộc và xác thực `.nt`
- Runtime component headless hai đầu Web & Lynx (bao gồm chuyển ngôn ngữ cross-thread và persist class trạng thái)
- Cửa gate đóng gói zero warning `main.lynx.bundle` Lynx cho toàn bộ component `ui/`
- Build phân phối hai bước (`dl` -> `pub` -> `add`), quy trình CLI và build trang trình bày tĩnh độc lập

## Cấu hình dịch thuật

Khi chạy `webc tran` hoặc truyền `--tran` trong lệnh xây dựng, dịch các mục từ `.nt` và tài liệu qua [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Ví dụ [i18n.nt](../../i18n.nt) tại thư mục gốc repo:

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

Mô tả interface và danh sách tham số đầy đủ của CLI cho từng subpackage, xem chi tiết tại [Tài liệu CLI](../../pkg/cli/i18n/zh/README.md).
