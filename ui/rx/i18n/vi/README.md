# Hộp chứa giá trị phản ứng tối giản và đăng ký phái sinh

Hộp chứa tín hiệu phản ứng dạng hàm thuần túy, không phụ thuộc, cung cấp hộp chứa trạng thái, tính toán phái sinh và liên kết tác dụng phụ.

## Ví dụ sử dụng

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## Giao diện xuất

- `hook(replay = false)` trả về `[on, emit]`. Khi cùng một callback được đăng ký lặp lại, nó chỉ được đăng ký một lần. Sau khi bật `replay`, người đăng ký mới sẽ ngay lập tức nhận được các tham số của lần kích hoạt gần nhất
- `val(init)`: Tạo giá trị phản ứng và trả về `[get, set, sub]`, khi giá trị không thay đổi sẽ tự động bỏ qua thông báo thông qua `Object.is`
- `calc(dep_li, fn)`: Tính toán giá trị phái sinh dựa trên danh sách tín hiệu phụ thuộc, trả về `[get, unmount, sub]`
- `bind(src, fn)`: Thực thi callback ngay lập tức một lần và đăng ký theo dõi thay đổi, trả về hàm hủy đăng ký

## Đăng ký và hủy đăng ký callback tùy chọn

`setter(apply)` tạo hàm đăng ký cho một tùy chọn hoặc một nhóm callback được thay thế đồng thời, ví dụ `let onError` và `const setOnError = setter((fn) => (onError = fn))`. Gọi `setOnError(fn)` trả về hàm hủy đăng ký cho lần đăng ký hiện tại. Khi đặt lại cùng một hàm, hàm hủy đăng ký cũ cũng không loại bỏ đăng ký mới. `setOnError(null)` xóa sạch callback. Khi đăng ký nhiều tham số, `apply` nhận tất cả tham số theo thứ tự gốc, và khi hủy đăng ký, toàn bộ nhóm sẽ bị xóa.

## Tùy chọn cho một lần gọi duy nhất

`optionsNew(define, defaults)` tạo các tùy chọn độc lập cho mỗi lần gọi. `define(update)` trả về một nhóm các phương thức đặt có tên, `update` cập nhật thực thể hiện tại và trả về nó. Xem cách sử dụng tại [Hiển thị Markdown](https://webc.site/zh/ui/markdown).

## Phát sóng giữa các tab

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` sử dụng `BroadcastChannel` gốc của trình duyệt. `post(data)` gửi tin nhắn đến các thực thể khác trên kênh cùng nguồn cùng tên. Thực thể hiện tại không nhận tin nhắn do chính nó gửi. `on(fn)` trả về hàm hủy liên kết, `close()` đóng kênh.
