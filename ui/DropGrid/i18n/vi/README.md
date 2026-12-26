# Menu biểu tượng tự động sắp xếp

Chạy `webc add DropGrid`. Nút tam giác tròn mở bảng biểu tượng, phù hợp với thanh công cụ và hộp thoại đăng nhập. Bảng tự chọn số hàng và cột dựa trên chiều rộng container, không gian trống còn lại của viewport và nhãn dài nhất; hàng cuối được căn giữa. Khi chiều cao không đủ thì có thể cuộn.

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('Thêm thao tác', ['Sao chép', 'Chia sẻ'])
```

- `DropGrid(dom, item_li, cls?)` dùng chiều rộng của `dom` để sắp xếp biểu tượng. `cls` là kiểu của nút kích hoạt, mặc định là `BtnC`.
- Mỗi mục dạng `[hàm callback, tên lớp biểu tượng]`, biểu tượng được đặt qua `.CopyIcon > .Ico`. `init(title, label_li)` đồng bộ cập nhật tên đọc màn hình của nút và văn bản các tùy chọn; bảng đã mở sẽ được đo lại.
- Phím mũi tên di chuyển giữa các hàng hoặc sang trái/phải, Enter để thực thi, Esc để thu gọn và trả tiêu điểm cho nút. Thành phần tái sử dụng logic định vị và đóng của [DropMenu](https://webc.site/zh/ui/DropMenu). Gọi `unmount()` trước khi gỡ.
- Nếu cần hiển thị trực tiếp một số nút bên ngoài, hãy dùng [DropBar](https://webc.site/zh/ui/DropBar).
