# Trong cùng một container, tiến tới và quay lại

Mỗi lần mở trang tiếp theo, trước tiên hãy dọn dẹp các node và listener của trang trước. Khi quay lại, gọi hàm được chỉ định để dựng lại trang, không lưu bộ nhớ đệm các nội dung biểu mẫu như mật khẩu, mã xác minh.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Chi tiết' : 'Danh sách', 'Quay lại danh sách')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Xem chi tiết')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` gắn trang mới, trả về `[header, un_li]`. Thêm hàm dọn dẹp của trang này vào `un_li`.
- Khi cần tiêu đề, gọi `header()` một lần. Dùng `init(title, backLabel)` để cập nhật văn bản, hoặc đặt thanh tab vào `head`. Gọi `setBack(fn)` để thay đổi thao tác quay lại, truyền `undefined` để ẩn nút quay lại.
- `nav.back()` có tác dụng giống như nhấp vào nút quay lại. Khi rời khỏi container, gọi `nav.unmount()`.
