# Tiến độ hoạt hình và easing

Trên cùng một trục thời gian, tính toán glyph, vị trí và độ mờ đục. Chỉ cần import hàm theo nhu cầu, không cần canvas hay thiết bị đồ họa.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` giới hạn giá trị trong khoảng từ 0 đến 1. Gọi `smooth(x)` với các giá trị trong khoảng đó sẽ làm thay đổi chậm lại ở hai đầu.
- `progress(x, start, end)` trả về tiến độ tuyến tính giới hạn trong khoảng từ 0 đến 1. `ramp` có cùng tham số, trả về tiến độ mượt mà. Đảo giá trị đầu và cuối để phát ngược. Khi hai giá trị bằng nhau, tiến độ chuyển từ 0 thẳng thành 1 tại thời điểm đó.
- `press(x, start, end, power = 2.2)` trả về tiến độ ép nén gia tốc lũy thừa, giai đoạn đầu khởi động từ từ, giai đoạn cuối tăng tốc định vị. `power` càng lớn, càng dứt khoát trước khi va chạm khớp khít.
- `settle(t, damping = 18, freq = 34)` trả về xung va đập hình sin suy giảm sau thời điểm tiếp xúc. Khi `t <= 0` trả về 0, phù hợp để cộng chồng hiệu ứng lún nhẹ khi định vị hoặc nảy ngược.
- `mix(a, b, u)` nội suy theo tỉ lệ. Khi tỉ lệ vượt ra ngoài khoảng 0 đến 1, giá trị sẽ ngoại suy theo hướng ban đầu.
- `follow(from, to, rate, dt, eps = 0)` tiến gần mục đích theo hàm mũ dựa trên số giây đã trôi qua `dt`. Giá trị `rate` dương càng lớn thì bám theo càng nhanh. Khi truyền `eps` dương, nếu khoảng cách còn lại nhỏ hơn giá trị đó thì trả về trực tiếp mục đích, thuận tiện để dừng cập nhật.
- `TURN` là số radian của một vòng đầy.

Hàm không lưu trữ trạng thái phát, không tạo bộ đếm thời gian, không cần gỡ bỏ.
