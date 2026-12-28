# Kiểu huy hiệu đếm và viên thuốc trạng thái

Huy hiệu viên thuốc nhỏ dạng thủy tinh bán trong suốt (`.Badge`), kết hợp nền màu pastel, viền mảnh và highlight nhẹ phía trên, mặc định dùng bố cục chữ số đều `11px`, tích hợp sẵn năm biến thể ngữ nghĩa: thường, màu chính, thành công, cảnh báo và lỗi.

## Các điểm tích hợp chính

Sau khi import kiểu, chỉ cần thêm `Badge` vào nút đếm. Khi cập nhật số lượng, sửa trực tiếp văn bản; khi chuyển trạng thái, thay các lớp như `Ok`, `Err`, không cần khởi tạo hay đăng ký. Khi dùng màu sắc để biểu thị trạng thái, vẫn cần giữ phần mô tả bằng chữ.

## Ví dụ sử dụng

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Giải thích lớp kiểu dáng

- `.Badge`: viên thuốc đếm thủy tinh cơ bản (cao `20px`, cỡ chữ `11px`), kích hoạt chữ số đều `tabular-nums`
- `.Badge.Main`: nhãn viền và nền màu pastel màu chính
- `.Badge.Ok`: nhãn viền và nền màu pastel xanh lá
- `.Badge.Warn`: nhãn viền và nền màu pastel màu hổ phách
- `.Badge.Err`: nhãn viền và nền màu pastel đỏ
