# Điều hướng dòng thời gian thẻ ngày tháng nhóm theo năm

Danh sách thẻ ngày được nhóm theo năm, dành cho danh sách bài blog và nhật ký phiên bản; trên desktop là thanh bên sticky, màn hình hẹp（`<= 860px`）chuyển thành danh sách thông thường có chiều rộng bằng trang, hỗ trợ kết xuất CSR và thủy tĩnh SSG.

## Ví dụ sử dụng

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Phát hành công cụ', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Thủy tĩnh lũy tiến DOM tĩnh（gắn bộ lọc thẻ dạng danh sách thả xuống）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Tham số và xuất

- Xuất mặc định `Timeline(dom, title, group_li, onPick, extraRender)`: trả về `{ setGroups, setActive, setTitle, unmount }`
- Xuất theo tên `timelineHydrate(root)`: thủy tĩnh bộ lọc thả xuống `.TagFilter` do SSR xuất trực tiếp thành `ui/TagFilter`, ẩn các thẻ không khớp và các nhóm năm trống dựa trên `data-tag` của thẻ, trả về hàm hủy kết nối
