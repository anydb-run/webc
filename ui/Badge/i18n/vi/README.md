# Kiểu huy hiệu đếm và viên thuốc trạng thái

Huy hiệu viên thuốc kính siêu nhỏ thuần kiểu dáng (`.Badge`), dùng chung bề mặt kính (`--bg-ctl`), viền tóc và bóng đổ mềm với `.BtnC`/`.BtnP`, mặc định bố cục số dạng tabular-nums, tích hợp sẵn các biến thể ngữ nghĩa thường, màu chính, thành công và cảnh báo.

## Các điểm tích hợp chính

Sau khi import kiểu, chỉ cần thêm `Badge` vào nút đếm. Khi cập nhật số lượng, sửa trực tiếp văn bản; khi chuyển trạng thái, thay các lớp như `Ok`, `Err`, không cần khởi tạo hay đăng ký. Khi dùng màu sắc để biểu thị trạng thái, vẫn cần giữ phần mô tả bằng chữ.

## Ví dụ sử dụng

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Giải thích lớp kiểu dáng

- `.Badge`: Viên thuốc đếm số kính cơ bản (cao `20px`), kích hoạt số dạng tabular-nums
- `.Badge.Main`: Nhãn chữ viền màu chính
- `.Badge.Ok`: Nhãn chữ viền màu xanh lá
- `.Badge.Err`: Nhãn chữ viền màu đỏ
