# Biểu tượng ba chiều trên trang chủ

Hỗ trợ logo 3D với phác thảo viền đường bao phẳng, mặt cắt chéo, tiếp màu chất lỏng lớp gốm sứ, kéo giãn khung lưới 3D, tiếp màu chất lỏng mặt chính, cùng hiệu ứng bay vào cắt chéo, treo lơ lửng có độ nảy và nhấp để phát lại. Chuyển đổi giữa hình tĩnh và canvas thông qua [Stage3d](../../../Stage3d/i18n/zh/README.md), render WebGPU do [wgpu](../../../wgpu/i18n/zh/README.md) điều khiển, hiển thị SVG tích hợp khi thiết bị không khả dụng hoặc khi bật chế độ giảm hiệu ứng động.

Container cần khai báo đồng thời `Stage3d` và `Logo3d` với canvas là phần tử con đầu tiên, chỉ định chiều rộng container qua style. SVG dự phòng được truyền vào [Stage3d](../../../Stage3d/i18n/zh/README.md) qua `import` JS, chỉ được gắn khi giảm hiệu ứng động, WebGPU không khả dụng hoặc xảy ra lỗi.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Tùy chọn: đồng bộ điều khiển wordmark ba chiều
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` là container chứa canvas, `companion` là component đồng hành tùy chọn (ví dụ [Wordmark ba chiều](../../../Word3d/i18n/zh/README.md)).
- Khi truyền đồng bộ logo chữ, tiêu đề chính và mô tả cùng khởi bút, đường cơ sở rỗng kéo dài theo quá trình viết. Bản nháp trải đường chéo tại vị trí gốc, sau đó nâng tấm đệm tầng giữa thấp hơn và khung rỗng tầng trên không có đường chéo cao hơn, rồi tiêm dịch so le và hạ về bản nháp. Nhấp vào biểu tượng để phát lại. Tổng thời gian chữ được điều chỉnh trong `TITLE_DRAW` của [bảng thời gian hoạt hình](../../js/timing.js), không thay đổi tốc độ bay vào của biểu tượng.
- Trả về hàm unmount idempotent `unmount()`, khi gọi sẽ dừng vòng lặp, gỡ binding con trỏ và giải phóng tài nguyên GPU.
