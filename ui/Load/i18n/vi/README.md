# Hiệu ứng tải bằng CSS thuần túy

Chỉ cần đưa riêng `Load` là đã hiển thị được hiệu ứng tải vòng tròn. Khi trang đã đưa vào `Lg` sẽ kế thừa phối màu và nền kính của nó, cũng có thể dùng `--c-load` để đặt màu vòng. Thành phần tự thích ứng với cài đặt hệ thống giảm hiệu ứng động, không có JS runtime khi xuất.

## Các điểm tích hợp chính

Đặt nút `Load` vào vùng đang chờ, khi bắt đầu yêu cầu thì thiết lập `aria-busy` cho vùng chứa, kết thúc thì xóa chỉ báo và khôi phục trạng thái đó. Dùng `Load Sm` bên trong nút, đồng thời thiết lập `disabled` gốc, do bên gọi kiểm soát thời điểm khôi phục.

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
- `.LoadBox` hiển thị hiệu ứng tải ở giữa vùng nội dung, chiều cao tối thiểu mặc định là `120px`.
- `.LoadBox.LoadFloat` hiển thị hiệu ứng tải ở giữa khung nhìn, phù hợp cho giai đoạn mã cửa sổ bật lên chưa tải xong, trong trang vẫn chưa có vùng chứa cửa sổ bật lên. Không chặn thao tác nhấp chuột.
