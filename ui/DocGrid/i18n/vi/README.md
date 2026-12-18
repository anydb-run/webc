# Khung xương bố cục căn chỉnh trang và tài liệu responsive

Hệ thống lưới responsive thuần style, tái sử dụng token bố cục `Lg` để cung cấp khung viền căn chỉnh theo chiều rộng tối đa `.PageW`, quy ước bố trí tài liệu ba cột (`.DocGrid`) và trình diễn hai cột (`.Col2`)。

## Ví dụ sử dụng

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Giải thích các lớp kiểu dáng

- `.PageW`: Tái sử dụng `--w-max` (mặc định `1360px`) và `--pad-x`, giữ căn chỉnh theo pixel ở lề trái/phải với `.Nav` (các nội dung như thanh bên không cần bù trừ bằng margin âm nữa)
- `.DocGrid`：Ba cột trải rộng hết `.PageW` (`--w-side` + `minmax(0, 1fr)` + `--w-toc`), màn hình hẹp tự động thu gọn `.Toc` bên phải và gộp thành một cột duy nhất
- `.DocGrid.NoSide`：Bố cục hai cột khi không có thanh điều hướng bên trái
- `.DocGrid.NoToc`：Khi không có mục lục bên phải, giải phóng cột phải, cho phép khu nội dung chính tận dụng chiều rộng còn lại (hỗ trợ kết hợp với `.WideSide` và `.NoSide`)
- `.DocGrid.WideSide`：Mở rộng cột trái (`--w-side-wide`, phù hợp cho mục lục dạng thẻ dòng thời gian), dưới `860px` thu gọn thành một cột duy nhất
- `.Col2`：Khung chứa hai cột có chiều rộng bằng nhau (sử dụng kết hợp với cột con `.Col`), thu gọn thành một cột duy nhất dưới `900px`
