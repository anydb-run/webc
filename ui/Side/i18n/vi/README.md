# Side Bảng ngăn kéo bên

Thành phần ngăn kéo bên dạng trượt mô phỏng kính, tích hợp cuộn ảo `ui/Scroll`, đóng bằng lớp che mờ, phím tắt Esc và thao tác vuốt để đóng trên thiết bị di động.

## Điểm chính khi tích hợp

Truyền host và `render(body, close)` để tạo drawer, gọi `open()` để hiển thị. `close()` ẩn drawer và giữ lại nội dung, `onClose()` (tùy chọn) sẽ được thực thi theo. Khi muốn xóa vĩnh viễn, gọi `unmount()`, đồng thời thực thi logic dọn dẹp do hàm render nội dung trả về.

## Cách sử dụng

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'Nội dung ngăn kéo'
  item.onclick = close
  body.append(item)
})

side.open()
```

## Tham số

- `dom`：Vùng chứa cha để gắn nút ngăn kéo
- `render(body, close)`：Hàm gọi lại để render nội dung, có thể trả về hàm dọn dẹp
- `side`：Hướng trượt ra, có thể chọn `'left'` (mặc định), `'right'`, `'top'`, `'bottom'`
- `onClose`：Hàm gọi lại được kích hoạt khi đóng

Trả về `{ open, close, toggle, isOpen, body, sync, unmount }`.
