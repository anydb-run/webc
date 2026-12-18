# Thanh menu điều hướng thanh bên mờ gắn trần

Bảng điều hướng gắn trần và cạnh bên bằng kính lỏng liền mạch (không có bóng đổ bên ngoài), thông qua `var(--nav-top, 68px)` để thu gọn/hiện ra cùng thanh điều hướng phía trên một cách mượt mà, đồng thời định vị và giới hạn chiều cao vùng hiển thị. Tích hợp sẵn đường phân cách tiêu đề, thụt lề nhiều cấp (`.L3`) và thanh chỉ báo màu xanh lam ở bên trái cho trạng thái hiện tại, hỗ trợ CSR (Dynamic Rendering) và SSG (Progressive Hydration).

## Ví dụ sử dụng

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Tài liệu',
  [
    ['Bắt đầu nhanh', '#start', true],
    ['Cấu trúc thư mục', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Kết xuất DOM tĩnh bằng thủy hợp dần
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Tham số và xuất

- Xuất mặc định `Menu(dom, title, item_li, onPick)`: mục nhập là `[label, href, active, level]`, trả về `{ setItems, setActive, setTitle, unmount }`
- Xuất có tên `menuHydrate(root, onPick)`: trực tiếp tiếp quản nút `.Menu` đã được kết xuất trước, trả về `[setActive, unmount]`
