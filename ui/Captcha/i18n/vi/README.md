# Mã xác minh chọn điểm bằng ánh sáng

Theo thứ tự gợi ý ở trên, lần lượt nhấp vào ba hình dạng trong đám tinh vân đang chuyển động. Nhấp vào số đã đánh dấu để hủy lần nhấp đó và các lần nhấp sau; nhấp vào nút làm mới để đổi câu hỏi.

Chạy `webc add Captcha` để cài đặt thành phần, cung cấp câu hỏi và kết quả xác minh thông qua callback. Khi sử dụng backend [hix](https://crates.io/crates/hix), chỉ cần chạy `webc add Captcha.hix`, xem phần [Kết nối mã xác minh](https://webc.site/zh/ui/Captcha.hix).

## Kết nối mặc định

Sau khi khởi tạo yêu cầu toàn trang bằng [api](https://webc.site/zh/ui/api), `Captcha.hix/default.js` sẽ tự động lấy câu hỏi, mở [Box](https://webc.site/zh/ui/Box) và thử lại yêu cầu ban đầu bằng câu trả lời. Trang không cần tạo cửa sổ bật lên hay đăng ký hàm gửi nữa.

## Kết nối độc lập

Cả việc lấy câu hỏi và gửi câu trả lời đều bắt buộc; mỗi lần xác minh được khởi tạo độc lập.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Giá trị trả về của việc lấy câu hỏi và xác minh

Cả hai callback đều có thể trả về trực tiếp một mảng hoặc trả về bất đồng bộ cùng một mảng. Các hằng số được nhập từ `./ui/Captcha/_.js`.

- `load(signal)` trả về một câu hỏi `[seed, round_li, width, height]`. `seed` là định danh câu hỏi được truyền lại nguyên vẹn khi gửi; chiều rộng và chiều cao sử dụng pixel gốc của hình ảnh.
- Mỗi vòng trong `round_li` có dạng `[kind, hint_li, image]`. `kind` của câu chọn điểm là `KIND_ICON` (mã 1). `hint_li` sắp xếp các SVG Blob theo thứ tự nhấp, số lần nhấp bằng `hint_li.length`. `image` là WebP Blob dạng hoạt ảnh.
- `submit(seed, click_li, signal)` nhận tọa độ gốc của hình ảnh đã gộp theo vòng `[[x, y], ...]`. Trả về `[PASS]` khi đúng. Khi trả về `[RETRY]` do sai, thành phần sẽ gọi lại `load`; khi trả về `[RETRY, next]` sẽ hiển thị ngay câu hỏi tiếp theo. `next` có định dạng trả về giống `load`.
- Nếu yêu cầu gặp lỗi, thành phần vẫn còn gắn sẽ đếm ngược 3 giây rồi lấy câu hỏi mới. Cả hai callback đều nhận `AbortSignal` để hủy yêu cầu hiện tại khi gỡ bỏ.

## Gắn và cửa sổ bật lên

- `mount(dom, onDone?, challenge?)` trả về hàm gỡ bỏ. Sau khi hoàn tất, gọi `onDone()`.
- `open(signal?, challenge?, dom?)` mở cửa sổ bật lên đã liên kết; trả về `true` nếu thành công, `false` nếu đóng hoặc bị hủy. Có thể truyền vào câu hỏi có sẵn và vùng chứa cửa sổ bật lên tùy định.
- Khi nhúng, dùng `const unmount = mount(dom, onDone)`; khi rời khỏi trang, gọi `unmount()`.
- Nếu chỉ cần nhúng, cũng có thể dùng hàm xuất mặc định `Captcha(dom, load, submit, onDone?, challenge?)`, truyền hàm lấy câu hỏi và hàm gửi theo thứ tự tương ứng.
- Truyền `challenge` đã giải mã để bỏ qua lần lấy câu hỏi đầu tiên.

## Bản trình diễn cục bộ

Bản trình diễn tải các tệp tĩnh từ thư mục `/captcha/` của trang, chạy mã Rust dùng chung với máy chủ bên trong Web Worker. Bố cục, vẽ hạt, mã hóa WebP hoạt ảnh và xác minh chọn điểm đều được thực hiện trong trình duyệt, không cần kết nối với giao diện nghiệp vụ.

Mỗi chế độ nhúng và cửa sổ bật lên đều giữ câu hỏi hiện tại. Làm mới sẽ thay thế câu hỏi cũ; sai hoặc hết hạn sẽ tạo câu hỏi mới. Đóng cửa sổ bật lên hoặc gỡ bỏ thành phần sẽ chấm dứt Worker tương ứng.

Khi cập nhật bản trình diễn, chạy `./wasm.sh` và `bun tests/wasm.js` trong thư mục `captcha_verify`, sau đó sao chép `captcha_verify.js` và `captcha_verify_bg.wasm` từ `npm/` vào `public/captcha/` của trang.

Khi kết nối chính thức, máy chủ sẽ tạo câu hỏi và đáp án xác minh; trình duyệt chỉ cần phát hoạt ảnh đã nhận. Thành phần chỉ quy đổi tọa độ gốc của hình ảnh dựa trên vùng câu hỏi; việc thay đổi tỷ lệ hoặc xuống dòng sẽ không tính thanh gợi ý vào vị trí nhấp.
