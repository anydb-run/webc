# Hộp thoại modal bật lên (hỗ trợ lớp phủ, nút đóng và đóng bằng phím Esc)

Lớp phủ modal dạng kính mờ dùng để căn giữa, hỗ trợ tùy chỉnh nội dung thẻ và hàm gọi lại khi đóng.

## Ví dụ sử dụng

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Nội dung thông báo')
  $add(card, title)
  return () => {}
})
```

## Giải thích tham số

- `render(card, boxClose)`：Gắn nội dung hộp thoại và có thể trả về closure để dọn dẹp
- `dom`：Container mục tiêu để gắn, mặc định sử dụng `$root()`
- `cls`：Lớp bổ sung được thêm vào nút gốc `.Box` (ví dụ: `Wide` để tạo hộp thoại rộng)
- `onClose`：Hàm gọi lại thông báo sau khi hộp thoại đóng
- `closable`：Có cho phép đóng bằng lớp phủ, nút góc trên bên phải và phím `Esc` hay không, mặc định là `true`
