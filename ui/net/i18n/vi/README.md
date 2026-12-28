# Cấu hình yêu cầu trang web

Chạy `webc add net` để cài đặt component, dùng `init(url)` để cấu hình địa chỉ yêu cầu của site.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` nhận chuỗi URL HTTP hoặc HTTPS đầy đủ. Đường dẫn yêu cầu bắt đầu bằng `/` đơn, ví dụ `apiUrl('/user')`. Gọi khi chưa cấu hình URL sẽ báo lỗi.
- `setFetch(fn)` tiêm hàm truyền `(url, init) => Promise<Response>`. `langFetch` bổ sung header ngôn ngữ trước khi gửi.
- Callback của `setOnError(fn)` nhận địa chỉ yêu cầu cùng mã trạng thái hoặc đối tượng lỗi. Chủ động hủy sẽ không kích hoạt callback lỗi.
- Khi rời khỏi site, gọi `offError()` để gỡ đăng ký callback, gọi `unset()` để gỡ liên kết URL.

## Giá trị trả về của giao diện HTTP

`apiUrl(path)` trả về chuỗi địa chỉ URL đầy đủ sau khi ghép nối. Các hàm yêu cầu dưới đây đều nhận `(path, init?)`, mặc định mang theo thông tin xác thực và tiêu đề ngôn ngữ hiện tại. Dùng `await` để đọc kết quả.

- `fReq` trả về `Response` gốc, có thể đọc tiêu đề phản hồi hoặc luồng dữ liệu.
- `fTxt` trả về chuỗi nội dung chính; nội dung trống trả về chuỗi rỗng.
- `fJson` trả về giá trị JSON đã phân tích; nội dung trống trả về `undefined`, định dạng sai sẽ ném ra ngoại lệ phân tích.
- `fBin` trả về `Uint8Array`, phù hợp để đọc dữ liệu nhị phân như mã xác minh.
- `fRaw` trả về `[status, bytes]`, tương ứng là mã trạng thái dạng số và `Uint8Array`. Nó bỏ qua kiểm tra trạng thái HTTP thống nhất và hàm callback lỗi; ngoại lệ mạng sẽ được ném ra trực tiếp.

Bốn hàm đầu dùng chung cơ chế xử lý lỗi của `fReq`. Khi yêu cầu mạng thất bại, lỗi gốc sẽ được ném ra. Nếu trạng thái HTTP là 2xx, 0, 301 hoặc 304, phản hồi được trả về; các trạng thái khác kích hoạt hàm callback lỗi và ném ra `Response` gốc.
