# Theo dõi sự kiện bên ngoài phần tử

Theo dõi sự kiện nhấp chuột trên trang, kích hoạt callback khi điểm nhấp không nằm bên trong nút gốc được chỉ định, phù hợp để đóng lớp nổi, menu thả xuống.

## Các điểm chính khi tích hợp

Truyền vào nút gốc cần bảo vệ và `fn(event)`. Các cú nhấp chuột trong nút gốc và các nút con của nó sẽ bị bỏ qua. Khi lớp phủ đóng, gọi hàm giải liên kết được trả về; khi mở lại thì liên kết lại, tránh để lớp phủ đã ẩn vẫn tiếp tục phản hồi nhấp chuột.

## Ví dụ sử dụng

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## Tham số và giá trị trả về

- `root`: nút chứa biên, nhấp bên trong sẽ không kích hoạt callback
- `fn(event)`: hàm callback được kích hoạt khi nhấp vào vùng bên ngoài
- Trả về hàm dọn dẹp để gỡ bỏ theo dõi nhấp chuột toàn cục
