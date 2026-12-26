# Khung xương bố cục căn chỉnh trang và tài liệu responsive

Hệ thống lưới responsive thuần style, tái sử dụng token bố cục `Lg` để cung cấp khung viền căn chỉnh theo chiều rộng tối đa `.PageW`, quy ước bố trí tài liệu ba cột (`.DocGrid`) và trình diễn hai cột (`.Col2`)。

## Các điểm chính khi tích hợp

Nhập style tại điểm vào của trang, đồng thời đặt các nút hiện có theo thứ tự thanh bên trái, nội dung chính, mục lục. Khi không có mục lục, thêm `NoToc` cho vùng chứa; khi không có thanh bên, thêm `NoSide`. Việc chuyển đổi breakpoint do CSS xử lý, trang không cần đăng ký lắng nghe thay đổi kích thước cửa sổ.

## Ví dụ sử dụng

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Giải thích các lớp kiểu dáng

- `.PageW`: Tái sử dụng `--w-max` (mặc định `1360px`) và `--pad-x`, giữ căn chỉnh theo pixel ở lề trái/phải với `.Nav` (các nội dung như thanh bên không cần bù trừ bằng margin âm nữa)
- `.DocGrid` cho phép nội dung chính chiếm toàn bộ chiều rộng còn lại giữa hai thanh bên. Thanh bên có chiều rộng tối đa `236px`, mục lục có chiều rộng tối đa `216px`, đồng thời được giới hạn tương ứng trong `34%` và `24%` chiều rộng vùng chứa. Khi chiều rộng viewport không vượt quá `1100px`, `.Toc` bên phải sẽ bị ẩn; khi không vượt quá `760px`, bố cục thu gọn thành một cột.
- `.DocGrid.NoSide`：Bố cục hai cột khi không có thanh điều hướng bên trái
- `.DocGrid.NoToc`：Khi không có mục lục bên phải, giải phóng cột phải, cho phép khu nội dung chính tận dụng chiều rộng còn lại (hỗ trợ kết hợp với `.WideSide` và `.NoSide`)
- `.DocGrid.WideSide` tăng chiều rộng tối đa của thanh bên lên `252px`, phù hợp với các thẻ dòng thời gian. Khi chiều rộng viewport không vượt quá `1180px`, mục lục sẽ bị ẩn; khi không vượt quá `860px`, bố cục thu gọn thành một cột.
- `.Col2` sử dụng Flex để hai cột con `.Col` có chiều rộng bằng nhau. Khi chiều rộng viewport không vượt quá `900px`, hai cột được sắp xếp theo chiều dọc.
