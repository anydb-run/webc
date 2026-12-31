# Hộp thoại modal bật lên (hỗ trợ lớp phủ, nút đóng và đóng bằng phím Esc)

Cửa sổ bật lên được hiển thị ở giữa, nội dung thẻ có thể tùy chỉnh. Nhấp vào nút đóng hình tròn bên dưới thẻ hoặc vùng phủ để đóng. Khi chồng nhiều cửa sổ bật lên, nhấn `Esc` chỉ đóng cửa sổ ở trên cùng.

## Thẻ nhúng

Gọi `boxCard(cls?)` để tạo thẻ có giao diện chung với cửa sổ bật lên. Dùng `$add(dom, card)` để chèn vào trang, nội dung do bên gọi gắn vào. Thẻ nhúng không có vùng phủ, nút đóng và lắng nghe bàn phím, phù hợp để xem trước biểu mẫu.

## Cửa sổ bật lên đã liên kết

- [Confirm](https://webc.site/zh/ui/Confirm) chờ người dùng xác nhận thông qua `await Confirm(tiêu đề, mô tả)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) hiển thị tài liệu Markdown thông qua `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) khởi tạo quản lý tài khoản và đăng ký phương thức đăng nhập theo yêu cầu, sau đó gọi trực tiếp `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) sử dụng `const [, open] = init(load, submit)`, sau đó gọi `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) và [Search](https://webc.site/zh/ui/Search) lần lượt cung cấp `i18nOpen` và `searchOpen`, sau khi gọi sẽ trả về hàm đóng thủ công.

## Chờ thao tác của người dùng

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Xác nhận'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` gọi `done()` để biểu thị đã chấp nhận, trả về `true`. Vùng phủ, nút đóng, phím Esc hoặc tín hiệu hủy đều trả về `false`. Khi đóng, trước tiên gỡ bỏ nội dung, khôi phục tiêu điểm ban đầu, sau đó kết thúc việc chờ.

## Quản lý cửa sổ bật lên và kết quả

- `boxDialog(render, cls, dom?)` trả về `[result, close]`. Gọi `done(value)` để hoàn tất và trả về kết quả nghiệp vụ; khi gọi `close()` để đóng, `await result` sẽ nhận được `false`.
- `boxScope(dialog)` trả về `[open, dismiss]`. `await open(...args)` chờ kết quả. Khi trang chứa bị gỡ bỏ, gọi `dismiss()` chỉ đóng các cửa sổ bật lên được mở từ trang này; các thao tác nghiệp vụ đã gửi vẫn tiếp tục thực hiện.

## Tự kiểm soát việc đóng

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Nội dung thông báo')
  $add(card, title)
  return () => {}
})
```

## Giải thích tham số

- Mặc định xuất `Box(render, dom?, cls?, onClose?, closable?)` trả về hàm đóng thủ công `close()`.
- `render(card, boxClose)`：Gắn nội dung hộp thoại và có thể trả về closure để dọn dẹp
- `dom`：Container mục tiêu để gắn, mặc định sử dụng `$root()`
- `cls`：Lớp bổ sung được thêm vào nút gốc `.Box` (ví dụ: `Wide` để tạo hộp thoại rộng)
- `onClose`：Hàm gọi lại thông báo sau khi hộp thoại đóng
- `closable`：Có cho phép đóng bằng lớp phủ che, nút đóng và phím `Esc` hay không, mặc định là `true`
