# Trạng thái đăng nhập và đăng ký plugin

`user` là cơ sở hạ tầng script thuần, không giao diện, không kiểu dáng, để [Auth](../Auth/) và các thành phần đăng nhập gắn được ([AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) dùng chung trạng thái tài khoản, phát sóng đa tab và hằng số giao thức.

## Trạng thái toàn cục và giao diện phiên

- `USER_ID`: ID người dùng đang đăng nhập, khi chưa đăng nhập là `0`
- `USER`: Mảng dòng người dùng hiện tại `[uid, name, state, via, account?, avatar?]`, khi chưa đăng nhập là `null`
- `USER_LI`: Bản sao chụp danh sách tài khoản cục bộ
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Gắn kết giao diện backend tài khoản
- `onAuth(renderUser, showError?)`: Đăng ký thay đổi tài khoản; lần đăng ký đầu tiên kích hoạt truy vấn ngay và phát lại bản sao chụp mới nhất
- `authRefresh()`: Làm mới bản sao chụp tài khoản hiện tại và thông báo cho các tab cùng nguồn
- `setBroadcast(name)`: Bật hoặc tắt thông báo hết hạn đa tab qua `BroadcastChannel`
- `use(...plugin_li)`: Đăng ký hoặc thay thế plugin theo ID plugin, trả về hàm dọn dẹp chỉ hủy bỏ chính lần đăng ký đó
- `pluginLi()` / `onPlugin(fn)`: Đọc hoặc đăng ký danh sách plugin đã đăng ký hiện tại
- `sessionNew(onState?)`: Tạo phiên và thực thể đăng ký plugin hoàn toàn cách ly, dùng cho demo và đa thực thể

## Hằng số giao thức

Tất cả hằng số mã trạng thái, số chế độ và chỉ số mảng đều được nhập từ `./ui/user/_.js`, dùng giao tiếp bằng tuple mảng thuần, không có giao diện đối tượng:

- Kết quả và trạng thái: `NOT_REGISTERED`（-1）, `REJECTED`（0）, `ACCEPTED`（1）, `EXITED`（0）, `SIGNIN`（1）, `CURRENT`（2）
- Chế độ và số plugin: `EMAIL`（1）, `SIGNUP`（2）, `RESET`（3）, `SMS`（4）, `PHONE`（5）, `PROVIDER`（6）, `MANAGE`（7）, `ACCOUNT`（8）
- Loại plugin：`PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Chỉ mục dòng tài khoản：`U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
