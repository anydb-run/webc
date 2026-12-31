# @webc.site/3d

Công cụ dòng lệnh gồm trình nén WGSL, trình tải Rspack và bộ kiểm chuẩn WebGPU dành cho tài sản 3D WebC. Không phụ thuộc lúc chạy, trình duyệt không cần giải mã.

Xem trước thành phần và xây dựng trang web dùng chung logic nén shader. Điểm vào xem trước được tạo trong bộ nhớ, không ghi tập lệnh tạm thời. Tập lệnh sử dụng bộ nén thông qua xuất mặc định `import pack from '@webc.site/3d'`.

## Cài đặt và nén tự động

Cài đặt dưới dạng phụ thuộc phát triển tùy chọn:

```sh
bun i -D @webc.site/3d
```

Sau khi dự án cài `@webc.site/3d`, `@webc.site/rsbuild` sẽ tự động dùng `@webc.site/3d/loader.js` để nén mọi tệp `*.wgsl.js` khi build sản xuất; các trang chưa cài gói này hoàn toàn không bị ảnh hưởng.

## Lệnh dòng lệnh

- `webc-3d mesh <thư mục tài sản...>`：kiểm tra chỉ mục đã tạo, ranh giới phân đoạn và tính tương thích Safari, không cần mở trình duyệt
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: Nén shader và in kích thước raw / gzip / Brotli cùng tỷ lệ nén
- `webc-3d check <shader.wgsl.js...>`: dùng `--browser chrome|webkit|safari|both|all` để chọn trình duyệt (mặc định `chrome`, `both` là `chrome` headless và `webkit` offscreen), đồng thời biên dịch dạng đầy đủ và dạng nén, thoát với mã trạng thái khác không khi có lỗi hoặc cảnh báo
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: đọc `bench.js` trong thư mục tài sản, đo kích thước shader, thời gian khởi tạo, CPU và WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: xuất ảnh chụp từng giai đoạn theo `bench.js`, khi chỉ định `--diff` thì in thống kê sai số pixel
- `webc-3d preview <assetDir> [-p 3200]`: Khởi động dịch vụ xem trước thời gian thực với chuyển đổi nền sáng/tối và hiển thị tần số khung hình
- `webc-3d audit <target>`: kiểm tra thư mục build hoặc URL; mặc định dùng `chrome` headless, có thể dùng `--browser webkit` chạy WebKit offscreen trên macOS, `--browser both` chạy hai engine headless; dùng `--paths` để chỉ định trang, dùng `--viewports` để chỉ định khung nhìn, dùng `--wait` để chỉ định số mili-giây chờ sau khi sẵn sàng; trang chủ có tiêu đề 3D sẽ xác minh độ tương phản glyph sau khi hoàn tất kẻ viền (chế độ URL không thể bắt lỗi ở giai đoạn tải ban đầu)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` để kiểm nhận trực tiếp component, bỏ qua build trang và kiểm duyệt trang. Muốn xem riêng hoạt hình, chạy `webc-3d preview ui/Captcha3d`, nhấp vào hình để phát lại. `bench.js` của component cho phép chỉ định chiều cao qua `cssHeight`, tạo byte mẫu trong Bun qua `fixture()`, và `poseMake(data)` trong trình duyệt nhận mẫu đó.
- `webc-3d verify <thư_mục_build> <thư_mục_assets...> -o <thư_mục_đầu_ra>`: kiểm tra lưới, shader, benchmark, keyframe và trang thực trước khi bàn giao, tái sử dụng một trình duyệt headless duy nhất hoặc cửa sổ tự động hóa Safari trong cùng một vòng và giải phóng khi kết thúc, báo lỗi hoặc nhận tín hiệu ngắt; mặc định dùng hai engine headless `both` (`chrome` + `webkit` offscreen), chỉ mở cửa sổ Safari thực khi chỉ định rõ `--browser safari` hoặc `all`, hỗ trợ `WEBC_SAFARI_DRIVER=mcp` để gọi driver MCP hệ thống, `WEBC_SAFARI_DRIVER=tp` để xác minh riêng bản Technical Preview, trả về mã trạng thái khác không khi thất bại
- Nguồn driver `webkit` offscreen nằm ở `native/webkit/`, lần chạy đầu tự động dùng `zig cc` (fallback `/usr/bin/clang`) để biên dịch và lưu cache tại `.cache/webkit-runner`
- Khi tự động hóa Safari chưa được cấp quyền, công cụ chỉ thử cấp quyền không tương tác; khi thiếu quyền hoặc yêu cầu nhập mật khẩu thì báo lỗi trực tiếp

## Ràng buộc shader

- Chỉ dùng bộ định danh tiếng Anh, hằng số số thực thập phân và chú thích dòng; chú thích khối sẽ làm nén thất bại
- Giữ nguyên tên hàm vào (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), tên thuộc tính và thành phần vector
- Sau khi sửa quy tắc nén, dùng `webc-3d check` và `webc-3d shot --diff` để kiểm tra tính tương đương giữa biên dịch và hình ảnh
