# Bộ chọn thả xuống để lọc thẻ theo tag

Hydrate menu thả xuống `.TagFilter` do phía server render trực tiếp (cấu trúc DOM của `ui/Select`) thành một `Select` có thể tương tác; sau khi chọn tag, ẩn các `.TlCard` không khớp trong scope và các `.TlYear` không có thẻ nào hiển thị.

## Ví dụ sử dụng

```js
// Scope được render trực tiếp hoặc clone từ trang chứa .TagFilter và .TlCard[data-tag]
const un = tagFilter(scope)
```

## Quy ước

- Nút tùy chọn `.Opt[data-val]`, nếu `data-val` trống có nghĩa là chọn tất cả; `.OptTxt` là tên tag, có thể có thêm `.OptMeta` để hiển thị số lượng bài viết
- Thẻ `.TlCard[data-tag]` chứa các slug của tag được phân tách bằng dấu cách
- Trả về hàm hủy; có thể gọi lại đối với nội dung drawer được clone, mỗi instance sẽ lọc độc lập
