# Nguyên thủ runtime WebGPU nhẹ

Nguyên mẫu runtime WebGPU nhẹ dành cho tài sản WebC 3D. Module JS thuần, không style không demo, hỗ trợ nhập trực tiếp theo file và tối ưu tree-shaking. Thư mục chia theo trách nhiệm thành ba lớp: runtime cốt lõi ở lớp gốc, `geo/` hình học và đường, `draft/` dựng hình, bảng màu và đoạn shader.

## Runtime cốt lõi (lớp gốc)

- `_.js`: xuất `mount(host, init)` (quản lý adapter, thiết bị, mất thiết bị, giữ hoạt động bất đồng bộ, lưới an toàn `onLeave` và unmount idempotent) và `observe(host, onState)` (lắng nghe thống nhất khả hiển viewport, ẩn trang, thu phóng và giảm hiệu ứng động)
- `scope.js`: xuất factory phạm vi tài nguyên theo nguyên tắc LIFO, trả về `[own, slot, dispose, guard]`, xử lý thống nhất hoàn tác khi khởi tạo bất đồng bộ thất bại, giải phóng thay thế slot tài nguyên đơn khả biến và hủy ngay tài nguyên mới sau khi unmount
- `loop.js`: xuất vòng lặp driver và các hằng số `READY`, `SKIP`, `STOP`, `NEXT`, quản lý thống nhất `requestAnimationFrame`, đánh thức bộ định thời đang ngủ, tạm dừng khi giảm hiệu ứng động (có thể tắt tường minh qua `pause_reduced`) và chuyển trạng thái sẵn sàng
- `point.js`: xuất `pointHost`, `pointDoc`, `ndcOf` và `pointNdc`, dựa trên `dom/point.js` để tái sử dụng sự kiện con trỏ toàn cục, mỗi khung hình gộp thành một lần đọc layout và xử lý thống nhất mất focus, rời đi và đặt lại khi viewport thay đổi
- `gpu.js`: xuất `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (truyền số byte thì chỉ phân bổ, truyền dữ liệu thì đồng thời tải lên), `frameMake` (chia sẻ uniform của binding 0 và một lần submit), `attachMake`, `textureMake` (tải lên thất bại thì tự động huỷ texture), `canvasRelease` (đưa canvas 2D tạm thời về 0 để thúc WebKit thu hồi kịp thời), `pixelScale`, `dirtySync`, `canvasSize` và `contextInit`
- `pipeline.js`: xuất `ADDITIVE`, `solidPipeline` (đường ống depth đa mẫu), `flatPipeline` (đường ống phẳng đơn mẫu không buffer) và `quadPipeline` (đường ống dải tam giác hạt/toàn màn đơn mẫu, truyền false cho output không trong suốt để tắt blending)
- `solid.js`: đóng gói pass render lấy mẫu đa với lưới index đơn (gộp thành một `GPUBuffer` duy nhất) và uniform block đơn, bên trong dùng `scope.js` đảm bảo hoàn tác khởi tạo và giải phóng idempotent, trả về `[draw, stop, drop]`
- `target.js`: canvas 2D thuần dùng `flatTarget`, không phân bổ attachment depth. Canvas 3D quản lý attachment màu và depth có thể tái sử dụng; đơn mẫu thì ghi trực tiếp vào canvas, chỉ phân bổ attachment depth; khi vào giai đoạn phẳng hoặc thay đổi kích thước thì tự động giải phóng và xây dựng lại; phân bổ thất bại thì tự động hoàn tác các attachment đã tạo
- Lắng nghe kết hợp `onDetach` (nút rời màn hình) và `onLeave` (unmount trang), xem `detach.js` trong [dom](../../../dom/i18n/zh/README.md)

## Hình học và đường (`geo/`)

- `geo/strip.js`: ghép dải tam giác bằng tam giác suy biến, tránh vấn đề Safari gặp `0xffff` khởi động lại index làm bỏ sót toàn bộ lệnh vẽ
- `geo/svgPath.js`: xuất `strokePath`, `tracePath`, `contourSpans` và `extrudeRibs`, để lớp phủ wireframe 3D tái sử dụng nét viền đường bao và đường liên kết ép nổi
- `geo/pen.js`: xuất phép chiếu đường nét bút 16×16 mã hex và tính khoảng trùng lặp giữa các nét liền kề `writingSpan(from, to)`

## Kỹ thuật dựng hình và đoạn shader (`draft/`)

- `draft/_.js`：xuất thống nhất thời gian vẽ kỹ thuật dùng chung `DRAFT_DURATION`、tỷ lệ khoảng cách `SPACER_RATIO`、góc nghiêng lắp ráp `ASSEMBLY_TILT`、góc lệch lắp ráp `ASSEMBLY_YAW`、`obliqueOffset`、`draftTrack`、đường cong ép nổi dùng chung（`EXTRUDE_START`、`EXTRUDE_END`、`EXTRUSION`）、gợn sóng mặt chất lỏng（`MENISCUS`）、đường kẻ chéo dưới pixel（`HATCH`）、tô màu lớp kẹp mỏng（`SPACER`）、nét biên（`PEN`）、đoạn phân tích（`SEGMENT`）、trục tọa độ chữ thập（`AXES`）、lưới kỹ thuật（`GRID`）、đổ đầy mặt chất lỏng（`LIQUID_FILL`）、bóng tiếp xúc（`CONTACT_SHADOW`）và mép viền hẹp bám sát（`SEAM_FADE`）
- `draft/stack.js`: xuất hàm tính ép chồng thuần `stackPress`, tính theo thứ tự từ trên xuống khoảng ròng `[lower, upper, cap, impact]` và xung tiếp xúc giảm chấn, để huy hiệu 3D và chữ ép nổi tái sử dụng
- `draft/letter.js`: thống nhất bù tham số cho chữ in và chữ nổi (`YAW` đến `PALETTE`), `paramsMake()`, `wordTheme()` và `themeApply()`, cùng các hằng số sóng, hội tụ và so le
- `draft/enamel.js`: xuất đoạn WGSL dùng chung cho tô chữ in, đường tiết diện và nâng cao, để [chữ in nổi](../../../Word3d/i18n/zh/README.md) và [chữ nổi](../../../Text3d/i18n/zh/README.md) tái sử dụng
- `draft/wgsl.js`: xuất đoạn shader dùng chung `ROTATE` và `BAND`
- Tiến độ hoạt ảnh, hằng số radian và hàm bám theo — xem [ease](../../../ease/i18n/zh/README.md), nhập theo nhu cầu từ `../ease/_.js`
