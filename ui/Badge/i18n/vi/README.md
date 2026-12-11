# Kiểu huy hiệu đếm và viên thuốc trạng thái

Huy hiệu viên thuốc tối giản thuần kiểu dáng (`.Badge`), mặc định bố trí số có độ rộng cố định, tích hợp sẵn các biến thể ngữ nghĩa: thường, màu chính, thành công và cảnh báo.

## Ví dụ sử dụng

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Giải thích lớp kiểu dáng

- `.Badge`: Viên thuốc đếm góc bo tròn màu xám cơ bản, kích hoạt số có độ rộng cố định `tabular-nums`
- `.Badge.Main`: Nhãn trạng thái trong suốt màu xanh dương chính
- `.Badge.Ok`: Nhãn tích cực trong suốt màu xanh lá
- `.Badge.Err`: Nhãn cảnh báo trong suốt màu đỏ
