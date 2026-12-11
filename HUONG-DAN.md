# Hướng dẫn thiệp cưới online (miễn phí, chạy 24/24)

Web chạy bằng **GitHub Pages**: miễn phí, không cần máy chủ, luôn hoạt động.

## 1. Bật web (làm 1 lần)
1. Vào kho trên GitHub → **Settings** → **Pages**.
2. Mục *Source* chọn **Deploy from a branch**, nhánh **main**, thư mục **/(root)** → **Save**.
3. Chờ 1–2 phút, link web sẽ là:
   **https://itstp10021994-bot.github.io/thiepcuoi_TanThao/**

## 2. Sửa chữ (tên, ngày, địa điểm, số tài khoản…)
1. Mở file **`noi-dung.js`** trên GitHub → bấm biểu tượng ✏️ (Edit).
2. Sửa nội dung trong dấu ngoặc kép `"..."`. Giữ nguyên dấu phẩy.
3. Bấm **Commit changes**. Sau ~1 phút web tự cập nhật.

Link Google Maps: mở Google Maps → tìm địa điểm → **Chia sẻ** → **Sao chép đường liên kết** → dán vào `banDo`.

## 3. Tải ảnh lên (làm được cả trên điện thoại qua trình duyệt)
Vào thư mục **`anh`** trên GitHub → **Add file** → **Upload files** → kéo ảnh vào → **Commit changes**.

| Ảnh | Tên file phải đặt | Thư mục |
|---|---|---|
| Ảnh bìa (to, ngang hoặc dọc) | `bia.jpg` | `anh` |
| Ảnh chú rể | `chu-re.jpg` | `anh` |
| Ảnh cô dâu | `co-dau.jpg` | `anh` |
| Mã QR mừng cưới | `qr-chu-re.jpg`, `qr-co-dau.jpg` | `anh` |
| Album ảnh cưới | tên bất kỳ (nên đặt 01.jpg, 02.jpg…) | `anh/album` |
| Nhạc nền riêng (tùy chọn — mặc định đã có nhạc cưới Canon in D) | `nhac.mp3`, rồi ghi `nhacNen: "anh/nhac.mp3"` trong `noi-dung.js` (ghi `"tat"` để tắt nhạc) | `anh` |

- Muốn thay ảnh: tải ảnh mới **trùng tên** để ghi đè.
- Muốn xóa ảnh album: mở ảnh trên GitHub → nút **…** → **Delete file**.
- Nên nén ảnh dưới ~1MB/ảnh (dùng tinypng.com hoặc squoosh.app) để khách mở nhanh.

## 4. Gửi cho khách — có 2 thiệp riêng
| Thiệp | Link (GitHub Pages) | Link (Vercel) |
|---|---|---|
| Thiệp nhà trai (Lễ Thành Hôn 17/01) | `https://itstp10021994-bot.github.io/thiepcuoi_TanThao/` | `https://<tên-dự-án>.vercel.app/` |
| Thiệp báo hỷ (Tiệc 24/01) | `https://itstp10021994-bot.github.io/thiepcuoi_TanThao/bao-hy/` | `https://<tên-dự-án>.vercel.app/bao-hy/` |

Sửa chữ riêng cho từng thiệp trong `noi-dung.js`, mục `thiepNhaTrai` và `thiepBaoHy`.
Ảnh, tên, gia đình, album, mừng cưới, nhạc dùng chung cho cả 2 thiệp.

## 5. Xác nhận tham dự (tùy chọn)
Tạo 1 Google Form (Họ tên, Số người, Có tham dự không, Lời chúc) → **Gửi** → biểu tượng 🔗 → sao chép link → dán vào `linkXacNhan` trong `noi-dung.js`. Câu trả lời xem trong Google Form.
