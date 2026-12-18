# Hộp thoại modal bật lên (hỗ trợ lớp phủ, nút đóng và đóng bằng phím Esc)

Lớp phủ modal dạng kính mờ căn giữa, hỗ trợ tùy chỉnh nội dung thẻ, nhấp vào lớp phủ che và phím tắt `Esc` để đóng。

## Ví dụ sử dụng

```js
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
- `closable`：Có cho phép đóng bằng lớp phủ che, nút đóng và phím `Esc` hay không, mặc định là `true`
