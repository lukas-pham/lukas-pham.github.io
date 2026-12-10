/* Danh sách dự án cá nhân hiện trên du-an.html.
   Thêm dự án mới: chép một mục, sửa nội dung, đặt ảnh 960×600 (jpg) vào assets/du-an/.
   - loai: 'game' hoặc 'ung-dung' (quyết định nút lọc và nhãn)
   - link: địa chỉ chạy online; để '' nếu chưa có thì thẻ hiện "Sắp có link"
   - ngay: ngày cập nhật gần nhất (YYYY-MM-DD); trang xếp mới nhất lên đầu
   - mau: màu nhấn của thẻ, lấy theo màu chủ đạo của dự án */
window.DU_AN = [
  {
    id: 'rally-duong-dat',
    ten: 'Rally Đường Đất',
    loai: 'game',
    ngay: '2026-12-10',
    anh: 'assets/du-an/rally.jpg',
    link: 'https://dua-xe.pages.dev/',
    mau: '#ff6a1a',
    tomTat: 'Game đua rally nhìn từ trên xuống, chạy hết chặng nhanh nhất có thể.',
    diem: [
      '6 chặng: đồi cỏ, đất đỏ bazan, cồn cát, đèo rừng thông, băng tuyết và một chặng bí mật',
      'Phanh tay để văng đuôi xe, ghi chú đường báo cua gắt cỡ nào, có đọc to',
      'Chơi được trên điện thoại bằng nút cảm ứng, có hướng dẫn cho lần đầu',
    ],
    the: ['Canvas', 'Web Audio', 'Không cần cài'],
  },
  {
    id: 'xa-xi-tret',
    ten: 'Phòng Xả Xì Trét',
    loai: 'game',
    ngay: '2026-12-09',
    anh: 'assets/du-an/xa-xi-tret.jpg',
    link: 'https://xa-xi-tret.pages.dev/',
    mau: '#e8402f',
    tomTat: 'Game xả bực cho dân văn phòng: ném đồ vào nhân vật lật đật, đánh kiểu gì cũng bật dậy.',
    diem: [
      'Ném cà chua, chai nhựa, dép tổ ong, bánh kem; gõ vợt bóng bàn, búa hơi',
      'Bé Shiba dẫn chuyện kiểu meme, hỏi hôm nay bực cỡ nào rồi gợi ý nhân vật',
      'Tự tạo nhân vật, dán ảnh khuôn mặt; ảnh chỉ nằm trong máy bạn',
    ],
    the: ['Hoạt hình', 'Không máu me', 'Không cần cài'],
  },
  {
    id: 'thi-luc-online',
    ten: 'Thị Lực Online',
    loai: 'ung-dung',
    ngay: '2026-12-01',
    anh: 'assets/du-an/thi-luc.jpg',
    link: 'https://vision-check.pages.dev/',
    mau: '#1f7ae0',
    tomTat: 'Ứng dụng kiểm tra mắt tại nhà trên trình duyệt, khoảng 10 phút.',
    diem: [
      '6 bài: thị lực (chữ E), tương phản, sắc giác, loạn thị, lưới Amsler, đỏ–xanh',
      'Cỡ chữ tính theo màn hình và khoảng cách thật của bạn, đo bằng thẻ ngân hàng hoặc CCCD',
      'Mỗi bài có hình động và giọng đọc hướng dẫn; kết quả chỉ lưu trong trình duyệt',
    ],
    luuY: 'Là công cụ sàng lọc, không thay cho khám mắt với bác sĩ.',
    the: ['Sàng lọc mắt', 'Giọng đọc', 'Không cần tài khoản'],
  },
];
