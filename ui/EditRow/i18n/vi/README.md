# Chỉnh sửa và lưu tại dòng gốc

Bên trái hiển thị tên trường và giá trị hiện tại, giá trị trống chỉ hiển thị tên trường. Nhấp vào bút chì để mở biểu mẫu, nhấn Enter để lưu hoặc nhấn Esc để hủy. Việc xác thực trường được xử lý bởi [Input](https://webc.site/zh/ui/Input). Khi yêu cầu bị từ chối hoặc xảy ra ngoại lệ, thông báo sẽ hiển thị phía trên nút thao tác, bản nháp được giữ lại để thử lại.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Thành phố')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Thành phố hiện tại', 'Vui lòng nhập tên thành phố')
```

- `EditRow(dom, value, editor, onSaved?, render?)` nhận chuỗi hiện tại và trình soạn thảo. Mặc định hiển thị dưới dạng văn bản, cũng có thể hiển thị ảnh đại diện hoặc nội dung khác thông qua `render(dom, value)`, trả về hàm dọn dẹp tùy chọn.
- `editor(form, value)` trả về `[ô nhập liệu đầu tiên, submit, unmount]`. Khi gửi, gọi `submit()`, nếu thành công trả về chuỗi hiển thị mới, nếu bị từ chối trả về `null`, nếu xảy ra ngoại lệ sẽ ném trực tiếp. Hỗ trợ gửi bất đồng bộ, sau khi thất bại vẫn giữ lại nội dung đã nhập.
- `init(title, invalid?, action?)` cập nhật tên trường, thông báo từ chối và biểu tượng gợi ý, đồng thời giữ lại nội dung đang chỉnh sửa. Nút bên ngoài cũng có thể gọi `start(button)` để bắt đầu chỉnh sửa.
- Sau khi thành công, gọi `onSaved(value)`. Gọi `unmount()` để dọn dẹp biểu mẫu và nội dung hiển thị, các bản đã gửi vẫn sẽ thông báo cho bên gọi.

## Sử dụng riêng dòng hiển thị và biểu mẫu

- `editLine(dom, onEdit, pos?)` trả về dòng hiển thị. Gọi `init(title, value, action)` để cập nhật nội dung. Phần `leading` bên trái có thể gắn ảnh đại diện, `current` hiển thị giá trị hiện tại. Bút chì sử dụng [Pop](https://webc.site/zh/ui/Pop) để hiển thị gợi ý thao tác, vị trí mặc định là bên trái. Nhấp vào bút chì sẽ gọi `onEdit`, khi rời khỏi trang sẽ gọi `unmount()`.
- `editForm(dom, editor, value, onSaved, onCancel)` gắn biểu mẫu vào container được chỉ định, trả về `[init, unmount]`. Gọi `init(invalid)` để đặt thông báo từ chối. Trình soạn thảo có thể nhận tham số thứ ba là nút lưu, đặt `disabled` trước khi nội dung sẵn sàng.
- Khi chỉ cần sửa đổi một dòng văn bản ngắn, có thể sử dụng trực tiếp [InlineEdit](https://webc.site/zh/ui/InlineEdit).
