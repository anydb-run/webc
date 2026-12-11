# Điều hướng dòng thời gian thẻ ngày tháng nhóm theo năm

Dòng thời gian theo năm cố định trên đầu dành cho danh sách bài viết blog và nhật ký phiên bản, trên máy tính để bàn hiển thị dưới dạng thẻ kính lỏng không bóng ngoài cùng khung chọn `3px double`, trên thiết bị di động (`<= 860px`) tự động thu gọn thành thanh trượt dính ngang và đi kèm ngăn kéo lưu trữ toàn phần `Side`, hỗ trợ kết xuất CSR và thủy hợp tĩnh SSG.

## Ví dụ sử dụng

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blog',
  [['2026', [['Phát hành công cụ', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// Thủy hợp tăng dần cho DOM tĩnh
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## Tham số và xuất

- Xuất mặc định `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`: trả về `{ setGroups, setActive, setTitle, unmount }`
- Xuất có tên `timelineHydrate(root, pop_dom, onPick)`: căn giữa thẻ nổi bật trên thiết bị di động và gắn ngăn kéo lưu trữ cho nút kích hoạt, trả về hàm tháo gỡ
