# Hiệu ứng tải bằng CSS thuần túy

Thành phần hiệu ứng tải vòng tròn nhẹ, thuần kiểu dáng, được xây dựng dựa trên token thiết kế `Lg`, mặc định dùng tông xám trung tính tiết chế (có thể ghi đè qua `--c-load`), tự động thích ứng với cài đặt giảm chuyển động và không xuất bất kỳ runtime JS nào.

## Ví dụ sử dụng

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Giải thích các lớp kiểu dáng

- `.Load`: Chỉ báo tải vòng tròn `24x24px` mặc định
- `.Load.Sm`: Chỉ báo `16x16px` nhỏ gọn, dùng cho bố cục inline hoặc kích thước nút
- `.Load.Big`: Chỉ báo tải `36x36px` nổi bật
- `.LoadBox`: Vùng chứa giữ chỗ căn giữa (chiều cao tối thiểu mặc định `120px`), thường dùng để giữ chỗ trước khi nội dung bất đồng bộ được gắn vào
