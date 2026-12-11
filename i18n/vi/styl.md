# Quy phạm thiết kế và liền mạch

Dựa trên token thiết kế [Lg](../../ui/Lg/), canvas liền mạch [Bg](../../ui/Bg/) và hệ thống nút [Btn](../../ui/Btn/), giữ kiểu dáng đơn giản, tái sử dụng, không viết lại thủ công dải chuyển màu và kích thước.

## 1. Tái sử dụng thành phần kiểu dáng cơ bản và token biến

- Các tham số màu sắc, hiệu ứng chuyển màu và bố cục được tái sử dụng ở nhiều nơi nên ưu tiên dùng các biến cốt lõi định nghĩa gọn trong `:root` qua `Lg` (có giá trị mặc định dự phòng để đảm bảo xem trước độc lập từng thành phần); các giá trị thị giác cục bộ chỉ dùng trong một thành phần thì viết trực tiếp trong file `_.styl` của thành phần đó:
  - Phân cấp màu sắc: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Màu nhấn và phản hồi: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Nền và tiêu đề: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Nhịp điệu bố cục: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Kiểu dáng nút thống nhất trong JS bằng `import '../Btn/_.js'` và tái sử dụng tên class; nghiêm cấm ghi đè kích thước và nền nút trong thành phần nghiệp vụ hoặc `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: nút thường, nút màu chính và nút cảnh báo
  - `.BtnC`: nút công cụ nổi hình tròn `44x44px` (dùng chung cho `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco`: nút biểu tượng nội dòng `32x32px` (tự động `flex-shrink: 0` để tránh bị ép xuống dòng)
- Nền gỡ lỗi trang hoặc từng thành phần thống nhất tái sử dụng canvas lụa mềm liền mạch qua JS `import '../Bg/_.js'`, không sao chép-dán dải chuyển màu làm nền.

## 2. Phạm vi và ngăn xung đột tên class

- Tất cả kiểu dáng được viết dưới class gốc của chính thành phần đó (ví dụ: `.Card`, `.Tab`, `.Box`).
- Tên class của phần tử con bên trong thành phần nghiêm cấm trùng với class gốc của thành phần khác, tránh nhiễu kiểu dáng khi kết hợp gắn vào:
  - Vỏ nội dung popup của `Box` dùng `.BoxCard`, không trùng tên với `.Card` của thành phần `Card`
  - Thanh tab của `Tab` dùng `.TabNav`, không trùng tên với `.Nav` của thành phần `Nav` (tránh kế thừa `pointer-events: none`)
  - Các mục minh họa của `Scroll` dùng `.Item`, không trùng tên với `.Card`
- Nghiêm cấm `@import` chéo thành phần trong `_.styl` hoặc `demo/_.styl`; kiểu dáng phụ thuộc đều được tự động đưa vào qua JS `import '../Other/_.js'`.

## 3. Chi tiết thiết kế kính lỏng liền mạch

- Xóa lồng hộp trắng lớn: nội dung được dàn trang trực tiếp trên canvas linh hoạt của `Bg`, tránh panel nền trắng dày và thanh tiêu đề trắng chạy hết chiều rộng.
- Menu thả xuống dùng lớp nổi kính mờ tùy chỉnh `.SelMenu` của [Select](../../ui/Select/), tránh để menu `<select>` đen gốc của trình duyệt hiện trực tiếp làm hỏng chất liệu thiết kế.
- Chi tiết di động và căn chỉnh:
  - Container danh sách `.CardLi` và ô nhập liệu phía trên `.SearchHead` trong popup tìm kiếm phải căn lề trái phải không lệch
  - Popup tìm kiếm trên di động căn sát phía trên để tránh bàn phím mềm; cỡ chữ ô nhập không nhỏ hơn `16px` để ngăn iOS tự phóng to
  - Lưới trên màn hình hẹp tự thu gọn thành một cột, đảm bảo `scrollWidth <= innerWidth` của trang

## 4. Yêu cầu viết Stylus, phông chữ và tài nguyên

- Cấm đặt `font-family` trong file `.styl` của thành phần thông thường và `demo/`; phông chữ trực tuyến có thể thay đổi trên toàn trang được tiêm thống nhất qua trường `css:` của [site.nt](../../site/site.nt) (mặc định tải phông không chân `t` và phông cố định độ rộng `c` thuộc gói phông `18s`), [Bg](../../ui/Bg/) dùng `@layer base` để thiết lập thống nhất phông chữ toàn cục, kế thừa phông cho điều khiển biểu mẫu và lớp tiện ích cố định độ rộng `.Mono` (hiển thị hoặc nhập liệu dạng cố định độ rộng đều thêm lớp `Mono` hoặc dùng `<code>`/`<pre>`).
- Viết thuộc tính CSS chuẩn, không tự viết tiền tố `-webkit-`; kích thước pixel cố gắng lấy giá trị nguyên `px`.
- Stylus chỉ dùng thụt lề cơ bản và biến, cấm hàm tùy chỉnh hoặc mixin phức tạp.
- Biểu tượng thành phần đặt trong `ui/<Comp>/svg/`, tham chiếu bằng đường dẫn tương đối `./svg/xxx.svg` trong `_.styl`; `webc dl` và `webc pub` sẽ tự quét, nội tuyến hoặc trích xuất để loại trùng lặp.
