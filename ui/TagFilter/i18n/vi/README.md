# Bộ chọn thả xuống để lọc thẻ theo tag

Hydrate menu thả xuống `.TagFilter` do phía server render trực tiếp (cấu trúc DOM của `ui/Select`) thành một `Select` có thể tương tác; sau khi chọn tag, ẩn các `.TlCard` không khớp trong scope và các `.TlYear` không có thẻ nào hiển thị.

## Điểm tích hợp

Truyền cho `tagFilter(scope)` nút gốc chứa đồng thời thanh lọc và thẻ dòng thời gian. Việc lọc chỉ ảnh hưởng đến container này. Thanh chính và ngăn kéo mỗi bên liên kết một lần, khi hủy thì gọi lần lượt hàm dọn dẹp của từng bên. Tham số thứ hai là tùy chọn, dùng để chỉ định giá trị thẻ được chọn ban đầu, nếu bỏ qua thì là tất cả.

## Ví dụ sử dụng

```js
// Scope được render trực tiếp hoặc clone từ trang chứa .TagFilter và .TlCard[data-tag]
const un = tagFilter(scope)
```

## Quy ước

- Nút tùy chọn `.Opt[data-val]`, nếu `data-val` trống có nghĩa là chọn tất cả; `.OptTxt` là tên tag, có thể có thêm `.OptMeta` để hiển thị số lượng bài viết
- Thẻ `.TlCard[data-tag]` chứa các slug của tag được phân tách bằng dấu cách
- Trả về hàm hủy; có thể gọi lại đối với nội dung drawer được clone, mỗi instance sẽ lọc độc lập
