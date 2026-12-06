/* =====================================================================
   NỘI DUNG THIỆP CƯỚI — BẠN CHỈ CẦN SỬA FILE NÀY
   - Giữ nguyên dấu ngoặc kép "..." và dấu phẩy cuối dòng.
   - Ảnh: tải lên thư mục "anh" (xem HUONG-DAN.md).
   ===================================================================== */
window.THIEP = {
  // Tên cô dâu chú rể
  chuRe: "Tân",
  coDau: "Thảo",
  hoTenChuRe: "Nguyễn Văn Tân",
  hoTenCoDau: "Trần Thị Thảo",

  // Ngày cưới chính (dùng cho đồng hồ đếm ngược) — định dạng: NĂM-THÁNG-NGÀYTGIỜ:PHÚT
  ngayCuoi: "2027-01-10T11:00",
  ngayAmLich: "Nhằm ngày 03 tháng 12 năm Bính Ngọ",

  // Lời mời
  loiMoi: "Trân trọng kính mời đến dự buổi tiệc chung vui cùng gia đình chúng tôi",
  // Lời gọi khách (dùng chung cho tất cả khách mời)
  khachMacDinh: "Quý khách cùng gia đình",

  // Thông tin gia đình
  nhaTrai: {
    bo: "Ông Nguyễn Văn A",
    me: "Bà Lê Thị B",
    diaChi: "Xã ..., Huyện ..., Tỉnh ..."
  },
  nhaGai: {
    bo: "Ông Trần Văn C",
    me: "Bà Phạm Thị D",
    diaChi: "Xã ..., Huyện ..., Tỉnh ..."
  },

  // Các sự kiện (thêm/bớt tùy ý). "banDo": dán link Google Maps
  suKien: [
    {
      ten: "Lễ Vu Quy",
      gio: "08:00",
      ngay: "2027-01-10",
      diaDiem: "Tư gia nhà gái",
      diaChi: "Xã ..., Huyện ..., Tỉnh ...",
      banDo: "https://maps.google.com"
    },
    {
      ten: "Lễ Thành Hôn",
      gio: "10:00",
      ngay: "2027-01-10",
      diaDiem: "Tư gia nhà trai",
      diaChi: "Xã ..., Huyện ..., Tỉnh ...",
      banDo: "https://maps.google.com"
    },
    {
      ten: "Tiệc Cưới",
      gio: "11:00",
      ngay: "2027-01-10",
      diaDiem: "Nhà hàng ...",
      diaChi: "Số ..., Đường ..., Quận ..., TP ...",
      banDo: "https://maps.google.com"
    }
  ],

  // Câu chuyện / lời nhắn ngắn (có thể để trống "")
  loiNhan: "Cảm ơn bạn đã là một phần trong câu chuyện của chúng mình. Sự hiện diện của bạn là niềm vinh hạnh cho gia đình chúng mình!",

  // Ảnh chính (tải ảnh lên đúng tên này trong thư mục "anh")
  anhBia: "anh/bia.jpg",
  anhChuRe: "anh/chu-re.jpg",
  anhCoDau: "anh/co-dau.jpg",

  // Album: chỉ cần tải ảnh vào thư mục "anh/album" — web tự lấy ảnh.
  // (Cần đúng tên tài khoản GitHub và tên kho bên dưới)
  github: { chuKho: "itstp10021994-bot", tenKho: "thiepcuoi_TanThao", nhanh: "main" },

  // Hộp mừng cưới (để trống "" nếu không muốn hiển thị). Ảnh QR tải lên thư mục "anh"
  mungCuoi: [
    { ten: "Mừng cưới chú rể", nganHang: "Vietcombank", soTK: "0123456789", chuTK: "NGUYEN VAN TAN", qr: "anh/qr-chu-re.jpg" },
    { ten: "Mừng cưới cô dâu", nganHang: "Techcombank", soTK: "9876543210", chuTK: "TRAN THI THAO", qr: "anh/qr-co-dau.jpg" }
  ],

  // Xác nhận tham dự: dán link Google Form (để "" để ẩn nút)
  linkXacNhan: "",
  // Số điện thoại liên hệ (để "" để ẩn)
  dienThoai: "0900000000",

  // Nhạc nền: tải file mp3 vào thư mục "anh" rồi ghi tên, ví dụ "anh/nhac.mp3" (để "" để tắt)
  nhacNen: ""
};
