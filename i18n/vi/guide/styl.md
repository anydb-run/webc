# Quy phạm thiết kế và liền mạch

Dựa trên token thiết kế [Lg](../../../ui/Lg/), canvas liền mạch [Bg](../../../ui/Bg/) và hệ thống nút [Btn](../../../ui/Btn/), giữ kiểu dáng đơn giản, tái sử dụng, không viết lại thủ công dải chuyển màu và kích thước.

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
- Menu thả xuống dùng lớp nổi kính mờ tùy chỉnh `.SelMenu` của [Select](../../../ui/Select/), tránh để menu `<select>` đen gốc của trình duyệt hiện trực tiếp làm hỏng chất liệu thiết kế.
- Chi tiết di động và căn chỉnh:
  - Container danh sách `.CardLi` và ô nhập liệu phía trên `.SearchHead` trong popup tìm kiếm phải căn lề trái phải không lệch
  - Popup tìm kiếm trên di động căn sát phía trên để tránh bàn phím mềm; cỡ chữ ô nhập không nhỏ hơn `16px` để ngăn iOS tự phóng to
  - Lưới trên màn hình hẹp tự thu gọn thành một cột, đảm bảo `scrollWidth <= innerWidth` của trang

## 4. Yêu cầu viết Stylus, phông chữ và tài nguyên

- Cấm đặt `font-family` trong file `.styl` của thành phần thông thường và `demo/`; phông chữ trực tuyến có thể thay đổi trên toàn trang được tiêm thống nhất qua trường `css:` của [site.nt](../../../site/site.nt) (mặc định tải phông không chân `t` và phông cố định độ rộng `c` thuộc gói phông `18s`), [Bg](../../../ui/Bg/) dùng `@layer base` để thiết lập thống nhất phông chữ toàn cục, kế thừa phông cho điều khiển biểu mẫu và lớp tiện ích cố định độ rộng `.Mono` (hiển thị hoặc nhập liệu dạng cố định độ rộng đều thêm lớp `Mono` hoặc dùng `<code>`/`<pre>`).
- Viết thuộc tính CSS chuẩn, không tự viết tiền tố `-webkit-`; đơn vị chiều dài trong kiểu nhất thiết dùng `px` (cấm dùng `rem`, `em`, `pt`, `cm` và các đơn vị khác, trừ phần trăm `%` và ràng buộc khung nhìn `dvh`/`vw`), kích thước pixel nên lấy số nguyên; `bun i` sẽ tự động cài móc `pre-commit` của git, khi commit tự động kiểm tra các tệp `.styl`/`.css` đã thay đổi và cảnh báo đơn vị vi phạm.
- Stylus chỉ dùng thụt lề cơ bản và biến, cấm hàm tùy chỉnh hoặc mixin phức tạp.
- Biểu tượng mũi tên gãy, dấu tích và vòng tròn xóa do `Lg` cung cấp, lần lượt dùng `var(--ico-chevron)`, `var(--ico-check)` và `var(--ico-clear)`. Dùng CSS để điều chỉnh hướng, kích thước và màu sắc. Mũi tên mặc định hướng phải, nút quay lại và nút tiến cần tương thích bố cục từ phải sang trái.
- Biểu tượng tĩnh đặt trong `ui/<Comp>/svg/`, biểu tượng dành riêng cho demo đặt trong `demo/svg/`. Kiểu tham chiếu tệp qua `url('./svg/name.svg')`, biểu tượng có màu dùng `background-image`, biểu tượng đổi màu theo chữ dùng `mask-image` và `background-color currentColor`. JS chỉ chuyển đổi tên lớp hoặc tham số hình học động.

## 5. Nén và phân phối SVG

- Chạy `bun i` trong kho này sẽ tự động cài móc `pre-commit`. Khi commit, SVGO chỉ nén các SVG đã staged, giữ nguyên ID phần tử và đường dẫn độc lập. Nếu cùng tệp còn sửa đổi chưa staged, móc chỉ cập nhật vùng stage. Khi phát triển, build và chạy trong trình duyệt đều không thực thi SVGO.
- Trích dẫn trực tiếp tệp SVG, không cần tự viết Base64 hay escape. Công cụ build sẽ mã hóa hình nhúng thành Data URL dạng văn bản, escape các ký tự như `#` trong màu, `%` trong kích thước, và giữ nguyên `#id` sau tên tệp.
- `webc dl` giữ nguyên tệp SVG và đường dẫn tương đối. `webc pub` nhúng hình được dùng riêng bởi một thành phần duy nhất vào kiểu của thành phần đó. Khi nhiều thành phần cùng tham chiếu một hình, sẽ sinh ra `svg/<hash>.js` dùng chung, để các thành phần liên quan import.
- Trang web trực tuyến mặc định nhúng các SVG không quá 4 KiB, hình lớn hơn sẽ xuất riêng. Hình nhúng bị lặp sẽ tái sử dụng qua biến CSS. App ngoại tuyến đóng gói hình vào `app.js`.
