# Kiểu huy hiệu đếm và viên thuốc trạng thái

Huy hiệu viên thuốc kính siêu nhỏ thuần kiểu dáng (`.Badge`), dùng chung bề mặt kính (`--bg-ctl`), viền tóc và bóng đổ mềm với `.BtnC`/`.BtnP`, mặc định bố cục số dạng tabular-nums, tích hợp sẵn các biến thể ngữ nghĩa thường, màu chính, thành công và cảnh báo.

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
