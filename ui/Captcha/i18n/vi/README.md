# Xác minh điểm chọn nhị phân đa vòng

Thành phần xác minh điểm chọn dựa trên giao thức khung nhị phân không phụ thuộc, hỗ trợ chuyển đổi đa ngôn ngữ theo thời gian thực và cấu hình địa chỉ giao diện sinh thử thách, xác minh; việc kiểm tra nhấp chuột hoàn toàn do backend xử lý.

- Gắn: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` trả về hàm gỡ bỏ
- Cửa sổ bật lên: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` xác minh trong cửa sổ bật lên dạng kính và đổi trả token thông hành nhị phân `Uint8Array` do backend gửi về
- Mô-đun giải mã giao thức nằm trong thư mục `js/`, trả về mảng vị trí, không cấp phát đối tượng động

## Tham số

- `dom`: nút container để gắn
- `create_url`: địa chỉ giao diện `GET` để lấy khung thử thách nhị phân (bắt buộc)
- `verify_url`: địa chỉ giao diện `POST` để gửi tọa độ nhấp nhị phân (bắt buộc)
- `browser_id`: định danh liên kết trình duyệt `string | Uint8Array` (bắt buộc, không tự sinh giá trị mặc định)
- `fetch_bin`: trình yêu cầu nhị phân (bắt buộc), chữ ký là `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: hàm gọi lại khi xác minh thành công, nhận token thông hành `Uint8Array` do backend gửi về
