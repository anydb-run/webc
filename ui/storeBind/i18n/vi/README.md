# Đồng bộ hai chiều giữa bộ nhớ cục bộ và trạng thái trang

Trong trình duyệt, liên kết chuỗi theo tên phím. Tái sử dụng [store](https://webc.site/zh/ui/store) để đọc/ghi localStorage, [rx](https://webc.site/zh/ui/rx) để đồng bộ các thực thể trong cùng trang, và [dom](https://webc.site/zh/ui/dom) để chia sẻ việc lắng nghe storage giữa các tab.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` nhận một tên phím khác rỗng và một hàm cập nhật. Khi liên kết lần đầu, hàm `apply(value)` sẽ được gọi ngay lập tức. Nếu không có bản ghi hoặc bộ nhớ không khả dụng, chuỗi rỗng sẽ được truyền vào.
- `save(value)` ghi chuỗi và thông báo cho các liên kết cùng tên khác, không ghi ngược lại cho bên khởi tạo. Giá trị trùng lặp không phát thông báo. Khi một tab khác sửa hoặc xóa bản ghi, phím này sẽ được đọc lại.
- Các trường khác nhau sử dụng tên phím khác nhau. Khi bộ nhớ không khả dụng, các thực thể đã gắn trên trang hiện tại vẫn có thể được đồng bộ.
- `unbind()` hủy liên kết và vô hiệu hóa hàm ghi được trả về ở lần gọi này. Có thể gọi lặp lại nhiều lần.
