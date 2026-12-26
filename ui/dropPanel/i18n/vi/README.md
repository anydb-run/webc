# Mở lớp phủ gần nút kích hoạt và quản lý thời điểm đóng

Dành cho Select, SelectSearch, DropMenu và InputDate tái sử dụng. Kết hợp với kiểu LgPanel của Lg để thống nhất viền, góc bo tròn, nền và đổ bóng. Lớp phủ sử dụng lớp trên cùng của trình duyệt để tránh bị container cuộn cắt bớt. Bên gọi chịu trách nhiệm về nội dung, vai trò, sự kiện kích hoạt và tiêu điểm sau khi mở.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` chứa nút kích hoạt `trigger` và lớp phủ `menu`. Tham số thứ tư có thể chỉ định phần tử định vị, mặc định dùng nút.
- Tham số thứ năm `fit(menu, width, height)` có thể điều chỉnh kích thước lưới theo chiều rộng của hàng bên ngoài và chiều cao khả dụng, ưu tiên hiển thị ở phía trên.
- `isOpen()` kiểm tra trạng thái. `aria-expanded` của phần tử kích hoạt biểu thị trạng thái mở rộng, lớp phủ có thể dùng `:popover-open` để chọn kiểu. `position()` định vị lại sau khi nội dung thay đổi.
- `close()` thu gọn, `dismiss()` đồng thời trả lại tiêu điểm cho nút. Phím Esc tương đương với `dismiss()`. Thu gọn khi nhấp bên ngoài, tiêu điểm rời đi, cuộn lớp bên ngoài hoặc thay đổi kích thước cửa sổ.
- `unmount()` thu gọn và dọn dẹp các trình lắng nghe, nút do bên gọi xóa bỏ.
