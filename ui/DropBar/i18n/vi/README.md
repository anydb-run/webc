# Thanh nút biểu tượng thích ứng

Chạy `webc add DropBar`. Thanh nút hiển thị một hàng biểu tượng tròn theo thứ tự. Khi không đủ không gian, vị trí cuối cùng sẽ hiển thị nút hình tam giác, nhấp vào để mở rộng [DropGrid](https://webc.site/zh/ui/DropGrid). Khi container rộng hơn, các nút bổ sung sẽ trở lại hàng.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Thêm phương thức đăng nhập', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` nhận vào container, danh sách `[callback, tên lớp biểu tượng]` và lớp kiểu dáng tùy chọn cho thanh nút. Kiểu biểu tượng như `.Google > .Ico` được áp dụng cho cả hàng nút và bảng điều khiển.
- `init(title, label_li, aria_li?)` thiết lập tên đọc màn hình cho nút mở rộng, nội dung văn bản của bảng điều khiển và văn bản đọc màn hình tùy chọn cho các nút trong hàng. Nếu bỏ qua tham số thứ ba, nội dung văn bản của bảng điều khiển sẽ được tái sử dụng.
- `unmount()` ngắt kết nối theo dõi kích thước, đóng lớp bật lên và xóa nút.
