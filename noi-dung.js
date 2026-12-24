/* =====================================================================
   NỘI DUNG THIỆP CƯỚI — BẠN CHỈ CẦN SỬA FILE NÀY
   - Giữ nguyên dấu ngoặc kép "..." và dấu phẩy cuối dòng.
   - Ảnh: tải lên thư mục "anh" (xem HUONG-DAN.md).
   ===================================================================== */
window.THIEP = {

  /* ================= HAI THIỆP RIÊNG =================
     - Thiệp nhà trai: link chính  (…/)
     - Thiệp báo hỷ:  link …/bao-hy/
     - Thiệp nhà gái: link …/vuquy/
     Mỗi thiệp có tên thiệp, ngày giờ đếm ngược, lời mời và sự kiện riêng.
     "banDo": dán link Google Maps. Ngày giờ dạng NĂM-THÁNG-NGÀYTGIỜ:PHÚT */
  thiepNhaTrai: {
    tenThiep: "Thiệp mời cưới",
    video: "video/nha-trai.mp4",   // video riêng của thiệp nhà trai (để "" để ẩn)
    tieuDe: "Thư mời",
    baoTin: "Trân trọng báo tin lễ thành hôn của",
    ngayCuoi: "2027-01-17T10:30",
    ngayAmLich: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",
    loiMoi: "Trân trọng kính mời đến dự Lễ Thành Hôn và chung vui cùng gia đình chúng tôi",
    suKien: [
      {
        ten: "Lễ Thành Hôn",
        gio: "10:30",
        ngay: "2027-01-17",
        amLich: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",
        diaDiem: "Tại tư gia nhà trai",
        diaChi: "Buôn Kmrơng, Xã Krông Pắc, Tỉnh Đắk Lắk (Thôn 1A - Hòa An - Krông Pắc - Đắk Lắk cũ)",
        banDo: "https://www.google.com/maps/search/?api=1&query=Th%C3%B4n+1A+H%C3%B2a+An+Kr%C3%B4ng+P%E1%BA%AFc+%C4%90%E1%BA%AFk+L%E1%BA%AFk"
      }
    ]
  },

  thiepBaoHy: {
    tenThiep: "Thiệp báo hỷ",
    video: "video/bao-hy.mp4",     // video riêng của thiệp báo hỷ (để "" để ẩn)
    anhVideo: "anh/video-poster-bao-hy.jpg",
    anhChuRe: "anh/chu-re-bao-hy.jpg",   // chân dung chú rể nền xanh lục bảo cho hợp tông
    tieuDe: "Báo hỷ",
    baoTin: "Trân trọng báo tin vui ngày chung đôi của",
    ngayCuoi: "2027-01-24T18:30",
    ngayAmLich: "Nhằm ngày 17 tháng 12 năm Bính Ngọ",
    loiMoi: "Trân trọng kính mời đến dự Tiệc Báo Hỷ và chung vui cùng chúng tôi",
    suKien: [
      {
        ten: "Tiệc Báo Hỷ",
        gio: "18:30",
        ngay: "2027-01-24",
        amLich: "Nhằm ngày 17 tháng 12 năm Bính Ngọ",
        diaDiem: "Nhà hàng Vườn Câu 2",
        diaChi: "171 Đ. Nguyễn Thái Sơn, Hạnh Thông, Hồ Chí Minh",
        banDo: "https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+h%C3%A0ng+V%C6%B0%E1%BB%9Dn+C%C3%A2u+2+171+Nguy%E1%BB%85n+Th%C3%A1i+S%C6%A1n"
      }
    ]
  },

  /* Thiệp nhà gái (link …/vuquy/): tông ngà – hồng phấn, không có hộp mừng cưới,
     nhà gái ghi bên trái, tên cô dâu đứng trước */
  thiepNhaGai: {
    tenThiep: "Thiệp mời Vu Quy",
    video: "video/nha-gai.mp4",
    anhVideo: "anh/video-poster-nha-gai.jpg",
    anhChuRe: "anh/chu-re-nha-gai.jpg",       // chân dung chú rể nền sáng cho hợp tông
    mungCuoi: [],                      // không hiện hộp mừng cưới
    tieuDe: "Thư mời",
    baoTin: "Trân trọng báo tin lễ vu quy của",
    ngayCuoi: "2027-01-10T11:00",
    ngayAmLich: "Nhằm ngày 03 tháng 12 năm Bính Ngọ",
    loiMoi: "Trân trọng kính mời đến dự Lễ Vu Quy và chung vui cùng gia đình chúng tôi",
    suKien: [
      {
        ten: "Lễ Vu Quy",
        gio: "11:00",
        ngay: "2027-01-10",
        amLich: "Nhằm ngày 03 tháng 12 năm Bính Ngọ",
        diaDiem: "Tại tư gia nhà gái",
        diaChi: "Ấp Bồn Xăng, Xã Lộc Quang, TP Đồng Nai",
        banDo: "https://www.google.com/maps/search/?api=1&query=11.835616111755371,106.70668029785156"
      }
    ]
  },

  // Tên cô dâu chú rể
  chuRe: "Thảo",
  coDau: "Huyền",
  hoTenChuRe: "Hoàng Tấn Thảo",
  hoTenCoDau: "Lê Thị Huyền",
  thuBacChuRe: "Thứ nam",      // hiện dưới tên chú rể (để "" để ẩn)
  thuBacCoDau: "Trưởng nữ",    // hiện dưới tên cô dâu

  // Lời gọi khách (dùng chung cho tất cả khách mời)
  khachMacDinh: "Quý khách cùng gia đình",

  // Thông tin gia đình
  nhaTrai: {
    bo: "Ông Hoàng Tấn Ngọc",
    me: "Bà Nguyễn Thị Cam",
    diaChi: "Buôn Kmrơng, Xã Krông Pắc, Tỉnh Đắk Lắk"
  },
  nhaGai: {
    bo: "Ông Lê Quang Nhu",
    me: "Bà Cáp Thị Lan",
    diaChi: "Ấp Bồn Xăng, Xã Lộc Quang, TP Đồng Nai"
  },


  // Câu chuyện / lời nhắn ngắn (có thể để trống "")
  loiNhan: "Xin chân thành cảm ơn Quý khách đã luôn yêu thương, quan tâm và đồng hành cùng gia đình chúng tôi. Sự hiện diện của Quý khách là niềm vinh hạnh lớn của gia đình chúng tôi!",

  // Ảnh chính (tải ảnh lên đúng tên này trong thư mục "anh")
  anhBia: "anh/bia.jpg",
  anhChuRe: "anh/chu-re.jpg",
  anhCoDau: "anh/co-dau.jpg",

  // Album: chỉ cần tải ảnh vào thư mục "anh/album" — web tự lấy ảnh.
  // (Cần đúng tên tài khoản GitHub và tên kho bên dưới)
  github: { chuKho: "itstp10021994-bot", tenKho: "thiepcuoi_TanThao", nhanh: "main" },

  // Hộp mừng cưới: điền số tài khoản (soTK) thì mới hiện; để soTK: "" là ẩn. Ảnh QR tải lên thư mục "anh"
  mungCuoi: [
    { ten: "Mừng cưới cô dâu chú rể", nganHang: "Ngân hàng OCB", soTK: "0016100019981007", chuTK: "HOANG TAN THAO", qr: "anh/qr.png" }
  ],


  // Nhạc nền: chỉ cần tải file "nhac.mp3" vào thư mục "anh" là thiệp tự phát.
  // Chưa có file thì phát nhạc cưới Canon in D có sẵn. Ghi "tat" để tắt nhạc.
  nhacNen: "anh/nhac.mp3"
};
