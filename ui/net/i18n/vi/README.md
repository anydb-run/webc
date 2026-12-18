# Cấu hình mạng và giao diện API toàn cục

Mô-đun cấu hình toàn cục và công cụ yêu cầu nhẹ dựa trên `@i18n.site/icode/hix/net.js`, không sửa đổi `globalThis.fetch`.

- `netConf(opt_li)`: Cấu hình tiền tố API toàn cục, lớp truyền tải, bộ xử lý mã xác minh và hàm gọi lại lỗi theo danh sách bộ ba `[hằng số khóa, giá trị]`
- `apiUrl(path)`: Nối đường dẫn tương đối với tiền tố `NET_API` toàn cục (`CONF[NET_BASE]`), địa chỉ tuyệt đối trả về nguyên vẹn
- `fReq` / `fTxt` / `fJson` / `fBin`: Mặc định mang theo thông tin xác thực và tự động đính kèm tiêu đề ngôn ngữ `accept-language` hiện tại của `@webc.site/i18n`, tự động kích hoạt `NET_ON_ERR` khi lỗi mạng hoặc trạng thái không thành công
- `fRaw(url, init)`: Nối `apiUrl`, mang theo thông tin xác thực và `accept-language`, trả về `[status, Uint8Array]` cho các thành phần tương tác nhị phân cần tự phân biệt mã trạng thái
- `optPick(opt_li, key)`: Đọc mục cấu hình từ danh sách `[[khóa, giá trị], ...]` theo thứ tự ghi đè sau cùng

## Các hằng số mục cấu hình

- `NET_API`: Tiền tố API chính, ghi vào `set(NET_BASE, val)`
- `NET_FETCH`: Hàm truyền tải tùy chỉnh `(url, init) => Promise<Response>`, truyền `null` để khôi phục `fetch` gốc
- `NET_ON_CAPTCHA`: Hàm xử lý mã xác minh được đăng ký cho `set(ON_CAPTCHA, fn)`
- `NET_ON_ERR`: Hàm gọi lại lỗi toàn cục `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// Cấu hình tiền tố giao diện API toàn cục, cửa sổ bật lên mã xác minh và thông báo lỗi
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
