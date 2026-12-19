# Thanh điều hướng gắn trần nổi trong suốt

Thanh điều hướng hai bên dạng slot trong suốt, không viền, dùng chung các token bố cục `Lg` là `--w-max` và `--pad-x` để căn trái/phải với nội dung bên dưới; hỗ trợ tự động thu gọn khi cuộn xuống và nổi lên khi cuộn lên theo container cuộn, đồng thời xuất `[onNav, navEmit]` dựa trên `rx.hook(true)` để toàn trang liên kết với các trạng thái bên ngoài như `--nav-top`.

## Các điểm chính khi tích hợp

`dom` dùng để đặt thanh điều hướng, `scroll_view` là container thực hiện cuộn. Gán nội dung bên trái và bên phải lần lượt vào hai node được trả về. Hàm tùy chọn `onState(hidden, floated)` nhận trạng thái hiện/ẩn và trạng thái nổi. Khi unmount trang, lần lượt dọn dẹp các thành phần con, các subscription bên ngoài và thanh điều hướng.

## Ví dụ sử dụng

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Tham số và xuất

- Xuất mặc định `Nav(dom, scroll_view, onState)`: gắn các slot trái/phải và lắng nghe hiển thị/ẩn khi cuộn, trả về `[left, right, unmount]`
- Xuất có tên `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: liên kết các node điều hướng có sẵn và chia sẻ thông báo trạng thái hiển thị/ẩn
