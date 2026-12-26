# Chỉnh sửa trực tiếp một dòng văn bản

Phù hợp với văn bản ngắn như tên người dùng, biệt danh. Nhấp vào biểu tượng bút chì hoặc nhấp đúp vào giá trị hiện tại, ô nhập liệu sẽ thay thế dòng hiển thị và chọn sẵn văn bản gốc. Nhấn Enter hoặc nhấp vào dấu tích để lưu, nhấn Esc hoặc nhấp vào dấu X để hủy. Khi rời khỏi ô, bản nháp sẽ được giữ lại.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Tên người dùng', 'Tên người dùng này đã được sử dụng')
```

- `rename(value)` nhận văn bản đã được loại bỏ khoảng trắng đầu và cuối. Lưu thành công trả về `1`, bị từ chối trả về `0`, lỗi mạng sẽ ném trực tiếp. Hỗ trợ giá trị trả về bất đồng bộ.
- Nội dung trống không thể gửi. Khi nội dung không thay đổi sẽ tự động thu gọn. Nếu lưu thất bại, nội dung nhập sẽ được giữ lại, có thể thử lại sau khi sửa. Chỉ khi thay đổi thực sự thành công thì hàm `onSaved(value)` tùy chọn mới được gọi.
- Tham số cuối cùng là `autocomplete` của ô nhập liệu gốc, mặc định là `off`.
- `init(title, invalid?)` cập nhật nhãn và thông báo từ chối. Khi chuyển đổi ngôn ngữ có thể gọi lại, nội dung nhập hiện tại không thay đổi.
- Nút bên ngoài có thể gọi `start()` để bắt đầu chỉnh sửa. Khi rời khỏi trang, gọi `unmount()`.

Khi gửi nhiều ô nhập liệu cùng lúc, có thể dùng `editForm` của [EditRow](https://webc.site/zh/ui/EditRow) để gắn biểu mẫu trên một trang riêng.
