# Chữ nổi đồng bộ với biểu tượng

Chia sẻ thiết bị WebGPU, đầu vào con trỏ và vòng lặp khung hình với biểu tượng chính. Chữ thương hiệu và giới thiệu đồng bộ kẻ từng nét, trước tiên trải các đường chéo trên bản nháp hai chiều; bản nháp giữ nguyên tại chỗ, lớp đệm trung gian và khung không gian phía trên cao hơn được nâng lên bằng bộ khung rỗng, sau đó bơm chất lỏng chậm rãi lệch pha. Khi khối đặc hạ về vị trí gốc, bản nháp mờ dần. Đưa con trỏ hoặc chạm nhẹ bất kỳ dòng nào, hai dòng cùng vị trí nhấp nhô đồng nhịp, biểu tượng xoay lệch theo.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Trên phần tử cha chỉ đặt `--hero-aspect` (tỉ lệ khung nhìn). Mã nguồn SVG chữ thương hiệu được nhập trong JS qua `?raw`, bảng màu và độ rộng nét truyền qua tham số `theme`, không còn dùng `--hero-word`. Dàn chữ tiêu đề và giới thiệu xem tại [Hero](../../../Hero/i18n/zh/README.md).

- Yêu cầu chữ SVG: tất cả chữ cái hợp nhất từ trái sang phải vào cùng một đường, khoang chữ bám sát đường bao ngoài, chỉ dùng tọa độ tuyệt đối `M/L/H/V/Q/Z` và đóng kín, phạm vi ngang không chồng chéo nhau. Dùng gradient ba màu dọc 0%, 55%, 100%; lần đầu `<use>` dùng `y` chỉ định độ dày ép và màu thành bên, lần hai vẽ mặt chữ, màu đều dùng hex sáu chữ số.
- Hàm đồng bộ `track(out, pose)`: ghi độ lệch được định nghĩa trong [Tham số chữ](../../../wgpu/draft/letter.js), trả về tiến độ [Giới thiệu 3D](../../../Text3d/i18n/zh/README.md) (0 đến 1).
- [Tiến độ định hình](../../js/form.js) mặc định gọi `form(out, t)`, trong đó `t` là tiến độ tổng từ 0 đến 1. Khi cần theo dõi lắp ráp hoặc tháo rời biểu tượng, gọi [hàm lắp ráp](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` và `assembly(out, time, paper, written = 1)`. `assembly` trả về `FORM`, chỉ cần truyền trực tiếp vào phần giới thiệu để đồng bộ nét viết, `written` xác định thời điểm hoàn thành.
- `HATCH` kiểm soát tiến độ đường chéo trên bản nháp, `GAP` và `SPACER` kiểm soát khoảng cách đệm giữa các lớp trung gian và tiêm dịch, `FRAME` kiểm soát độ dày khung rỗng của lớp trên không có đường chéo, `FILL` kiểm soát bề mặt dịch chính, `LAYER` kiểm soát khoảng cách giữa mặt chữ và bản nháp. `CLEARANCE` trong [Tham số chiếu](../../js/projection.js) chỉ tăng độ cao nổi của tiêu đề chính, đơn vị là chiều cao chữ.
- `SWEEP` điều khiển sự lan truyền của mặt gấp. `PULL`, `DUST` và `CLOCK` điều khiển lực và hạt ở phía gần biểu tượng, về không khi đứng yên.
- Chữ thương hiệu và giới thiệu ba chiều hỗ trợ khởi tạo song song, dừng gửi khi tham số ổn định; khi tắt hiệu ứng động, rời khung nhìn hoặc mất thiết bị thì khôi phục dạng chữ ẩn và đầy đủ giới thiệu.
