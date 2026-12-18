# Theo dõi và làm nổi bật neo cuộn

Một trình lắng nghe cuộn JS thuần túy, nhẹ nhàng, tính toán theo thời gian thực chỉ mục của tiêu đề đang được đọc trong viewport hoặc container cuộn, từ đó kích hoạt làm nổi bật tự động mục lục bên cạnh; đồng thời cung cấp công cụ quét tiêu đề tự động `spyScan`.

## Ví dụ sử dụng

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Tham số và xuất ra

- Mặc định xuất khẩu `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`:`target_li` cố định là một mảng phần tử, lắng nghe sự kiện cuộn của `scroll_view`, khi chỉ mục của phần tử khớp thay đổi thì gọi lại `onActive(idx, el)`, trả về hàm dọn dẹp `unmount()`
- Xuất ra theo tên `spyScan(container, sel = 'h2[id], h3[id]')`: quét các phần tử tiêu đề có `id` trong container, trả về `[[id, text, level, el], ...]`
