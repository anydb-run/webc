# WebC · Khung thành phần web

Hệ thống thành phần web hướng hàm tối giản, không framework, cùng bộ công cụ xây dựng trang tĩnh đa ngôn ngữ.

Mỗi module nằm trong thư mục độc lập chứa mã nguồn, style, mục từ đa ngôn ngữ và điểm vào xem trước; có thể build thành sản phẩm ESM thuần với 0 phụ thuộc npm, tải về sửa trực tiếp hoặc nhập qua URL trực tuyến.

Dựa trên [oxc-parser](https://www.npmjs.com/package/oxc-parser) để viết lại lời gọi `$i18n` tại giai đoạn biên dịch: khi phát triển lấy từ theo tên khóa, khi phát hành lấy từ theo chỉ mục, đổi ngôn ngữ thì cập nhật nội dung giao diện tại chỗ.

## Bắt đầu nhanh

Cài đặt công cụ dòng lệnh toàn cục (cần cài [Bun](https://bun.sh/) trước):

```sh
bun i -g @webc.site/cli
```

Khởi tạo trang, tạo component, xem trước cục bộ, nhập component dùng chung theo nhu cầu và build trang tĩnh:

```sh
# Khởi tạo site mới trong thư mục workspace (clone/update webc và skill song song, tự động tạo symlink)
webc init my-site

# Tạo khung sườn thành phần mới
webc new Alert

# Chạy trang demo hoặc xem trước component đơn (truy cập http://127.0.0.1:3000)
webc dev
webc dev Copy

# Tải component dùng chung và phụ thuộc xuống ext/webc (không sửa package.json)
webc add Copy Toast

# Build hai bước gói component độc lập (dist/dl tải mã nguồn, dist/pub nhập trực tuyến và gói npm)
webc dl
webc pub

# Build và xem trước trang tĩnh
webc site --preview
```

Cũng có thể nhập trực tiếp sản phẩm build bước 2 trong trình duyệt hoặc mã front-end (component thuần style chỉ nhập như tác dụng phụ):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Khi phát triển trong kho mã nguồn WebC:

```sh
bun i
bun dev
bun test
```

## Điều hướng tài liệu

Bắt đầu nhanh:

- [Tạo và phát triển trang](./start/init.md): cài công cụ, khởi tạo trang, trách nhiệm thư mục và lệnh phát triển cục bộ
- [Cấu hình trang và tổ chức tài liệu](./start/site.md): định tuyến `site.nt`, nhóm `index.nt` và `name.md` cùng ghi đè template
- [Tái sử dụng component và quản lý liên kết mềm](./start/add.md): tái sử dụng component dùng chung và phụ thuộc truyền qua liên kết mềm bằng `webc add`

Phát triển component:

- [Quy trình phát triển component](./guide/dev.md): kiến trúc tái sử dụng bốn tầng, tạo scaffold, viết logic và quy trình nghiệm thu
- [Thiết kế style và quy phạm liền mạch](./guide/styl.md): hệ nền `Lg`/`Bg`/`Btn`, chống xung đột tên class và quy phạm Liquid Glass
- [Hướng dẫn viết và gỡ lỗi demo](./guide/demo.md): xem trước không backend, đa ngôn ngữ theo nhu cầu, cập nhật nóng và danh sách nghiệm thu trình duyệt
- [Quy phạm đa ngôn ngữ giai đoạn biên dịch và tài liệu](./guide/i18n.md): định dạng mục từ, macro `$i18n`, cập nhật nguồn dữ liệu động và dịch tự động `webc tran`
- [Trang component](../../ui/): xem toàn bộ module đã phát hành và demo tương tác trực tiếp

Build và hợp tác:

- [Phân phối component hai bước và nhập trực tuyến](./ship/pack.md): `webc dl`, `webc pub`, nhập URL trực tuyến và biên dịch mục từ độc lập
- [Build và triển khai trang tĩnh](./ship/deploy.md): ba chế độ `page`, `s3`, `app`, tạo index và cổng kiểm tra trước commit
- [Hợp tác với AI và quy phạm Skill](./ship/skill.md): tích hợp tự động `webc.skill`, danh sách quy phạm và vòng lặp hợp tác

## Cấu trúc gói và thư mục

- [@webc.site/3d](../../pkg/3d/): bộ nén shader WGSL, loader Rspack và công cụ kiểm tra WebGPU, xem chi tiết tại [Tài liệu công cụ 3D](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): scaffold, gỡ lỗi, dịch, phân phối hai bước, tải component và lệnh dòng tạo trang, xem chi tiết tại [Tài liệu dòng lệnh](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): bộ biên dịch cây cú pháp `$i18n`, máy quét phụ thuộc và bộ kiểm tra gói ngôn ngữ `.nt`
- [@webc.site/pugc](../../pkg/pugc/): bộ biên dịch template đẳng cấu Pug, tạo HTML phía máy chủ và module DOM tăng phía trình duyệt
- [@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) tích hợp kiểm tra Stylus, trình tạo bootstrap và chuyển đổi biên dịch `$i18n`
- [@webc.site/site](../../pkg/site/): engine trang tĩnh và chia gói đa ngôn ngữ dựa trên Pug và Markdown, xem chi tiết tại [Giao diện build trang](../../pkg/site/i18n/zh/README.md)

Trách nhiệm thư mục:

- `ui/<tên module>/`: mọi module cấp một có thể trích dẫn và tải riêng, chia thành công cụ JS thuần (đặt tên camelCase), style nền (PascalCase, điểm vào thuần style tác dụng phụ) và component tương tác/bố cục/3D (PascalCase, chứa `demo/` và `i18n/<ngôn ngữ>/`). Danh sách đầy đủ xem [Trang component](../../ui/).
- `site/`: lớp lắp ráp trang demo, dựa trên [site.nt](../../site/site.nt) và template Pug để dựng khung toàn trang và các đảo tương tác.

## Quy phạm Skill cho AI

Kho quy tắc dùng chung `webc.skill` tập hợp các quy tắc tinh gọn dành cho agent lập trình; việc chạy `webc init my-site` hoặc chạy `bun i` trong site con (kích hoạt `webc hook install`) đều sẽ clone/update song song thư mục cha `../webc` và `../skill`, đồng thời tự động tạo symlink tương đối. Danh sách quy tắc đầy đủ và quy trình hợp tác xem [Quy tắc hợp tác AI và Skill](./ship/skill.md); trước khi phát triển, bạn có thể tham khảo ngay [Bảng tra nhanh thành phần tích hợp](../../skill/ls.md).

## Kiểm thử và xác minh

Chạy `bun test` và `bun run check` ở thư mục gốc kho, bao phủ viết lại `$i18n` giai đoạn biên dịch, cô lập ranh giới phụ thuộc, runtime component headless, bộ phân tích Markdown/MathML, build phân phối hai bước và build trang tĩnh. Cách dùng dịch và triển khai xem chi tiết tại [Quy phạm đa ngôn ngữ giai đoạn biên dịch và tài liệu](./guide/i18n.md), [Build và triển khai trang tĩnh](./ship/deploy.md) và [Tài liệu dòng lệnh](../../pkg/cli/i18n/zh/README.md).
