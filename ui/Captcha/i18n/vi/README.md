# Xác minh điểm chọn nhị phân đa vòng

Thành phần captcha chọn điểm dựa trên giao thức mã hóa nhị phân `@i18n.site/icode`, tích hợp sẵn việc lấy thử thách qua `POST /captcha`, làm mới tại chỗ khi thất bại, chuyển đổi đa ngôn ngữ theo thời gian thực và hàng đợi popup tuần tự FIFO, tương thích với middleware captcha phía máy chủ của framework `hix` và xác minh chủ động `reqCap`.

- Gắn: `Captcha(dom, onSubmit, opt_li?)` trả về hàm gỡ. Gửi yêu cầu `POST` đến `CAP_PATH` (mặc định `/captcha`) để lấy frame `Challenge`; sau khi hoàn tất nhấp, mã hóa `(Seed, Vec<(u16, u16)>)` và gọi `onSubmit(frame, signal)`: trả về `Uint8Array` thì làm mới thử thách tại chỗ, trả về `false` thì lấy lại thử thách, trả về `true` hoặc `undefined` thì chuyển sang trạng thái hoàn tất và kích hoạt `CAP_DONE`.
- Popup: `captchaOpen(onSubmit, opt_li?)` chạy captcha trong popup kính và truyền trực tiếp `onSubmit`, hoàn tất trả về `true`, đóng popup hoặc bị `CAP_SIGNAL` bên ngoài hủy thì trả về `undefined`.
- Tích hợp: `captchaSolver(opt_li?)` trả về `[handler, abort]` – bộ xử lý popup tuần tự FIFO; `captchaSolve` là instance mặc định, có thể truyền trực tiếp vào `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Khi nhiều yêu cầu captcha được kích hoạt đồng thời, popup sẽ lần lượt hiện theo thứ tự đến trước phục vụ trước; nếu lệnh gọi đang chờ trong hàng đợi bị `AbortSignal` hủy sẽ thoát ngay mà không làm gián đoạn popup hiện tại, còn hủy lệnh gọi đang hoạt động hoặc đóng popup thì chuyển sang mục chờ tiếp theo.
- Mã hóa/giải mã: `js/codec.js` tái sử dụng `challengeDecode` và `clickEncode` được xuất từ `@i18n.site/icode`, tọa độ truyền trực tiếp dưới dạng mảng số.

## Các hằng số tùy chọn (`[[khóa, giá trị], ...]`)

- `CAP_PATH`: Đường dẫn hoặc địa chỉ `POST` để lấy frame thử thách, mặc định `/captcha`.
- `CAP_CHALLENGE`: Frame thử thách nhị phân `Uint8Array` tùy chọn được tải trước, nếu phân tích thất bại sẽ tự động chuyển về `CAP_PATH`.
- `CAP_DOM`: Node container tùy chọn để gắn popup.
- `CAP_SIGNAL`: `AbortSignal` tùy chọn, khi hủy sẽ đóng popup và hủy các yêu cầu đang thực hiện.
- `CAP_DONE`: Callback hoàn tất tùy chọn, kích hoạt sau khi hiển thị trạng thái thành công kết thúc.
- `SOLVER_FN` / `SOLVER_ABORT`: Hằng số chỉ mục tuple được trả về bởi `captchaSolver()`.
