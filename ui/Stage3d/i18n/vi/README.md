# Canvas ba chiều và hình dự phòng tĩnh

Mặc định khởi động WebGPU trực tiếp, không hiển thị hình thay thế, cũng không đặt thời gian chờ. Chỉ khi giảm hiệu ứng động, WebGPU không khả dụng, khởi tạo hoặc vẽ thất bại, hoặc mất thiết bị, JS sẽ động gắn `<img class="StageFallback">`, tự động gỡ bỏ sau khi phục hồi khung hình đầu tiên.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: địa chỉ SVG dự phòng tĩnh được đưa vào thông qua lệnh `import` của JS. CSS không còn sử dụng `::before` hay `--stage-image`.

- `poseMake()`: tạo trạng thái hoạt ảnh cho thực thể hiện tại.
- `render(device, canvas, pose)`: trả về không đồng bộ `[draw, stop, drop]`. Khi không thể gửi khung hình, `draw(force, rect)` trả về `false`; `drop()` có thể giải phóng các phụ kiện render tạm thời trong giai đoạn tĩnh.
- `animate(host, pose, frame, hide, connect)`: gắn vòng lặp điều khiển và đầu vào, trả về hàm dọn dẹp. Khi `frame(force, rect, idle)` trả về giá trị giả, khung hình hiện tại trả về `SKIP`; khung hình tĩnh trả về `STOP`; `hide?.()` dùng để đặt lại đồng bộ khi rời khung nhìn, ẩn trang hoặc giảm hiệu ứng động.
- `companion`: canvas đồng hành tùy chọn (ví dụ [chữ 3D](../../../Word3d/i18n/zh/README.md)), nhận `(device, host, pose)` và trả về `[sync, release, reset, connect, rest]` (hai mục cuối có thể bỏ). Khi canvas đồng hành gặp sự cố, canvas chính vẫn tiếp tục chạy không bị ảnh hưởng.
- Lần gắn đầu tiên, nếu chế độ giảm hiệu ứng động đang bật, thành phần không yêu cầu thiết bị; sẽ khởi tạo sau khi khôi phục hiệu ứng động. Khi thiết bị không khả dụng, khởi tạo thất bại, lỗi vẽ hoặc mất thiết bị, giữ hình tĩnh, không tự động thử lại.
- Trả về hàm unmount lũy đẳng `unmount()`; gỡ trong khi khởi tạo không đồng bộ cũng không khởi động lại vòng lặp.

## Tải cảnh theo yêu cầu

Trong chế độ xem trang chủ, nhập `lazyStage` từ `Stage3d/lazy.js`. Đưa các lệnh nhập trình kết xuất, lưới và shader vào mô-đun cảnh; xuất mặc định là hàm gắn kết nhận container và trả về hàm hủy tải. Chế độ xem nhập trước các kiểu bố cục tĩnh.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

Khi trình duyệt không hỗ trợ WebGPU hoặc người dùng bật chế độ giảm hiệu ứng động, chỉ hiển thị hình dự phòng. Sau khi khôi phục hiệu ứng động, bắt đầu tải cảnh. Khi nhập thất bại, giữ lại hình dự phòng; lệnh nhập hoàn tất sau khi hủy tải sẽ không khởi chạy hoạt ảnh.
