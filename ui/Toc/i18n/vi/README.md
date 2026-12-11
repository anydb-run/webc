# Điều hướng sơ đồ mục lục bài viết

Thành phần sơ đồ mục lục nổi bên phải kết hợp giữa `Menu` và `scrollSpy`, hỗ trợ tự động quét các tiêu đề có `id` từ vùng chứa bài viết, đồng bộ hóa khi cuộn để làm nổi bật, cũng như thủy hợp trực tiếp mục lục tĩnh SSG.

## Ví dụ sử dụng

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// Tự động quét và render CSR
const [setSource, setTitle, unmount] = Toc(aside, 'Mục lục', article_el)

// Thủy hợp tĩnh SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Tham số và giá trị xuất ra

- Hàm mặc định xuất ra `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` hỗ trợ phần tử vùng chứa hoặc `[[label, id, level], ...]`, trả về `[setSource, setTitle, unmount]`
- Hàm được đặt tên xuất ra `tocHydrate(root, scroll_view = window, offset = 110)`: tiếp quản các nút `.Menu.Toc` đã render tĩnh và liên kết hiệu ứng làm nổi bật khi cuộn, trả về hàm hủy kết nối
