# Điều hướng sơ đồ mục lục bài viết

Thành phần sơ đồ mục lục nổi bên phải kết hợp giữa `Menu` và `scrollSpy`, hỗ trợ tự động quét các tiêu đề có `id` từ vùng chứa bài viết, đồng bộ hóa khi cuộn để làm nổi bật, cũng như thủy hợp trực tiếp mục lục tĩnh SSG.

## Các điểm chính khi tích hợp

Trước tiên hãy gắn nội dung chính, sau đó truyền kết quả của `spyScan(article)` vào mục lục. Khi chuyển bài viết, hãy gọi `init(title, src)` để component thay thế trình lắng nghe cuộn cũ. Khi sử dụng container cuộn tùy chỉnh, hãy truyền cùng một container đó vào mục lục. Khi gỡ bỏ, hãy gọi `unmount()`.

## Ví dụ sử dụng

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// Tự động quét và render CSR
const [init, unmount] = Toc(aside)
init('Mục lục', spyScan(article_el))

// Thủy hợp tĩnh SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Tham số và giá trị xuất ra

- `Toc(dom, scroll_view = window, offset = 110)` trả về `[init, unmount]`.
- `init(title, src)` cập nhật đồng bộ tiêu đề và mục lục. `src` là mảng `[[id, label, level, el?], ...]`, khớp với đầu ra của `spyScan`.
- Hàm được đặt tên xuất ra `tocHydrate(root, scroll_view = window, offset = 110)`: tiếp quản các nút `.Menu.Toc` đã render tĩnh và liên kết hiệu ứng làm nổi bật khi cuộn, trả về hàm hủy kết nối
