# Thêm mã xác minh cho yêu cầu hix

Hậu trường Rust của [hix](https://crates.io/crates/hix) sử dụng [hix_captcha](https://crates.io/crates/hix_captcha) để xử lý yêu cầu mã xác minh, đồng thời dùng [captcha_verify](https://crates.io/crates/captcha_verify) để ra câu hỏi và xác minh. Phía trước chạy `webc add Captcha.hix`, sẽ đồng thời cài đặt thành phần mã xác minh và các phụ thuộc mạng.

## Minh họa cục bộ

Trong thư mục `demo` của kho Hix, chạy `./build.sh`, sau đó chạy `PORT=18762 ./target/debug/hix_demo`. Phần minh họa tương tác trên trang này lấy câu hỏi thật qua `POST /captcha`, hiển thị kích thước hình câu hỏi và dung lượng WebP. Sau khi nhấp đủ, chương trình gọi `todo.verify` để Rust xác minh. Nếu trả lời sai, bạn sẽ nhận câu hỏi mới trong khi dữ liệu việc cần làm không đổi.

Nếu chỉ muốn trải nghiệm trong trình duyệt, hãy mở bản minh họa ngoại tuyến của [Captcha](https://webc.site/zh/ui/Captcha).

## Cấu hình mặc định toàn trang

Chạy `webc add api` rồi gọi [init(url)](https://webc.site/zh/ui/api). Tệp `ui/Captcha.hix/default.js` đã liên kết với hộp thoại mã xác minh. Nó chỉ chịu trách nhiệm cấu hình hàm lấy câu hỏi, câu trả lời do bộ điều hợp gửi về RPC gốc.

Các yêu cầu cần xác minh được xếp hàng lần lượt. Chỉ khi đến lượt yêu cầu hiện tại mới mở hộp thoại và tải thành phần mã xác minh, trong thời gian đó hiển thị `Load`. Sau khi hủy yêu cầu hoặc đăng ký thoát khỏi trang web, mã xác minh đã hết hạn sẽ không được gắn vào.

## Kích hoạt riêng mã xác minh

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Tùy chỉnh lấy câu hỏi

Chỉnh sửa `ui/Captcha.hix/default.js`. `init(fetchChallenge)` đăng ký hàm lấy câu hỏi, trả về hàm hủy đăng ký. Hàm `load(signal)` mặc định nhận `AbortSignal`, trả về `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Chọn điểm theo luồng sáng

Mặc định mỗi câu hỏi một vòng. Thành phần trực tiếp giao WebP hoạt hình do máy chủ trả về cho trình duyệt phát, lần lượt hiển thị ba biểu tượng gợi ý. Sau khi người dùng nhấp đủ, bộ điều hợp mã hóa định danh câu hỏi và tọa độ trên hình gốc thành câu trả lời, thử lại lệnh gọi hiện tại. Đổi câu hỏi sẽ giải phóng địa chỉ tạm thời của hoạt hình và hình gợi ý trước đó.

## Kết quả lấy và gửi câu hỏi

- Nội dung phản hồi của `POST /captcha` là dữ liệu câu hỏi nhị phân của hix. Bộ điều hợp giải mã dữ liệu này thành `[seed, round_li, width, height]` rồi giao cho [Captcha](https://webc.site/zh/ui/Captcha). Khi yêu cầu thất bại, sẽ ném lỗi.
- `send(answer)` dùng câu trả lời đã mã hóa để thử lại RPC gốc. Khi gặp lại mã xác minh, trả về byte câu hỏi; mảng byte rỗng cho biết cần lấy lại câu hỏi. Trả về `true` có nghĩa là quy trình mã xác minh đã kết thúc, kết quả nghiệp vụ hoặc lỗi của RPC gốc vẫn do bên gọi ban đầu nhận.
- Khi nhận được `STATE_CAPTCHA` ở khung đầu tiên của yêu cầu thông thường hoặc yêu cầu luồng, hộp thoại sẽ tự động mở. Nếu đã có câu hỏi thì hiển thị trực tiếp; chỉ khi thiếu câu hỏi hoặc nhấp làm mới mới yêu cầu `POST https://api.example.com/v1/captcha`.
- Phía máy khách tự thử lại lệnh gọi gốc, ghi câu trả lời vào `extra_li` trong thân yêu cầu, kiểu là `EXTRA_CAPTCHA_ANSWER`. Câu trả lời dùng trực tiếp dạng nhị phân, các phần mở rộng khác không đổi. Trả lời sai thì đổi câu hỏi trong cùng hộp thoại. Khi cần xác minh trước rồi mới gửi yêu cầu nghiệp vụ, gọi `reqCap` hoặc `streamCap`.
- Nhiều yêu cầu lần lượt mở hộp thoại, mỗi yêu cầu tự gửi câu trả lời. Khi đóng hộp thoại, yêu cầu tương ứng kết thúc bằng `AbortError`. Trước khi chuyển trang web, gọi `unset()` để đóng hộp thoại, hủy hàng đợi và hủy đăng ký cấu hình.
