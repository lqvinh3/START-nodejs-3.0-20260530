const fs = require("fs");
const path = require("path");
const dt = require("./server/dt_server.js");
const COMMON = require("./server/common");
const VectorDB = require("./server/vector-db.js");

let dataMap = {
  "Giày dép": {
    id: 106,
    names: [
      "Giày thể thao",
      "Giày lười",
      "Giày cao gót",
      "Giày búp bê",
      "Giày tây",
      "Giày búp bê nữ",
      "Giày búp bê nam",
      "Giày búp bê trẻ em",
      "Giày búp bê em bé",
      "Giày cao cổ",
      "Giày cao cổ nữ",
      "Giày cao cổ nam",
      "Giày cao cổ trẻ em",
      "Giày cao cổ em bé",
      "Giày bốt",
      "Giày bốt nữ",
      "Giày bốt nam",
      "Giày bốt trẻ em",
      "Giày bốt em bé",
      "Giày da",
      "Giày da nam",
      "Giày da nữ",
      "Giày da trẻ em",
      "Giày da em bé",
      "Giày sandal",
      "Giày sandal nữ",
      "Giày sandal nam",
      "Giày sandal trẻ em",
      "Giày sandal em bé",
      "Giày sandal quai ngang",
      "Giày sandal quai ngang nữ",
      "Giày sandal quai ngang nam",
      "Giày sandal quai ngang trẻ em",
      "Giày sandal quai ngang em bé",
      "Giày thể thao nam",
      "Giày thể thao nữ",
      "Giày thể thao em bé",
      "Giày thể thao trẻ em",
      "Giày thể thao nam nữ",
      "Giày thể thao nam đẹp",
      "Giày thể thao nam bít mũi",
      "Giày thể thao nam chống nước",
      "Giày thể thao nam đi trong nhà",
      "Giày thể thao nam đi ngoài trời",
      "Giày thể thao nam đi biển",
      "Giày thể thao nam đi học",
      "Dép lào",
      "Dáp lê",
      "Dép đi trong nhà",
      "Dép Thái",
      "Dép sục",
      "Dép lê",
      "Dép xỏ ngón",
      "Dép xỏ ngón nam",
      "Dép xỏ ngón nữ",
      "Dép xỏ ngón em bé",
      "Dép xỏ ngón trẻ em",
      "Dép xỏ ngón nam nữ",
      "Dép xỏ ngón nam đẹp",
      "Dép xỏ ngón nam bít mũi",
      "Dép xỏ ngón nam chống nước",
      "Dép xỏ ngón nam đi trong nhà",
      "Dép xỏ ngón nam đi ngoài trời",
      "Dép xỏ ngón nam đi biển",
      "Dép xỏ ngón nam đi học",
      "Giày thể thao",
      "Giày da",
      "Dép cao gót",
      "Bốt cổ ngắn",
      "Ủng đi mưa",
      "giày nâng chiều cao",
      "giày mọi",
      "giày búp bê",
      "giày búp bê nữ",
      "giày búp bê em bé",
      "giày búp bê trẻ em",
      "giày búp bê nam",
      "guốc thấp",
      "guốc cao",
      "guốc đế bằng",
      "guốc đế xuồng",
      "guốc xỏ ngón",
      "dép lê cao gót",
      "dép lê nam",
      "dép lê nữ",
      "dép lê em bé",
      "dép lê trẻ em",
      "dép lê nam nữ",
      "dép lê nam đẹp",
      "dép lê nam bít mũi",
      "dép lê nam chống nước",
      "dép lê nam đi trong nhà",
      "dép lê nam đi ngoài trời",
      "dép lê nam đi biển",
      "dép lê nam đi học",
    ],
    features: [
      {
        text: "Da bò nguyên tấm nhập khẩu",
        type: "Chất liệu",
        price: 1550000,
      },
      {
        text: "Vải dệt Flyknit thoáng khí siêu nhẹ",
        type: "Chất liệu",
        price: 850000,
      },
      {
        text: "Đế cao su lưu hóa chống mài mòn",
        type: "Chất liệu",
        price: 450000,
      },
      {
        text: "Lót trong bằng da cừu khử mùi",
        type: "Chất liệu",
        price: 350000,
      },
      {
        text: "Sợi carbon tăng cường độ bền",
        type: "Chất liệu",
        price: 2200000,
      },
      {
        text: "Mũi nhọn phong cách quý phái",
        type: "Thiết kế",
        price: 650000,
      },
      { text: "Cổ cao bảo vệ mắt cá chân", type: "Thiết kế", price: 1250000 },
      {
        text: "Đế bánh mì tăng chiều cao 5cm",
        type: "Thiết kế",
        price: 550000,
      },
      {
        text: "Họa tiết Brogue đục lỗ cổ điển",
        type: "Thiết kế",
        price: 1800000,
      },
      {
        text: "Kiểu dáng Slip-on không dây trẻ trung",
        type: "Thiết kế",
        price: 420000,
      },
      {
        text: "Khóa kéo hông giúp xỏ giày nhanh",
        type: "Tiện ích",
        price: 750000,
      },
      {
        text: "Quai dán Velcro điều chỉnh độ ôm",
        type: "Tiện ích",
        price: 280000,
      },
      {
        text: "Lót giày tháo rời dễ vệ sinh",
        type: "Tiện ích",
        price: 120000,
      },
      {
        text: "Gót gấp gọn chuyển đổi thành dép",
        type: "Tiện ích",
        price: 520000,
      },
      {
        text: "Túi đựng giày chống thấm đi kèm",
        type: "Tiện ích",
        price: 95000,
      },
      { text: "Mũi thép chống dập ngón", type: "An toàn", price: 850000 },
      {
        text: "Đế chống trượt tiêu chuẩn SRC",
        type: "An toàn",
        price: 680000,
      },
      { text: "Phản quang 3M hỗ trợ đi đêm", type: "An toàn", price: 150000 },
      {
        text: "Lớp lót chống đâm xuyên từ vật nhọn",
        type: "An toàn",
        price: 920000,
      },
      {
        text: "Chống tĩnh điện trong môi trường công nghiệp",
        type: "An toàn",
        price: 750000,
      },
      {
        text: "Đệm khí Air-sol giảm chấn tối đa",
        type: "Công nghệ",
        price: 1650000,
      },
      {
        text: "Hệ thống thắt dây tự động BOA",
        type: "Công nghệ",
        price: 3500000,
      },
      {
        text: "Đế giữa bằng bọt Foam đàn hồi cao",
        type: "Công nghệ",
        price: 1100000,
      },
      { text: "Màng chống nước Gore-Tex", type: "Công nghệ", price: 2850000 },
      {
        text: "Công nghệ làm mát bàn chân độc quyền",
        type: "Công nghệ",
        price: 1350000,
      },
      {
        text: "Cây giữ form giày bằng gỗ tuyết tùng",
        type: "Phụ kiện",
        price: 450000,
      },
      {
        text: "Dây giày phản quang siêu bền",
        type: "Phụ kiện",
        price: 45000,
      },
      {
        text: "Dung dịch vệ sinh giày cao cấp",
        type: "Phụ kiện",
        price: 185000,
      },
      {
        text: "Xịt nano chống thấm nước lớp phủ",
        type: "Phụ kiện",
        price: 220000,
      },
      {
        text: "Tất kháng khuẩn khử mùi tinh thể bạc",
        type: "Phụ kiện",
        price: 65000,
      },
    ],
  },
  "Mỹ phẩm": {
    id: 107,
    names: [
      // --- Danh sách gốc của bạn ---
      "Son kem lì",
      "Son dưỡng",
      "Kem chống nắng",
      "Serum cấp ẩm",
      "Kem lót",
      "Kem nền",
      "Kem che khuyết điểm",
      "Phấn phủ",
      "Phấn má hồng",
      "Phấn tạo khối",
      "Phấn highlight",
      "Phấn mắt",
      "Phấn mày",

      // --- 30 tên bổ sung mới (Skincare, Makeup & Tools) ---
      "Nước tẩy trang",
      "Dầu tẩy trang",
      "Sữa rửa mặt",
      "Tẩy tế bào chết",
      "Nước hoa hồng (Toner)",
      "Mặt nạ giấy",
      "Mặt nạ đất sét",
      "Kem dưỡng mắt",
      "Xịt khoáng",
      "Dầu dưỡng da (Facial Oil)",
      "Kem dưỡng ban đêm",
      "Tinh chất trị mụn",
      "Chì kẻ mày",
      "Bút kẻ mắt nước (Eyeliner)",
      "Chuốt mi (Mascara)",
      "Son bóng (Lip Gloss)",
      "Son tint",
      "Chì kẻ viền môi",
      "Xịt khóa nền (Setting Spray)",
      "Nhũ mắt (Liquid Glitter)",
      "Kem lót mắt",
      "Bảng triệt sắc",
      "Bông tẩy trang",
      "Mút trang điểm",
      "Cọ tán nền",
      "Cọ phủ phấn",
      "Kẹp bấm mi",
      "Nước rửa cọ",
      "Giấy thấm dầu",
      "Tẩy trang chuyên dụng môi mắt",
    ],
    features: [
      {
        text: "Chiết xuất rau má làm dịu da tức thì",
        type: "Chất liệu",
        price: 350000,
      },
      {
        text: "Thành phần thuần chay không nguồn gốc động vật",
        type: "Chất liệu",
        price: 450000,
      },
      {
        text: "Bùn khoáng tự nhiên từ vùng biển chết",
        type: "Chất liệu",
        price: 580000,
      },
      {
        text: "Tinh thể vàng 24K hỗ trợ trẻ hóa",
        type: "Chất liệu",
        price: 1200000,
      },
      {
        text: "Hương liệu tự nhiên không gây nồng",
        type: "Chất liệu",
        price: 250000,
      },
      {
        text: "Vỏ son nam châm đóng mở chắc chắn",
        type: "Thiết kế",
        price: 420000,
      },
      {
        text: "Thiết kế dạng vòi nhấn (Pump) vệ sinh",
        type: "Thiết kế",
        price: 380000,
      },
      {
        text: "Bảng màu mắt tích hợp gương lớn",
        type: "Thiết kế",
        price: 650000,
      },
      {
        text: "Hộp phấn nước (Cushion) mỏng nhẹ bỏ túi",
        type: "Thiết kế",
        price: 520000,
      },
      {
        text: "Đầu cọ Mascara cong 30 độ dễ thao tác",
        type: "Thiết kế",
        price: 280000,
      },
      {
        text: "Kích thước Mini tiện lợi khi đi du lịch",
        type: "Tiện ích",
        price: 150000,
      },
      {
        text: "Tích hợp chỉ số chống nắng SPF50+",
        type: "Tiện ích",
        price: 480000,
      },
      {
        text: "Khả năng chống nước và mồ hôi ưu việt",
        type: "Tiện ích",
        price: 320000,
      },
      {
        text: "Dạng thỏi vặn sử dụng nhanh chóng",
        type: "Tiện ích",
        price: 290000,
      },
      {
        text: "Sản phẩm 3 trong 1: Lót, Nền, Che khuyết điểm",
        type: "Tiện ích",
        price: 750000,
      },
      {
        text: "Kiểm nghiệm da liễu không gây kích ứng",
        type: "An toàn",
        price: 550000,
      },
      {
        text: "Công thức không chứa Paraben và Cồn",
        type: "An toàn",
        price: 390000,
      },
      {
        text: "Nắp khóa trẻ em ngăn ngừa đổ vỡ",
        type: "An toàn",
        price: 220000,
      },
      {
        text: "Màng lọc chống ánh sáng xanh từ thiết bị điện tử",
        type: "An toàn",
        price: 680000,
      },
      {
        text: "Hạn sử dụng in dập nổi rõ ràng trên bao bì",
        type: "An toàn",
        price: 180000,
      },
      {
        text: "Công nghệ Liposome giúp thẩm thấu sâu",
        type: "Công nghệ",
        price: 1350000,
      },
      {
        text: "Vi nang bao gói hoạt chất giải phóng chậm",
        type: "Công nghệ",
        price: 1550000,
      },
      {
        text: "Sản xuất bằng công nghệ ép lạnh bảo toàn dưỡng chất",
        type: "Công nghệ",
        price: 920000,
      },
      {
        text: "Cảm biến màu sắc thích ứng theo sắc tố da",
        type: "Công nghệ",
        price: 880000,
      },
      {
        text: "Công nghệ kháng khuẩn trên bề mặt bông phấn",
        type: "Công nghệ",
        price: 450000,
      },
      {
        text: "Mút trang điểm hình giọt nước siêu mềm",
        type: "Phụ kiện",
        price: 120000,
      },
      {
        text: "Bộ cọ trang điểm cá nhân 7 cây",
        type: "Phụ kiện",
        price: 550000,
      },
      {
        text: "Máy rửa mặt bằng sóng rung siêu âm",
        type: "Phụ kiện",
        price: 1850000,
      },
      {
        text: "Kẹp bấm mi bằng thép không gỉ",
        type: "Phụ kiện",
        price: 150000,
      },
      {
        text: "Túi đựng mỹ phẩm chống thấm nước",
        type: "Phụ kiện",
        price: 250000,
      },
    ],
  },
  "Đồ dùng bếp": {
    id: 108,
    names: [
      // Danh sách gốc của bạn
      "Nồi chiên không dầu",
      "Bộ dao thép Đức",
      "Máy xay sinh tố",

      // --- 30 tên bổ sung mới (Bếp, Đồ gia dụng & Dụng cụ) ---
      "Ấm siêu tốc",
      "Bếp từ đơn",
      "Bếp ga mini",
      "Lò nướng điện",
      "Máy ép chậm",
      "Máy làm sữa hạt",
      "Máy đánh trứng",
      "Máy ép trái cây",
      "Bếp điện hồng ngoại",
      "Nồi cơm điện",
      "Bình thủy điện",
      "Máy làm kem",
      "Máy sấy thực phẩm",
      "Nồi áp suất điện",
      "Vỉ nướng điện",
      "Máy làm bánh mì",
      "Máy làm sữa chua",
      "Máy xay cầm tay",
      "Ấm đun nước điện",
      "Cân điện tử",
      "Máy hút chân không",
      "Bình giữ nhiệt",
      "Dao bào sợi",
      "Dụng cụ cắt rau củ quả",
      "Thớt chống trượt",
      "Khuôn làm đá",
      "Dụng cụ ép tỏi",
      "Kẹp gắp thức ăn",
      "Dụng cụ lấy dầu mỡ",
      "Bộ hộp đựng thực phẩm",
    ],
    features: [
      {
        text: "Thép không gỉ 304 tiêu chuẩn thực phẩm",
        type: "Chất liệu",
        price: 850000,
      },
      {
        text: "Sứ xương cao cấp chịu nhiệt độ cao",
        type: "Chất liệu",
        price: 1200000,
      },
      {
        text: "Gỗ sồi tự nhiên chống ẩm mốc",
        type: "Chất liệu",
        price: 450000,
      },
      {
        text: "Lớp phủ chống dính vân đá Marble",
        type: "Chất liệu",
        price: 650000,
      },
      {
        text: "Nhựa nguyên sinh BPA Free an toàn",
        type: "Chất liệu",
        price: 150000,
      },
      {
        text: "Tay cầm Ergonomic chống mỏi tay",
        type: "Thiết kế",
        price: 320000,
      },
      {
        text: "Kiểu dáng tối giản phong cách Bắc Âu",
        type: "Thiết kế",
        price: 550000,
      },
      {
        text: "Đáy từ đa lớp tối ưu nhiệt lượng",
        type: "Thiết kế",
        price: 950000,
      },
      {
        text: "Nắp kính cường lực có lỗ thoát khí",
        type: "Thiết kế",
        price: 280000,
      },
      {
        text: "Miệng rót chống tràn thông minh",
        type: "Thiết kế",
        price: 180000,
      },
      {
        text: "Khả năng gấp gọn tiết kiệm diện tích",
        type: "Tiện ích",
        price: 220000,
      },
      {
        text: "Tích hợp màn hình LCD hiển thị thời gian",
        type: "Tiện ích",
        price: 1850000,
      },
      {
        text: "Vạch chia dung tích chính xác trên thân",
        type: "Tiện ích",
        price: 95000,
      },
      {
        text: "Chế độ tự vệ sinh bằng hơi nước",
        type: "Tiện ích",
        price: 3500000,
      },
      {
        text: "Đế xoay 360 độ linh hoạt khi sử dụng",
        type: "Tiện ích",
        price: 420000,
      },
      {
        text: "Cảm biến tự ngắt khi quá nhiệt",
        type: "An toàn",
        price: 1250000,
      },
      {
        text: "Khóa an toàn trẻ em trên bảng điều khiển",
        type: "An toàn",
        price: 2500000,
      },
      {
        text: "Chân đế cao su chống trượt tuyệt đối",
        type: "An toàn",
        price: 85000,
      },
      {
        text: "Vỏ cách nhiệt 3 lớp chống bỏng",
        type: "An toàn",
        price: 750000,
      },
      {
        text: "Van xả áp suất tự động thông minh",
        type: "An toàn",
        price: 1100000,
      },
      {
        text: "Công nghệ sấy nhiệt PTC diệt khuẩn",
        type: "Công nghệ",
        price: 2800000,
      },
      {
        text: "Kết nối Wifi điều khiển qua Smartphone",
        type: "Công nghệ",
        price: 4500000,
      },
      {
        text: "Công nghệ Inverter tiết kiệm điện năng",
        type: "Công nghệ",
        price: 5200000,
      },
      {
        text: "Lưỡi dao 6 cánh xoay đa chiều siêu bén",
        type: "Công nghệ",
        price: 1350000,
      },
      {
        text: "Nấu chậm chân không (Sous Vide)",
        type: "Công nghệ",
        price: 3200000,
      },
      {
        text: "Giá treo dụng cụ gắn tường không khoan",
        type: "Phụ kiện",
        price: 120000,
      },
      {
        text: "Lót nồi silicon cách nhiệt cao cấp",
        type: "Phụ kiện",
        price: 45000,
      },
      {
        text: "Dụng cụ mài dao 3 cấp độ chuyên sâu",
        type: "Phụ kiện",
        price: 280000,
      },
      {
        text: "Rổ inox lọc rác bồn rửa chén",
        type: "Phụ kiện",
        price: 65000,
      },
      {
        text: "Thước đo nhiệt độ thực phẩm điện tử",
        type: "Phụ kiện",
        price: 195000,
      },
    ],
  },
  "Trang sức": {
    id: 109,
    names: [
      // Nhóm Nhẫn (Rings)
      "Nhẫn cưới kim cương Classic",
      "Nhẫn Signet nam cá tính",
      "Nhẫn xoay giảm căng thẳng",
      "Nhẫn đôi Eternal Love",
      "Nhẫn hở điều chỉnh size",

      // Nhóm Dây chuyền & Mặt dây (Necklaces & Pendants)
      "Vòng cổ ngọc trai nuôi nước ngọt",
      "Dây chuyền vàng Italy 750",
      "Mặt dây chuyền cỏ bốn lá may mắn",
      "Vòng cổ Choker đính đá",
      "Dây chuyền thẻ bài (Dogtag) khắc tên",
      "Vòng cổ sợi mảnh Minimalist",

      // Nhóm Hoa tai (Earrings)
      "Bông tai nụ (Stud) kim cương nhân tạo",
      "Hoa tai dáng dài dự tiệc",
      "Khuyên tai vòng (Hoop) mạ vàng",
      "Bông tai kẹp (Ear Cuff) không cần xỏ lỗ",
      "Hoa tai tua rua Boho",

      // Nhóm Vòng tay & Lắc tay (Bracelets & Bangles)
      "Lắc tay Charm Pandora cá tính",
      "Vòng tay Tennis đính đá toàn bộ",
      "Lắc chân chuông bạc đáng yêu",
      "Vòng tay chỉ đỏ kim may mắn",
      "Kiềng tay chạm khắc rồng phượng",
      "Vòng tay đá thạch anh tím",

      // Nhóm Khác & Bộ trang sức
      "Ghim cài áo (Brooch) đính ngọc trai",
      "Bộ trang sức cô dâu quý phái",
      "Dây chuyền đeo bụng (Body chain)",
      "Khuyên mũi đá quý nhỏ xinh",
      "Trâm cài tóc xà cừ cổ điển",
      "Đồng hồ nữ mặt đính đá",
      "Mặt thắt lưng đồng đúc thủ công",
      "Lắc tay xích (Cuban Chain) bản to",
    ],
    features: [
      // Chất liệu
      { text: "Vàng 18K nguyên khối", type: "Chất liệu", price: 5000000 },
      {
        text: "Bạch kim (Platinum) cao cấp",
        type: "Chất liệu",
        price: 7500000,
      },
      { text: "Bạc S925 không rỉ", type: "Chất liệu", price: 450000 },
      {
        text: "Đá Sapphire xanh tự nhiên",
        type: "Chất liệu",
        price: 3200000,
      },
      { text: "Ngọc trai nước mặn", type: "Chất liệu", price: 2100000 },

      // Thiết kế
      { text: "Khắc tên theo yêu cầu", type: "Thiết kế", price: 150000 },
      { text: "Thiết kế Vintage cổ điển", type: "Thiết kế", price: 800000 },
      {
        text: "Phong cách Minimalism tối giản",
        type: "Thiết kế",
        price: 300000,
      },
      { text: "Đính đá tấm thủ công", type: "Thiết kế", price: 1200000 },
      {
        text: "Họa tiết hoa văn cung đình",
        type: "Thiết kế",
        price: 2500000,
      },

      // Tiện ích
      { text: "Dịch vụ làm sáng trọn đời", type: "Tiện ích", price: 500000 },
      { text: "Nới rộng/Thu nhỏ size nhẫn", type: "Tiện ích", price: 100000 },
      { text: "Hộp quà tặng bọc nhung", type: "Tiện ích", price: 50000 },
      { text: "Thẻ bảo hành điện tử", type: "Tiện ích", price: 0 },
      { text: "Giao hàng hỏa tốc 2h", type: "Tiện ích", price: 30000 },

      // An toàn
      {
        text: "Lớp phủ Rhodium chống dị ứng",
        type: "An toàn",
        price: 200000,
      },
      { text: "Chốt khóa an toàn kép", type: "An toàn", price: 150000 },
      { text: "Kiểm định GIA quốc tế", type: "An toàn", price: 1500000 },
      { text: "Niêm phong sản phẩm", type: "An toàn", price: 20000 },
      { text: "Bảo hiểm mất mát đá quý", type: "An toàn", price: 2000000 },

      // Công nghệ
      { text: "Gắn chip NFC định danh", type: "Công nghệ", price: 600000 },
      {
        text: "Công nghệ cắt kim cương CNC",
        type: "Công nghệ",
        price: 900000,
      },
      { text: "Mạ tĩnh điện 5 lớp", type: "Công nghệ", price: 400000 },
      {
        text: "In 3D khuôn mẫu chính xác",
        type: "Công nghệ",
        price: 1100000,
      },
      {
        text: "Xác thực nguồn gốc Blockchain",
        type: "Công nghệ",
        price: 250000,
      },

      // Phụ kiện
      {
        text: "Khăn lau trang sức chuyên dụng",
        type: "Phụ kiện",
        price: 35000,
      },
      { text: "Nước rửa trang sức cao cấp", type: "Phụ kiện", price: 85000 },
      { text: "Kính lúp soi đá quý", type: "Phụ kiện", price: 120000 },
      { text: "Túi bảo quản chống oxy hóa", type: "Phụ kiện", price: 15000 },
      { text: "Dây chuyền dự phòng", type: "Phụ kiện", price: 250000 },
    ],
  },
  "Phụ kiện điện thoại": {
    id: 110,
    names: [
      // Nhóm Ốp lưng & Bảo vệ
      "Ốp lưng MagSafe trong suốt",
      "Bao da gập cao cấp",
      "Ốp lưng chống sốc chuẩn quân đội",
      "Miếng dán PPF toàn thân máy",
      "Cường lực camera hợp kim",
      "Ốp lưng tản nhiệt chơi game",
      "Miếng dán skin 3M vân nổi",
      "Khung viền kim loại bảo vệ",

      // Nhóm Sạc & Cáp
      "Củ sạc nhanh GaN 65W",
      "Cáp sạc tự ngắt thông minh",
      "Đế sạc không dây 3 trong 1",
      "Sạc dự phòng MagSafe 10000mAh",
      "Cáp chuyển đổi Type-C sang 3.5mm",
      "Bộ sạc xe hơi hợp kim nhôm",
      "Cáp sạc 3 đầu (Lightning/Type-C/Micro)",
      "Trạm sạc đa năng để bàn",

      // Nhóm Âm thanh & Kết nối
      "Tai nghe Bluetooth True Wireless",
      "Loa Bluetooth mini chống nước",
      "Bộ nhận tín hiệu Bluetooth Audio",
      "Tai nghe có dây jack Type-C",
      "Mic thu âm không dây quay vlog",

      // Nhóm Hỗ trợ & Tiện ích
      "Gậy chụp ảnh tích hợp Tripod",
      "Giá đỡ điện thoại để bàn",
      "Tay cầm chơi game Bluetooth",
      "Kẹp điện thoại xe máy chống rung",
      "Túi chống nước điện thoại",
      "Vòng đeo ngón tay (Ring Holder)",
      "Quạt tản nhiệt sò lạnh",
      "Đèn LED hỗ trợ livestream",
      "Bộ vệ sinh đa năng 7 trong 1",
    ],
    features: [
      { text: "Nhựa TPU chống ố vàng", type: "Chất liệu", price: 150000 },
      { text: "Kính cường lực Sapphire", type: "Chất liệu", price: 450000 },
      { text: "Hợp kim nhôm hàng không", type: "Chất liệu", price: 350000 },
      { text: "Da bò thật 100%", type: "Chất liệu", price: 650000 },
      { text: "Sợi Carbon chống trầy", type: "Chất liệu", price: 500000 },

      // Thiết kế
      { text: "Thiết kế siêu mỏng 0.3mm", type: "Thiết kế", price: 120000 },
      {
        text: "Ốp lưng in hình theo yêu cầu",
        type: "Thiết kế",
        price: 200000,
      },
      {
        text: "Kiểu dáng hầm hố chuẩn quân đội",
        type: "Thiết kế",
        price: 400000,
      },
      { text: "Viền vuông cạnh sang trọng", type: "Thiết kế", price: 180000 },
      { text: "Họa tiết Hologram 3D", type: "Thiết kế", price: 220000 },

      // Tiện ích
      { text: "Chân đế dựng phim tích hợp", type: "Tiện ích", price: 80000 },
      {
        text: "Vòng Magnetic hỗ trợ hít nam châm",
        type: "Tiện ích",
        price: 150000,
      },
      { text: "Dây đeo cổ tay chống rơi", type: "Tiện ích", price: 50000 },
      { text: "Ngăn chứa thẻ ATM tiện lợi", type: "Tiện ích", price: 90000 },
      { text: "Gói vệ sinh máy định kỳ", type: "Tiện ích", price: 0 },

      // An toàn
      { text: "Túi khí chống sốc 4 góc", type: "An toàn", price: 100000 },
      { text: "Lớp phủ kháng khuẩn Ion Bạc", type: "An toàn", price: 250000 },
      {
        text: "Màng lọc bảo mật chống nhìn trộm",
        type: "An toàn",
        price: 190000,
      },
      { text: "Nắp trượt bảo vệ camera", type: "An toàn", price: 70000 },
      {
        text: "Bảo hiểm vỡ màn hình 6 tháng",
        type: "An toàn",
        price: 300000,
      },

      // Công nghệ
      { text: "Sạc nhanh không dây Qi2", type: "Công nghệ", price: 850000 },
      {
        text: "Chip điều khiển dòng điện thông minh",
        type: "Công nghệ",
        price: 450000,
      },
      {
        text: "Tản nhiệt Graphene chủ động",
        type: "Công nghệ",
        price: 320000,
      },
      {
        text: "Kết nối Bluetooth 5.3 tiết kiệm pin",
        type: "Công nghệ",
        price: 550000,
      },
      {
        text: "Cảm biến nhiệt độ ngắt điện tự động",
        type: "Công nghệ",
        price: 280000,
      },

      // Phụ kiện
      {
        text: "Bộ vệ sinh màn hình chuyên dụng",
        type: "Phụ kiện",
        price: 45000,
      },
      { text: "Đầu chuyển đổi OTG đa năng", type: "Phụ kiện", price: 120000 },
      { text: "Kẹp giữ dây cáp chống rối", type: "Phụ kiện", price: 25000 },
      {
        text: "Túi đựng phụ kiện chống nước",
        type: "Phụ kiện",
        price: 110000,
      },
      { text: "Đèn LED trợ sáng selfie", type: "Phụ kiện", price: 150000 },
    ],
  },
  "Văn phòng phẩm": {
    id: 111,
    names: [
      // Nhóm Đồ viết & Vẽ
      "Bút bi nước Gel Ink",
      "Bút dạ quang màu Pastel",
      "Bút chì kim thân kim loại",
      "Bút lông bảng xóa được",
      "Bộ bút màu Marker chuyên nghiệp",
      "Bút máy luyện chữ đẹp",

      // Nhóm Sổ & Giấy
      "Sổ lò xo kép khổ A5",
      "Sổ Planner lập kế hoạch năm",
      "Giấy ghi chú (Post-it) nhiều màu",
      "Tập hồ sơ 20 lá trong suốt",
      "Giấy in Double A 80gsm",
      "Sổ vẽ chuyên dụng định lượng cao",

      // Nhóm Lưu trữ & Quản lý
      "File nan nhựa 3 ngăn",
      "Cặp tài liệu nhiều ngăn (Expanding File)",
      "Kệ hồ sơ đứng bằng sắt",
      "Hộp đựng danh thiếp để bàn",
      "Bìa nút nhựa khổ F4",

      // Nhóm Dụng cụ cắt & Dán
      "Kéo văn phòng cán mềm",
      "Dao rọc giấy lưỡi thép",
      "Băng keo hai mặt siêu dính",
      "Hồ dán dạng thỏi tiện lợi",
      "Máy bấm kim trợ lực",

      // Nhóm Tiện ích bàn làm việc
      "Ống cắm bút đa năng",
      "Bảng ghim bần (Cork board)",
      "Máy tính bỏ túi 12 số",
      "Thước kẻ nhôm chống trượt",
      "Cục tẩy (gôm) không bụi",
      "Kẹp bướm màu sắc các size",

      // Nhóm Khác
      "Con dấu tên đóng tự động",
      "Bảng cắt kỹ thuật (Cutting Mat)",
    ],
    features: [
      // Chất liệu
      { text: "Giấy chống lóa mắt 80gsm", type: "Chất liệu", price: 65000 },
      { text: "Nhựa PP nguyên sinh bền bỉ", type: "Chất liệu", price: 25000 },
      {
        text: "Gỗ thông tự nhiên thân thiện",
        type: "Chất liệu",
        price: 45000,
      },
      {
        text: "Mực dầu không phai (Archival Ink)",
        type: "Chất liệu",
        price: 35000,
      },
      { text: "Hợp kim thép không gỉ", type: "Chất liệu", price: 120000 },

      // Thiết kế
      {
        text: "Kiểu dáng Ergonomic chống mỏi tay",
        type: "Thiết kế",
        price: 85000,
      },
      { text: "Họa tiết Pastel trẻ trung", type: "Thiết kế", price: 15000 },
      { text: "Thiết kế gáy lò xo kép", type: "Thiết kế", price: 40000 },
      {
        text: "Bút thân tam giác dễ cầm nắm",
        type: "Thiết kế",
        price: 12000,
      },
      {
        text: "Kích thước khổ A4 tiêu chuẩn",
        type: "Thiết kế",
        price: 55000,
      },

      // Tiện ích
      { text: "Tích hợp thước kẻ trên bìa", type: "Tiện ích", price: 20000 },
      {
        text: "Khả năng tháo rời và thay ruột",
        type: "Tiện ích",
        price: 30000,
      },
      {
        text: "Ngăn chứa thẻ và nam châm hít",
        type: "Tiện ích",
        price: 75000,
      },
      { text: "Bề mặt chống bám bẩn", type: "Tiện ích", price: 45000 },
      { text: "Có sẵn vạch phân trang", type: "Tiện ích", price: 10000 },

      // An toàn
      {
        text: "Mực không độc hại (Non-toxic)",
        type: "An toàn",
        price: 50000,
      },
      {
        text: "Góc sổ bo tròn chống trầy xước",
        type: "An toàn",
        price: 5000,
      },
      {
        text: "Khóa chốt an toàn cho kéo cắt",
        type: "An toàn",
        price: 35000,
      },
      { text: "Đạt chuẩn an toàn trẻ em EN71", type: "An toàn", price: 0 },
      {
        text: "Nắp bút có lỗ thông khí chống hóc",
        type: "An toàn",
        price: 5000,
      },

      // Công nghệ
      {
        text: "Mực nhiệt tự xóa khi ma sát",
        type: "Công nghệ",
        price: 45000,
      },
      {
        text: "Bề mặt phủ lớp nano kháng khuẩn",
        type: "Công nghệ",
        price: 95000,
      },
      {
        text: "Giấy thông minh đồng bộ Cloud",
        type: "Công nghệ",
        price: 450000,
      },
      {
        text: "Bút cảm ứng tích hợp đầu bi",
        type: "Công nghệ",
        price: 150000,
      },
      {
        text: "Công nghệ ép lạnh chống quăn giấy",
        type: "Công nghệ",
        price: 20000,
      },

      // Phụ kiện
      { text: "Túi vải canvas đựng bút", type: "Phụ kiện", price: 55000 },
      {
        text: "Bộ sticker trang trí Planner",
        type: "Phụ kiện",
        price: 25000,
      },
      { text: "Kẹp bướm mạ vàng trang trí", type: "Phụ kiện", price: 35000 },
      { text: "Hộp đựng ghim từ tính", type: "Phụ kiện", price: 45000 },
      { text: "Ruột chì 2B thay thế", type: "Phụ kiện", price: 10000 },
    ],
  },
  "Đồ chơi trẻ em": {
    id: 112,
    names: [
      // Nhóm Vận động & Ngoài trời
      "Xe chòi chân thăng bằng",
      "Cầu trượt mini trong nhà",
      "Bể bơi phao đại dương",
      "Diều hình sinh vật biển",
      "Giày trượt Patin trẻ em",

      // Nhóm Trí tuệ & Lắp ráp
      "Bàn lắp ráp Lego đa năng",
      "Bộ xếp hình nam châm Magformers",
      "Mô hình hệ mặt trời tự xoay",
      "Đường ray xe lửa bằng gỗ",
      "Bộ cờ tỷ phú phiên bản nhí",
      "Khối Rubik biến thể màu sắc",

      // Nhóm Giáo dục & Công nghệ
      "Máy đọc thẻ học tiếng Anh",
      "Robot thông minh nhảy múa",
      "Bảng vẽ tự xóa LCD 12 inch",
      "Kính hiển vi cho nhà khoa học nhí",
      "Đàn Piano điện tử tí hon",

      // Nhóm Nhập vai & Sáng tạo
      "Bộ dụng cụ bác sĩ nhí",
      "Vali nhà bếp đầu bếp tài ba",
      "Lều công chúa/hoàng tử cổ tích",
      "Bộ trang điểm búp bê Barbie",
      "Siêu nhân biến hình khổng lồ",

      // Nhóm Đồ chơi mềm & Trẻ sơ sinh
      "Thảm nhạc cho bé nằm chơi",
      "Kệ chữ A treo đồ chơi",
      "Sách vải tương tác sột soạt",
      "Thú bông sưởi ấm thảo dược",
      "Xúc xắc gặm nướu Silicon",

      // Nhóm Điều khiển & Hành động
      "Xe địa hình điều khiển từ xa",
      "Máy bay trực thăng cảm ứng",
      "Tàu thủy đua tốc độ cao",
      "Robot biến hình Bumblebee",
    ],
    features: [
      // Chất liệu
      {
        text: "Nhựa ABS nguyên sinh không mùi",
        type: "Chất liệu",
        price: 150000,
      },
      { text: "Gỗ sồi tự nhiên mài nhẵn", type: "Chất liệu", price: 250000 },
      {
        text: "Bông hữu cơ (Organic) siêu mềm",
        type: "Chất liệu",
        price: 120000,
      },
      { text: "Sơn gốc nước không độc hại", type: "Chất liệu", price: 45000 },
      { text: "Vải sợi tre kháng khuẩn", type: "Chất liệu", price: 85000 },

      // Thiết kế
      {
        text: "Màu sắc Pastel kích thích thị giác",
        type: "Thiết kế",
        price: 30000,
      },
      { text: "Bo tròn các góc 360 độ", type: "Thiết kế", price: 20000 },
      { text: "Kích thước chống nuốt nghẹn", type: "Thiết kế", price: 10000 },
      { text: "Mô phỏng nhân vật hoạt hình", type: "Thiết kế", price: 55000 },
      {
        text: "Dạng lắp ráp Module sáng tạo",
        type: "Thiết kế",
        price: 95000,
      },

      // Tiện ích
      {
        text: "Tích hợp hộp đựng sau khi chơi",
        type: "Tiện ích",
        price: 65000,
      },
      {
        text: "Có quai xách di động tiện lợi",
        type: "Tiện ích",
        price: 35000,
      },
      {
        text: "Khả năng gấp gọn tiết kiệm không gian",
        type: "Tiện ích",
        price: 110000,
      },
      {
        text: "Bề mặt dễ dàng lau chùi vệ sinh",
        type: "Tiện ích",
        price: 25000,
      },
      {
        text: "Nhiều chế độ chơi theo độ tuổi",
        type: "Tiện ích",
        price: 150000,
      },

      // An toàn
      {
        text: "Chốt khóa pin bằng vít an toàn",
        type: "An toàn",
        price: 5000,
      },
      {
        text: "Cảm biến tự ngắt khi kẹt tay",
        type: "An toàn",
        price: 220000,
      },
      { text: "Đạt chứng nhận ASTM quốc tế", type: "An toàn", price: 0 },
      { text: "Vật liệu chống cháy cấp độ 1", type: "An toàn", price: 80000 },
      { text: "Dây đeo có khóa tháo nhanh", type: "An toàn", price: 15000 },

      // Công nghệ
      {
        text: "Phát âm thanh song ngữ Anh-Việt",
        type: "Công nghệ",
        price: 180000,
      },
      {
        text: "Kết nối App điều khiển từ xa",
        type: "Công nghệ",
        price: 450000,
      },
      {
        text: "Công nghệ thực tế ảo tăng cường AR",
        type: "Công nghệ",
        price: 350000,
      },
      {
        text: "Cảm biến chuyển động thông minh",
        type: "Công nghệ",
        price: 290000,
      },
      { text: "Đèn LED bảo vệ mắt trẻ nhỏ", type: "Công nghệ", price: 75000 },

      // Phụ kiện
      {
        text: "Bộ tem dán Sticker trang trí",
        type: "Phụ kiện",
        price: 15000,
      },
      {
        text: "Pin sạc dự phòng chuyên dụng",
        type: "Phụ kiện",
        price: 125000,
      },
      { text: "Thẻ hướng dẫn lắp ráp 3D", type: "Phụ kiện", price: 20000 },
      { text: "Túi vải Canvas bảo quản", type: "Phụ kiện", price: 45000 },
      { text: "Tuốc nơ vít mini đi kèm", type: "Phụ kiện", price: 10000 },
    ],
  },
  "Dụng cụ thể thao": {
    id: 113,
    names: [
      // Nhóm Gym & Fitness
      "Thảm tập Yoga định tuyến",
      "Tạ tay Iron Dumbbell",
      "Dây kháng lực tập mông đùi",
      "Con lăn tập bụng đa năng",
      "Bóng tập Gym chống nổ",
      "Xà đơn gắn cửa không khoan",

      // Nhóm Thể thao dưới nước & Ngoài trời
      "Kính bơi chống sương mù",
      "Ván chèo Sup bơm hơi",
      "Xe đạp địa hình Mountain Bike",
      "Gậy leo núi sợi carbon",
      "Phao bơi cứu hộ thông minh",

      // Nhóm Thể thao đồng đội & Đối kháng
      "Quả bóng đá tiêu chuẩn FIFA",
      "Vợt cầu lông trợ lực",
      "Găng tay Boxing thi đấu",
      "Gậy đánh Golf chuyên nghiệp",
      "Vợt Tennis thi đấu",
      "Bóng rổ chuyên dụng ngoài trời",

      // Nhóm Thiết bị tập tại nhà
      "Máy chạy bộ đa năng",
      "Xe đạp tập thể dục trong nhà",
      "Dụng cụ tập cơ bụng",
      "Máy massage cơ cầm tay",

      // Nhóm Phụ kiện bảo hộ & Khác
      "Bó gối thể thao bảo vệ khớp",
      "Đai lưng tập Gym chuyên sâu",
      "Đồng hồ thông minh theo dõi vận động",
      "Giày chạy bộ siêu nhẹ",
      "Bình nước thể thao 2L",
      "Vớ thể thao chống trượt",
      "Băng đô thấm mồ hôi",
      "Túi trống tập Gym",
      "Khăn làm mát tức thì",
    ],
    features: [
      // Chất liệu
      { text: "Sợi Carbon siêu nhẹ", type: "Chất liệu", price: 1200000 },
      {
        text: "Cao su tự nhiên chống trượt",
        type: "Chất liệu",
        price: 150000,
      },
      { text: "Hợp kim Titan siêu bền", type: "Chất liệu", price: 2500000 },
      {
        text: "Vải Mesh thoáng khí 4 chiều",
        type: "Chất liệu",
        price: 85000,
      },
      {
        text: "Da tổng hợp Microfiber cao cấp",
        type: "Chất liệu",
        price: 450000,
      },

      // Thiết kế
      {
        text: "Thiết kế khí động học (Aerodynamic)",
        type: "Thiết kế",
        price: 350000,
      },
      {
        text: "Kiểu dáng nhỏ gọn dễ mang theo",
        type: "Thiết kế",
        price: 45000,
      },
      { text: "Cấu trúc trợ lực lò xo", type: "Thiết kế", price: 220000 },
      { text: "Đế giày bám sân đa hướng", type: "Thiết kế", price: 180000 },
      { text: "Họa tiết phản quang ban đêm", type: "Thiết kế", price: 55000 },

      // Tiện ích
      { text: "Tích hợp ngăn đựng nước", type: "Tiện ích", price: 30000 },
      { text: "Khả năng tháo lắp linh hoạt", type: "Tiện ích", price: 95000 },
      {
        text: "Điều chỉnh độ dài/cao tùy ý",
        type: "Tiện ích",
        price: 110000,
      },
      { text: "Đệm lót giảm chấn êm ái", type: "Tiện ích", price: 75000 },
      {
        text: "Chế độ gấp gọn sau khi dùng",
        type: "Tiện ích",
        price: 250000,
      },

      // An toàn
      {
        text: "Hệ thống phanh ABS thông minh",
        type: "An toàn",
        price: 1500000,
      },
      {
        text: "Lớp lót chống va đập mật độ cao",
        type: "An toàn",
        price: 320000,
      },
      { text: "Khóa chốt an toàn tự động", type: "An toàn", price: 65000 },
      { text: "Dây đeo trợ lực chống rơi", type: "An toàn", price: 25000 },
      { text: "Còi báo động khẩn cấp", type: "An toàn", price: 45000 },

      // Công nghệ
      {
        text: "Cảm biến nhịp tim hồng ngoại",
        type: "Công nghệ",
        price: 850000,
      },
      {
        text: "Màn hình LED hiển thị chỉ số",
        type: "Công nghệ",
        price: 550000,
      },
      {
        text: "Kết nối App tập luyện chuyên sâu",
        type: "Công nghệ",
        price: 120000,
      },
      { text: "Chống nước chuẩn IP67", type: "Công nghệ", price: 280000 },
      { text: "Đếm số lần tập tự động", type: "Công nghệ", price: 150000 },

      // Phụ kiện
      {
        text: "Túi xách chuyên dụng chống thấm",
        type: "Phụ kiện",
        price: 185000,
      },
      { text: "Bộ vệ sinh dụng cụ đa năng", type: "Phụ kiện", price: 55000 },
      { text: "Dây sạc nhanh USB-C", type: "Phụ kiện", price: 45000 },
      { text: "Miếng dán bảo vệ bề mặt", type: "Phụ kiện", price: 15000 },
      { text: "Hộp bảo quản chống ẩm", type: "Phụ kiện", price: 95000 },
    ],
  },
  "Túi xách & Ví": {
    id: 114,
    names: [
      // Nhóm Túi xách nữ
      "Túi xách tay Satchel cổ điển",
      "Túi đeo vai Hobo mềm mại",
      "Túi Bucket dây rút thời trang",
      "Túi đeo chéo Crossbody mini",
      "Túi kẹp nách Baguette 90s",
      "Túi Messenger công sở",

      // Nhóm Ví & Clutch
      "Ví dài Zip-around đựng điện thoại",
      "Ví gập 3 (Trifold) nhỏ gọn",
      "Ví đựng thẻ Card Holder cao cấp",
      "Ví cầm tay Clutch dự tiệc",
      "Ví đựng hộ chiếu Passport Cover",
      "Ví tiền xu hình tròn đáng yêu",

      // Nhóm Balo & Túi du lịch
      "Balo thời trang chống nước",
      "Balo Laptop văn phòng",
      "Túi du lịch Duffle cỡ lớn",
      "Túi trống thể thao năng động",
      "Balo mini dạo phố",

      // Nhóm Túi chuyên dụng & Khác
      "Túi Tote vải bạt đi học",
      "Túi đeo bao tử (Belt Bag)",
      "Túi đựng mỹ phẩm du lịch",
      "Túi đựng máy ảnh chống sốc",
      "Túi Canvas thêu tên riêng",

      // Nhóm Túi nam & Unisex
      "Cặp da Briefcase doanh nhân",
      "Túi đeo ngực Sling Bag",
      "Ví ngang nam da hạt",
      "Túi đựng iPad chống va đập",
      "Vali xách tay cabin",
      "Túi lưới đi biển",
      "Balo dây rút nhẹ nhàng",
      "Túi đựng đồ đa năng Organizer",
    ],
    features: [
      // Chất liệu
      { text: "Da bò Epsom nhập khẩu", type: "Chất liệu", price: 1500000 },
      {
        text: "Vải Canvas chống thấm nước",
        type: "Chất liệu",
        price: 250000,
      },
      {
        text: "Da thuần chay (Vegan Leather)",
        type: "Chất liệu",
        price: 650000,
      },
      {
        text: "Lót trong bằng vải lụa mềm",
        type: "Chất liệu",
        price: 120000,
      },
      {
        text: "Da cá sấu dập vân thủ công",
        type: "Chất liệu",
        price: 2200000,
      },

      // Thiết kế
      {
        text: "Thiết kế Minimalist sang trọng",
        type: "Thiết kế",
        price: 450000,
      },
      {
        text: "Cấu trúc đứng form đứng dáng",
        type: "Thiết kế",
        price: 350000,
      },
      { text: "Họa tiết monogram thêu nổi", type: "Thiết kế", price: 550000 },
      {
        text: "Phối màu Color-block hiện đại",
        type: "Thiết kế",
        price: 200000,
      },
      { text: "Quai đeo xích mạ vàng 18K", type: "Thiết kế", price: 850000 },

      // Tiện ích
      { text: "Ngăn chứa Laptop 14 inch", type: "Tiện ích", price: 150000 },
      { text: "Dây đeo có thể tháo rời", type: "Tiện ích", price: 80000 },
      {
        text: "Tích hợp gương trang điểm nhỏ",
        type: "Tiện ích",
        price: 45000,
      },
      {
        text: "Nhiều ngăn phân loại thẻ ATM",
        type: "Tiện ích",
        price: 30000,
      },
      {
        text: "Mở rộng kích thước bằng khóa kéo",
        type: "Tiện ích",
        price: 110000,
      },

      // An toàn
      { text: "Công nghệ chặn sóng RFID", type: "An toàn", price: 180000 },
      { text: "Khóa số mật mã TSA", type: "An toàn", price: 450000 },
      {
        text: "Ngăn bí mật chống trộm sát lưng",
        type: "An toàn",
        price: 95000,
      },
      { text: "Đế đinh kim loại chống trầy", type: "An toàn", price: 55000 },
      { text: "Dây kéo chống rạch bảo mật", type: "An toàn", price: 220000 },

      // Công nghệ
      {
        text: "Tích hợp cổng sạc USB bên ngoài",
        type: "Công nghệ",
        price: 350000,
      },
      {
        text: "Chip định vị tìm kiếm SmartTag",
        type: "Công nghệ",
        price: 750000,
      },
      {
        text: "Đèn LED tự động sáng khi mở túi",
        type: "Công nghệ",
        price: 280000,
      },
      { text: "Vải lọc không khí khử mùi", type: "Công nghệ", price: 450000 },
      {
        text: "Bề mặt phủ Nano chống bám bẩn",
        type: "Công nghệ",
        price: 190000,
      },

      // Phụ kiện
      { text: "Móc khóa gấu bông trang trí", type: "Phụ kiện", price: 35000 },
      { text: "Khăn lụa thắt quai túi", type: "Phụ kiện", price: 65000 },
      { text: "Túi vải Dust-bag bảo quản", type: "Phụ kiện", price: 25000 },
      {
        text: "Dây đeo bản to phong cách Sporty",
        type: "Phụ kiện",
        price: 155000,
      },
      { text: "Bộ vệ sinh da chuyên dụng", type: "Phụ kiện", price: 120000 },
    ],
  },
  "Đồ gia dụng thông minh": {
    id: 115,
    names: [
      // Thiết bị vệ sinh & Làm sạch
      "Robot hút bụi lau nhà Dreame",
      "Thùng rác cảm ứng khử mùi",
      "Máy hút bụi cầm tay không dây",
      "Cây lau nhà điện xoay 360",
      "Máy lọc không khí bù ẩm",
      "Máy làm sạch bằng hơi nước nóng",

      // Thiết bị nhà bếp thông minh
      "Nồi chiên không dầu kết nối Wifi",
      "Máy làm sữa hạt đa năng",
      "Tủ lạnh Side-by-side màn hình cảm ứng",
      "Lò vi sóng inverter thông minh",
      "Máy rửa bát âm tủ AI",
      "Bếp điện từ cảm biến nhiệt",
      "Ấm đun nước điều chỉnh nhiệt độ",

      // Thiết bị phòng tắm & Sức khỏe
      "Bàn chải điện sóng âm Smart",
      "Máy tăm nước cầm tay",
      "Cân sức khỏe phân tích chỉ số cơ thể",
      "Nắp bồn cầu thông minh tự rửa",
      "Máy sấy tóc ion âm bảo vệ tóc",

      // Chiếu sáng & Không gian sống
      "Bóng đèn LED đổi màu 16 triệu màu",
      "Rèm cửa tự động cảm biến ánh sáng",
      "Máy khuếch tán tinh dầu thông minh",
      "Hệ thống loa đa vùng âm trần",
      "Quạt không cánh lọc không khí",

      // An ninh & Điều khiển
      "Khóa cửa vân tay bảo mật đa lớp",
      "Chuông cửa camera đàm thoại 2 chiều",
      "Ổ cắm điện thông minh đo điện năng",
      "Cảm biến chuyển động hồng ngoại",
      "Máy chiếu mini Android tích hợp AI",
      "Màn hình điều khiển trung tâm Smart Hub",
      "Giá phơi đồ thông minh điều khiển từ xa",
    ],
    features: [
      // Chất liệu
      {
        text: "Nhựa ABS kháng khuẩn bề mặt",
        type: "Chất liệu",
        price: 350000,
      },
      {
        text: "Kính cường lực chịu nhiệt 800°C",
        type: "Chất liệu",
        price: 850000,
      },
      {
        text: "Thép không gỉ 304 tiêu chuẩn thực phẩm",
        type: "Chất liệu",
        price: 450000,
      },
      {
        text: "Lõi lọc than hoạt tính gáo dừa",
        type: "Chất liệu",
        price: 250000,
      },
      {
        text: "Hợp kim nhôm đúc nguyên khối",
        type: "Chất liệu",
        price: 1200000,
      },

      // Thiết kế
      {
        text: "Thiết kế tối giản (Scandinavian Style)",
        type: "Thiết kế",
        price: 500000,
      },
      { text: "Màn hình cảm ứng OLED ẩn", type: "Thiết kế", price: 950000 },
      {
        text: "Kiểu dáng âm tủ tiết kiệm diện tích",
        type: "Thiết kế",
        price: 1500000,
      },
      {
        text: "Đèn LED viền đổi màu theo tâm trạng",
        type: "Thiết kế",
        price: 300000,
      },
      {
        text: "Cấu trúc dễ tháo rời vệ sinh",
        type: "Thiết kế",
        price: 150000,
      },

      // Tiện ích
      {
        text: "Tự động làm sạch sau khi sử dụng",
        type: "Tiện ích",
        price: 1200000,
      },
      {
        text: "Lập lịch hoạt động qua điện thoại",
        type: "Tiện ích",
        price: 0,
      },
      {
        text: "Thông báo trạng thái bằng giọng nói",
        type: "Tiện ích",
        price: 450000,
      },
      {
        text: "Khả năng ghi nhớ thói quen người dùng",
        type: "Tiện ích",
        price: 800000,
      },
      {
        text: "Sạc pin nhanh và tự động về dock",
        type: "Tiện ích",
        price: 2000000,
      },

      // An toàn
      {
        text: "Tự ngắt nguồn khi rò rỉ điện",
        type: "An toàn",
        price: 550000,
      },
      {
        text: "Khóa trẻ em (Child Lock) vật lý",
        type: "An toàn",
        price: 100000,
      },
      {
        text: "Cảm biến chống tràn nước tự động",
        type: "An toàn",
        price: 400000,
      },
      { text: "Vỏ bọc cách nhiệt 3 lớp", type: "An toàn", price: 350000 },
      { text: "Cảnh báo quá tải qua ứng dụng", type: "An toàn", price: 0 },

      // Công nghệ
      {
        text: "Điều khiển bằng giọng nói (AI Voice)",
        type: "Công nghệ",
        price: 1500000,
      },
      {
        text: "Kết nối hệ sinh thái Matter/Zigbee",
        type: "Công nghệ",
        price: 750000,
      },
      {
        text: "Cảm biến bụi mịn laser PM2.5",
        type: "Công nghệ",
        price: 1100000,
      },
      {
        text: "Hệ thống sưởi gốm PTC bù nhiệt",
        type: "Công nghệ",
        price: 850000,
      },
      {
        text: "Nhận diện gương mặt bằng AI",
        type: "Công nghệ",
        price: 3500000,
      },

      // Phụ kiện
      { text: "Bộ chổi quét dự phòng", type: "Phụ kiện", price: 180000 },
      {
        text: "Remote điều khiển từ xa hồng ngoại",
        type: "Phụ kiện",
        price: 220000,
      },
      {
        text: "Giá treo tường chịu lực không khoan",
        type: "Phụ kiện",
        price: 125000,
      },
      {
        text: "Dây nguồn bọc dù chống chuột cắn",
        type: "Phụ kiện",
        price: 85000,
      },
      {
        text: "Khăn lau Microfiber chuyên dụng",
        type: "Phụ kiện",
        price: 45000,
      },
    ],
  },
  "Chăm sóc thú cưng": {
    id: 116,
    names: [
      // Nhóm Thực phẩm & Dinh dưỡng
      "Pate cá ngừ và tôm thượng hạng",
      "Hạt dinh dưỡng hỗ trợ tiêu hóa",
      "Bánh thưởng (Treat) sạch răng",
      "Sữa bột chuyên dụng cho chó mèo",
      "Dầu cá hồi dưỡng lông",

      // Nhóm Vệ sinh & Đồ dùng
      "Máy lọc nước tự động tuần hoàn",
      "Nhà vệ sinh cho mèo thông minh",
      "Cát đậu nành hữu cơ",
      "Máy sấy lông thú cưng chuyên dụng",
      "Kéo cắt móng tích hợp đèn LED",
      "Bàn chải lông rụng tự làm sạch",

      // Nhóm Nơi ngủ & Giải trí
      "Ổ đệm hình chuối êm ái",
      "Trụ cào móng sisal 3 tầng",
      "Cây leo (Cat Tree) cao cấp",
      "Hầm chui chơi đùa cho thú cưng",
      "Đồ chơi cá nhảy cảm ứng",

      // Nhóm Dạo phố & Bảo hộ
      "Dây dắt yếm ngực trợ lực",
      "Balo phi hành gia vận chuyển",
      "Lồng vận chuyển chuẩn hàng không",
      "Vòng cổ định vị thông minh",
      "Áo phản quang đi dạo ban đêm",

      // Nhóm Chăm sóc sức khỏe
      "Máy đo hoạt động thú cưng",
      "Bút lấy ráy tai điện tử",
      "Máy tiệt trùng bát ăn bằng UV",
      "Lược chải ve rận điện tử",
      "Cân điện tử mini cho chó mèo",

      // Nhóm Khác
      "Máy cho ăn tự động 6 bữa",
      "Thảm tản nhiệt làm mát mùa hè",
      "Dung dịch vệ sinh tai dịu nhẹ",
      "Khăn ướt kháng khuẩn cho Pet",
    ],
    features: [
      // Chất liệu
      { text: "Silicon y tế mềm mại", type: "Chất liệu", price: 85000 },
      { text: "Vải Oxford chống cào rách", type: "Chất liệu", price: 150000 },
      {
        text: "Gỗ thông tự nhiên không sơn",
        type: "Chất liệu",
        price: 450000,
      },
      { text: "Inox 304 chống rỉ sét", type: "Chất liệu", price: 120000 },
      { text: "Sợi Sisal tự nhiên bền bỉ", type: "Chất liệu", price: 95000 },

      // Thiết kế
      {
        text: "Thiết kế công thái học dễ cầm nắm",
        type: "Thiết kế",
        price: 45000,
      },
      {
        text: "Màu sắc trung tính phù hợp nội thất",
        type: "Thiết kế",
        price: 0,
      },
      { text: "Cấu trúc tổ ong thoáng khí", type: "Thiết kế", price: 65000 },
      {
        text: "Dạng lắp ráp module tiết kiệm diện tích",
        type: "Thiết kế",
        price: 110000,
      },
      { text: "Viền bảo vệ chống văng vãi", type: "Thiết kế", price: 55000 },

      // Tiện ích
      {
        text: "Khả năng gấp gọn khi đi du lịch",
        type: "Tiện ích",
        price: 135000,
      },
      { text: "Bề mặt chống bám lông", type: "Tiện ích", price: 40000 },
      { text: "Tích hợp ngăn chứa túi rác", type: "Tiện ích", price: 25000 },
      {
        text: "Chế độ hẹn giờ cho ăn tự động",
        type: "Tiện ích",
        price: 850000,
      },
      {
        text: "Đế cao su chống trượt tuyệt đối",
        type: "Tiện ích",
        price: 30000,
      },

      // An toàn
      {
        text: "Cảm biến hồng ngoại chống kẹt",
        type: "An toàn",
        price: 450000,
      },
      {
        text: "Nhựa BPA Free an toàn tuyệt đối",
        type: "An toàn",
        price: 150000,
      },
      {
        text: "Khóa chốt ngăn thú cưng tự mở",
        type: "An toàn",
        price: 75000,
      },
      {
        text: "Hệ thống lọc nước 4 tầng khử khuẩn",
        type: "An toàn",
        price: 220000,
      },
      { text: "Vạch phản quang đi đêm", type: "An toàn", price: 35000 },

      // Công nghệ
      {
        text: "Kết nối Wifi điều khiển qua App",
        type: "Công nghệ",
        price: 1200000,
      },
      {
        text: "Theo dõi lượng calo tiêu thụ",
        type: "Công nghệ",
        price: 550000,
      },
      {
        text: "Khử mùi bằng Ion âm và Ozone",
        type: "Công nghệ",
        price: 650000,
      },
      {
        text: "Camera Full HD quan sát từ xa",
        type: "Công nghệ",
        price: 950000,
      },
      {
        text: "Định vị GPS thời gian thực",
        type: "Công nghệ",
        price: 1500000,
      },

      // Phụ kiện
      { text: "Tặng kèm bộ vệ sinh chuyên dụng", type: "Phụ kiện", price: 0 },
      { text: "Dây sạc từ tính thông minh", type: "Phụ kiện", price: 85000 },
      { text: "Gói bảo hành vàng 12 tháng", type: "Phụ kiện", price: 200000 },
      { text: "Thảm lót chống thấm đi kèm", type: "Phụ kiện", price: 45000 },
      {
        text: "Pin dự phòng khử long dung lượng cao",
        type: "Phụ kiện",
        price: 350000,
      },
    ],
  },
  "Thiết bị y tế gia đình": {
    id: 117,
    names: [
      // Nhóm Theo dõi chỉ số sinh tồn
      "Máy đo huyết áp bắp tay Omron",
      "Nhiệt kế hồng ngoại đo trán",
      "Máy đo nồng độ oxy SpO2",
      "Máy đo đường huyết cầm tay",
      "Cân sức khỏe điện tử phân tích mỡ",
      "Máy đo nhịp tim đeo cổ tay",

      // Nhóm Hỗ trợ hô hấp & Điều trị
      "Máy xông khí dung (Máy xông mũi họng)",
      "Máy lọc không khí y tế mini",
      "Máy tạo oxy tại nhà 5 lít/phút",
      "Dụng cụ tập thở phục hồi chức năng",
      "Máy hút dịch mũi cho trẻ em",

      // Nhóm Chăm sóc vật lý trị liệu
      "Máy massage xung điện trị liệu",
      "Đèn hồng ngoại giảm đau cơ khớp",
      "Máy bóp chân áp lực hơi",
      "Gối massage cổ vai gáy hồng ngoại",
      "Bồn ngâm chân massage sủi bọt",

      // Nhóm Thiết bị sơ cứu & Tiện ích
      "Bộ túi sơ cứu y tế (First Aid Kit)",
      "Hộp đựng thuốc thông minh hẹn giờ",
      "Máy tiệt trùng bình sữa bằng tia UV",
      "Nhiệt kế bồn tắm cho bé",
      "Máy đo độ ẩm và nhiệt độ phòng",

      // Nhóm Thiết bị hỗ trợ vận động
      "Gậy tập đi 4 chân hợp kim",
      "Khung tập đi có bánh xe",
      "Đai lưng hỗ trợ cột sống",
      "Nẹp bảo vệ khớp gối chuyên sâu",

      // Nhóm Khác
      "Máy kiểm tra chất lượng nước",
      "Dụng cụ rửa mũi xoang chuyên dụng",
      "Đai đeo bụng giảm mỡ bằng xung điện",
      "Nhiệt kế điện tử đầu mềm",
      "Máy soi tai tích hợp camera",
    ],
    features: [
      // Chất liệu
      {
        text: "Nhựa y tế kháng khuẩn cao cấp",
        type: "Chất liệu",
        price: 250000,
      },
      {
        text: "Đầu dò bằng vàng chống dị ứng",
        type: "Chất liệu",
        price: 450000,
      },
      {
        text: "Vải quấn mềm không chứa Latex",
        type: "Chất liệu",
        price: 120000,
      },
      {
        text: "Màn hình kính cường lực chống trầy",
        type: "Chất liệu",
        price: 350000,
      },
      {
        text: "Thép không gỉ dùng trong phẫu thuật",
        type: "Chất liệu",
        price: 180000,
      },

      // Thiết kế
      {
        text: "Màn hình LCD cỡ lớn có đèn nền",
        type: "Thiết kế",
        price: 150000,
      },
      {
        text: "Kiểu dáng cầm tay nhỏ gọn (Pocket size)",
        type: "Thiết kế",
        price: 85000,
      },
      {
        text: "Nút bấm nổi hỗ trợ người khiếm thị",
        type: "Thiết kế",
        price: 50000,
      },
      {
        text: "Thiết kế không dây tiện dụng",
        type: "Thiết kế",
        price: 300000,
      },
      {
        text: "Dây đeo cổ tay tùy chỉnh linh hoạt",
        type: "Thiết kế",
        price: 45000,
      },

      // Tiện ích
      {
        text: "Bộ nhớ lưu trữ 99 lần đo gần nhất",
        type: "Tiện ích",
        price: 110000,
      },
      {
        text: "Cảnh báo pin yếu trên màn hình",
        type: "Tiện ích",
        price: 20000,
      },
      { text: "Tự động tắt nguồn sau 30 giây", type: "Tiện ích", price: 0 },
      {
        text: "Chế độ đo dành cho 2 người dùng",
        type: "Tiện ích",
        price: 155000,
      },
      {
        text: "Hỗ trợ cổng sạc nhanh Type-C",
        type: "Tiện ích",
        price: 95000,
      },

      // An toàn
      { text: "Đạt chuẩn FDA và CE quốc tế", type: "An toàn", price: 500000 },
      {
        text: "Cảnh báo cử động khi đang đo",
        type: "An toàn",
        price: 135000,
      },
      {
        text: "Tự ngắt khi áp suất bao quấn quá cao",
        type: "An toàn",
        price: 220000,
      },
      {
        text: "Chế độ đo khách (Guest) không lưu dữ liệu",
        type: "An toàn",
        price: 45000,
      },
      {
        text: "Vật liệu chống cháy nổ tiêu chuẩn",
        type: "An toàn",
        price: 300000,
      },

      // Công nghệ
      {
        text: "Công nghệ đo Oscillometric chính xác",
        type: "Công nghệ",
        price: 650000,
      },
      {
        text: "Kết nối Bluetooth đồng bộ App điện thoại",
        type: "Công nghệ",
        price: 850000,
      },
      {
        text: "Cảm biến hồng ngoại không chạm",
        type: "Công nghệ",
        price: 400000,
      },
      {
        text: "AI phân tích kết quả đo sức khỏe",
        type: "Công nghệ",
        price: 1200000,
      },
      {
        text: "Phát giọng nói thông báo kết quả",
        type: "Công nghệ",
        price: 280000,
      },

      // Phụ kiện
      { text: "Hộp nhựa bảo quản chống sốc", type: "Phụ kiện", price: 75000 },
      {
        text: "Bộ chuyển đổi nguồn AC Adaptor",
        type: "Phụ kiện",
        price: 210000,
      },
      {
        text: "Pin sạc dung lượng cao đi kèm",
        type: "Phụ kiện",
        price: 150000,
      },
      {
        text: "Sách hướng dẫn sử dụng tiếng Việt",
        type: "Phụ kiện",
        price: 0,
      },
      {
        text: "Que thử đường huyết đi kèm (10 que)",
        type: "Phụ kiện",
        price: 125000,
      },
    ],
  },
  "Dụng cụ làm vườn": {
    id: 118,
    names: [
      // Nhóm Dụng cụ cầm tay
      "Kéo cắt cành trợ lực",
      "Xẻng bứng cây inox",
      "Cào đất 3 răng mini",
      "Bay làm vườn cầm tay",
      "Cuốc bàn đa năng",
      "Dao tỉa cây chuyên dụng",

      // Nhóm Tưới cây & Chăm sóc
      "Bình tưới cây 5 lít vòi sen",
      "Máy phun sương tự động",
      "Ống dây dẫn nước chống xoắn",
      "Vòi xịt áp lực 8 chế độ",
      "Bình xịt áp suất đeo vai",

      // Nhóm Thiết bị điện & Công nghệ
      "Máy cắt cỏ dùng pin Lithium",
      "Máy tỉa hàng rào chạy điện",
      "Máy thổi lá đa năng",
      "Bộ cảm biến pH và độ ẩm đất",
      "Máy gieo hạt tự động",

      // Nhóm Lưu trữ & Trưng bày
      "Kệ đứng để chậu cây nhiều tầng",
      "Xe đẩy dụng cụ 2 bánh",
      "Chậu cây tự dưỡng thông minh",
      "Giàn leo gỗ cho cây dây leo",
      "Nhà kính mini di động",

      // Nhóm Vật tư & Bảo hộ
      "Găng tay làm vườn chống gai",
      "Ủng cao su đi vườn chuyên dụng",
      "Bộ tạp dề làm vườn nhiều ngăn",
      "Hạt giống hoa hồng leo",
      "Phân bò hữu cơ vi sinh",
      "Đất sạch đóng bao dinh dưỡng",

      // Nhóm Khác
      "Cưa tay gấp gọn",
      "Kìm bấm cành bonsai",
      "Dụng cụ đào lỗ trồng cây",
    ],
    features: [
      // Chất liệu
      { text: "Thép carbon chống rỉ sét", type: "Chất liệu", price: 150000 },
      { text: "Hợp kim nhôm siêu nhẹ", type: "Chất liệu", price: 250000 },
      { text: "Gỗ sồi cầm tay chắc chắn", type: "Chất liệu", price: 85000 },
      { text: "Nhựa HDPE chịu tia UV", type: "Chất liệu", price: 120000 },
      { text: "Sợi thủy tinh cường lực", type: "Chất liệu", price: 350000 },

      // Thiết kế
      { text: "Cán cầm Ergonomic chống mỏi", type: "Thiết kế", price: 45000 },
      {
        text: "Lưỡi cắt hình mỏ chim sắc bén",
        type: "Thiết kế",
        price: 75000,
      },
      {
        text: "Thiết kế xếp chồng tiết kiệm kho",
        type: "Thiết kế",
        price: 20000,
      },
      { text: "Màu sắc nổi bật dễ tìm kiếm", type: "Thiết kế", price: 10000 },
      { text: "Cấu trúc trợ lực bánh răng", type: "Thiết kế", price: 180000 },

      // Tiện ích
      { text: "Khả năng thu gọn chiều dài", type: "Tiện ích", price: 95000 },
      { text: "Tích hợp vạch đo độ sâu đất", type: "Tiện ích", price: 15000 },
      { text: "Chế độ phun sương đa năng", type: "Tiện ích", price: 35000 },
      { text: "Khay chứa nước tự dưỡng", type: "Tiện ích", price: 110000 },
      {
        text: "Bánh xe di chuyển linh hoạt",
        type: "Tiện ích",
        price: 250000,
      },

      // An toàn
      { text: "Khóa chốt bảo vệ lưỡi cắt", type: "An toàn", price: 30000 },
      { text: "Tay cầm chống trượt cao su", type: "An toàn", price: 25000 },
      { text: "Găng tay có móng vuốt bảo vệ", type: "An toàn", price: 45000 },
      {
        text: "Mũ bảo hiểm tích hợp kính che",
        type: "An toàn",
        price: 350000,
      },
      {
        text: "Dây đeo trợ lực giảm áp cột sống",
        type: "An toàn",
        price: 155000,
      },

      // Công nghệ
      {
        text: "Cảm biến độ ẩm đất thông minh",
        type: "Công nghệ",
        price: 450000,
      },
      {
        text: "Hệ thống tưới nhỏ giọt tự động",
        type: "Công nghệ",
        price: 850000,
      },
      {
        text: "Đèn LED quang phổ hỗ trợ cây",
        type: "Công nghệ",
        price: 550000,
      },
      {
        text: "Kết nối Wifi điều khiển qua App",
        type: "Công nghệ",
        price: 1200000,
      },
      {
        text: "Sạc năng lượng mặt trời tích hợp",
        type: "Công nghệ",
        price: 650000,
      },

      // Phụ kiện
      {
        text: "Bộ lưỡi cắt thay thế dự phòng",
        type: "Phụ kiện",
        price: 120000,
      },
      { text: "Túi vải Canvas đựng dụng cụ", type: "Phụ kiện", price: 95000 },
      { text: "Đầu vòi thay đổi kiểu phun", type: "Phụ kiện", price: 45000 },
      { text: "Dây buộc cây chuyên dụng", type: "Phụ kiện", price: 15000 },
      {
        text: "Dung dịch vệ sinh và bôi trơn",
        type: "Phụ kiện",
        price: 55000,
      },
    ],
  },
};

// dataMap = {
//   ...dataMap,
//   "Phụ kiện du lịch": {
//     id: 119,
//     names: ["Gối cổ chữ U", "Gậy chụp ảnh", "Bình nước giữ nhiệt"],
//     features: [
//       {
//         text: "Cao su non Memory Foam nhớ hình dạng",
//         type: "Chất liệu",
//         price: "185.000đ",
//       },
//       {
//         text: "Inox 316 y tế hai lớp cách nhiệt",
//         type: "Chất liệu",
//         price: "320.000đ",
//       },
//       {
//         text: "Giữ nóng 12h và giữ lạnh lên đến 24h",
//         type: "Thông số",
//         price: "45.000đ",
//       },
//       {
//         text: "Remote Bluetooth kết nối từ xa 10m",
//         type: "Công nghệ",
//         price: "95.000đ",
//       },
//       {
//         text: "Thiết kế gấp gọn bỏ túi tiện dụng",
//         type: "Tiện ích",
//         price: "30.000đ",
//       },
//       {
//         text: "Vải lót tencel thoáng khí, chống mồ hôi",
//         type: "Chất liệu",
//         price: "60.000đ",
//       },
//       {
//         text: "Cân điện tử tích hợp trên quai vali",
//         type: "Công nghệ",
//         price: "150.000đ",
//       },
//       {
//         text: "Ổ cắm điện đa năng toàn cầu",
//         type: "Tiện ích",
//         price: "210.000đ",
//       },
//     ],
//   },
//   "Nhạc cụ": {
//     id: 120,
//     names: ["Đàn Ukulele", "Sáo trúc", "Trống điện tử"],
//     features: [
//       {
//         text: "Gỗ Mahogany nguyên tấm chọn lọc",
//         type: "Chất liệu",
//         price: "490.000đ",
//       },
//       {
//         text: "Âm thanh trong trẻo, độ vang cao",
//         type: "Chất lượng",
//         price: "0đ",
//       }, // Tính năng đặc thù
//       {
//         text: "Khóa đàn đúc Chrome chống rỉ",
//         type: "Phụ kiện",
//         price: "85.000đ",
//       },
//       {
//         text: "Dây đàn Aquila chính hãng từ Ý",
//         type: "Linh kiện",
//         price: "120.000đ",
//       },
//       {
//         text: "Sơn bóng gương Mirror Finish bảo vệ",
//         type: "Hoàn thiện",
//         price: "75.000đ",
//       },
//       {
//         text: "Phím bấm cảm ứng lực nhạy bén",
//         type: "Công nghệ",
//         price: "350.000đ",
//       },
//       {
//         text: "Tặng kèm bao vải Canvas chống sốc",
//         type: "Phụ kiện",
//         price: "130.000đ",
//       },
//       {
//         text: "Kết nối cổng MIDI ra máy tính",
//         type: "Công nghệ",
//         price: "190.000đ",
//       },
//     ],
//   },
//   "Thực phẩm chức năng": {
//     id: 121,
//     names: ["Vitamin tổng hợp", "Bột Protein", "Omega-3 dầu cá"],
//     features: [
//       {
//         text: "Chiết xuất thảo dược tự nhiên 100%",
//         type: "Thành phần",
//         price: "380.000đ",
//       },
//       {
//         text: "Sản xuất dây chuyền đạt chuẩn GMP",
//         type: "An toàn",
//         price: "0đ",
//       },
//       {
//         text: "Hỗ trợ tăng sức đề kháng và miễn dịch",
//         type: "Công dụng",
//         price: "40.000đ",
//       },
//       {
//         text: "Công nghệ bọc phân tử dễ hấp thu",
//         type: "Công nghệ",
//         price: "145.000đ",
//       },
//       {
//         text: "Kiểm định không tác dụng phụ",
//         type: "An toàn",
//         price: "20.000đ",
//       },
//       {
//         text: "Hương vị trái cây rừng dễ uống",
//         type: "Trải nghiệm",
//         price: "35.000đ",
//       },
//       {
//         text: "Bổ sung lợi khuẩn Probiotics",
//         type: "Thành phần",
//         price: "120.000đ",
//       },
//       {
//         text: "Lọ đựng thủy tinh màu hổ phách bảo quản",
//         type: "Phụ kiện",
//         price: "55.000đ",
//       },
//     ],
//   },
//   "Phụ kiện ô tô": {
//     id: 122,
//     names: ["Máy bơm lốp mini", "Tẩu sạc nhanh", "Bọc vô lăng da"],
//     features: [
//       {
//         text: "Áp suất bơm cực đại 150 PSI",
//         type: "Thông số",
//         price: "450.000đ",
//       },
//       {
//         text: "Màn hình OLED hiển thị áp suất thực",
//         type: "Công nghệ",
//         price: "135.000đ",
//       },
//       {
//         text: "Chất liệu da bò Nappa thật cao cấp",
//         type: "Chất liệu",
//         price: "380.000đ",
//       },
//       {
//         text: "Vân kim cương chống trượt tay lái",
//         type: "Thiết kế",
//         price: "65.000đ",
//       },
//       {
//         text: "Đèn LED cứu hộ đa chế độ SOS",
//         type: "Tiện ích",
//         price: "45.000đ",
//       },
//       {
//         text: "Chip bảo vệ mạch điện thông minh",
//         type: "An toàn",
//         price: "110.000đ",
//       },
//       {
//         text: "Cáp sạc lò xo bọc thép siêu bền",
//         type: "Chất liệu",
//         price: "95.000đ",
//       },
//       {
//         text: "Hỗ trợ chuẩn sạc nhanh PD 65W",
//         type: "Công nghệ",
//         price: "240.000đ",
//       },
//     ],
//   },
//   "Đồng hồ": {
//     id: 123,
//     names: ["Đồng hồ thông minh", "Đồng hồ cơ nam", "Đồng hồ treo tường"],
//     features: [
//       {
//         text: "Kính Sapphire chống trầy xước tuyệt đối",
//         type: "Chất liệu",
//         price: "420.000đ",
//       },
//       {
//         text: "Chống nước tiêu chuẩn 5ATM (50m)",
//         type: "An toàn",
//         price: "150.000đ",
//       },
//       {
//         text: "Cảm biến đo SpO2 và nhịp tim liên tục",
//         type: "Công nghệ",
//         price: "310.000đ",
//       },
//       {
//         text: "Bộ máy Quartz/Automatic từ Nhật Bản",
//         type: "Linh kiện",
//         price: "480.000đ",
//       },
//       {
//         text: "Dây thép đúc không gỉ 316L",
//         type: "Chất liệu",
//         price: "220.000đ",
//       },
//       {
//         text: "Kim dạ quang Super-Luminova",
//         type: "Tiện ích",
//         price: "85.000đ",
//       },
//       {
//         text: "Màn hình AMOLED độ phân giải cao",
//         type: "Công nghệ",
//         price: "350.000đ",
//       },
//       {
//         text: "Vỏ mạ PVD bền màu theo thời gian",
//         type: "Gia công",
//         price: "115.000đ",
//       },
//     ],
//   },
//   "Phụ kiện tóc": {
//     id: 124,
//     names: ["Kẹp tóc càng cua", "Máy uốn tóc xoăn", "Lược gỗ sưa"],
//     features: [
//       {
//         text: "Lớp mạ vàng/bạc bền màu không bong",
//         type: "Gia công",
//         price: "75.000đ",
//       },
//       {
//         text: "Thanh nhiệt phủ gốm Ceramic bảo vệ",
//         type: "Chất liệu",
//         price: "320.000đ",
//       },
//       {
//         text: "Công nghệ làm nóng nhanh PTC 30 giây",
//         type: "Công nghệ",
//         price: "120.000đ",
//       },
//       {
//         text: "Răng lược massage gỗ sưa tự nhiên",
//         type: "Chất liệu",
//         price: "450.000đ",
//       },
//       {
//         text: "Ion âm giảm tĩnh điện và khô xơ",
//         type: "Công nghệ",
//         price: "155.000đ",
//       },
//       {
//         text: "5 mức nhiệt độ tùy chỉnh thông minh",
//         type: "Thông số",
//         price: "90.000đ",
//       },
//       {
//         text: "Thiết kế xoay dây 360 độ chống rối",
//         type: "Thiết kế",
//         price: "40.000đ",
//       },
//       {
//         text: "Đính đá Swarovski thủ công",
//         type: "Thẩm mỹ",
//         price: "280.000đ",
//       },
//     ],
//   },
//   "Dụng cụ vệ sinh": {
//     id: 125,
//     names: [
//       "Cây lau nhà tự vắt",
//       "Máy hút bụi cầm tay",
//       "Nước lau sàn hữu cơ",
//     ],
//     features: [
//       {
//         text: "Khớp xoay 360 độ Ergo-Slide linh hoạt",
//         type: "Thiết kế",
//         price: "110.000đ",
//       },
//       {
//         text: "Bông lau vi sợi Microfiber thấm hút 7x",
//         type: "Chất liệu",
//         price: "35.000đ",
//       },
//       {
//         text: "Tinh dầu quế/sả chanh đuổi côn trùng",
//         type: "Thành phần",
//         price: "85.000đ",
//       },
//       {
//         text: "Động cơ lốc xoáy Cyclonic mạnh mẽ",
//         type: "Công nghệ",
//         price: "490.000đ",
//       },
//       {
//         text: "Pin Lithium không dây dùng 45 phút",
//         type: "Linh kiện",
//         price: "260.000đ",
//       },
//       {
//         text: "Thành phần Enzyme hữu cơ an toàn cho bé",
//         type: "An toàn",
//         price: "145.000đ",
//       },
//       {
//         text: "Thùng chứa nhựa PP chịu lực chống vỡ",
//         type: "Chất liệu",
//         price: "190.000đ",
//       },
//       {
//         text: "Màng lọc bụi mịn HEPA có thể giặt",
//         type: "Phụ kiện",
//         price: "55.000đ",
//       },
//     ],
//   },
// };

// dataMap = {
//   ...dataMap,
//   "Đồ dùng dã ngoại": {
//     id: 126,
//     names: ["Lều tự bung", "Bàn ghế xếp gọn", "Bếp gas mini"],
//     features: [
//       {
//         text: "Khung sợi thủy tinh dẻo dai High-Flex",
//         type: "Chất liệu",
//         price: "450.000đ",
//       },
//       {
//         text: "Vải Oxford 210D chống tia UV SPF50+",
//         type: "Chất liệu",
//         price: "280.000đ",
//       },
//       {
//         text: "Cơ chế khớp khóa xếp gọn trong 30 giây",
//         type: "Tiện ích",
//         price: "95.000đ",
//       },
//       {
//         text: "Hợp kim nhôm 7075 siêu nhẹ",
//         type: "Chất liệu",
//         price: "320.000đ",
//       },
//       {
//         text: "Chịu tải trọng tĩnh lên tới 100kg",
//         type: "Thông số",
//         price: "150.000đ",
//       },
//       {
//         text: "Thiết kế khí động học chống gió lùa",
//         type: "Thiết kế",
//         price: "110.000đ",
//       },
//       {
//         text: "Lớp phủ bạc cách nhiệt bên trong",
//         type: "Công nghệ",
//         price: "75.000đ",
//       },
//       {
//         text: "Đầu đốt đồng nguyên chất tiết kiệm gas",
//         type: "Linh kiện",
//         price: "185.000đ",
//       },
//     ],
//   },
//   "Thiết bị chơi game": {
//     id: 127,
//     names: ["Bàn phím cơ", "Chuột Gaming", "Tay cầm chơi game"],
//     features: [
//       {
//         text: "Switch cơ học Cherry MX độ bền 50 triệu lần",
//         type: "Linh kiện",
//         price: "490.000đ",
//       },
//       {
//         text: "Hệ thống LED RGB 16.8 triệu màu Prism",
//         type: "Thẩm mỹ",
//         price: "125.000đ",
//       },
//       {
//         text: "Mắt đọc quang học Hero 25K chính xác",
//         type: "Công nghệ",
//         price: "350.000đ",
//       },
//       {
//         text: "Tốc độ phản hồi Ultra-fast 1ms",
//         type: "Thông số",
//         price: "90.000đ",
//       },
//       {
//         text: "Vỏ nhựa PBT Doubleshot chống bóng nhám",
//         type: "Chất liệu",
//         price: "140.000đ",
//       },
//       {
//         text: "Thiết kế công thái học giảm mỏi cổ tay",
//         type: "Thiết kế",
//         price: "80.000đ",
//       },
//       {
//         text: "Tương thích đa nền tảng PC/Console/Mobile",
//         type: "Tiện ích",
//         price: "45.000đ",
//       },
//       {
//         text: "Tính năng Macro gán phím tùy chỉnh",
//         type: "Phần mềm",
//         price: "60.000đ",
//       },
//     ],
//   },
//   "Dụng cụ vẽ & Mỹ thuật": {
//     id: 128,
//     names: ["Màu nước dạng nén", "Bộ cọ vẽ chuyên nghiệp", "Bảng vẽ điện tử"],
//     features: [
//       {
//         text: "Sắc tố màu Artist-grade đậm đặc",
//         type: "Chất liệu",
//         price: "380.000đ",
//       },
//       {
//         text: "Lông cọ lửng Siberia mềm không rụng",
//         type: "Chất liệu",
//         price: "260.000đ",
//       },
//       {
//         text: "Cảm ứng lực nhấn 8192 mức siêu nhạy",
//         type: "Công nghệ",
//         price: "495.000đ",
//       },
//       {
//         text: "Giấy ép lạnh định lượng cao 300gsm",
//         type: "Thông số",
//         price: "120.000đ",
//       },
//       {
//         text: "Thành phần an toàn không độc hại ASTM D-4236",
//         type: "An toàn",
//         price: "55.000đ",
//       },
//       {
//         text: "Công nghệ khô nhanh và bền màu vĩnh cửu",
//         type: "Công nghệ",
//         price: "145.000đ",
//       },
//       {
//         text: "Bút vẽ không cần pin (Battery-free)",
//         type: "Tiện ích",
//         price: "210.000đ",
//       },
//       {
//         text: "Bảng điều khiển 8 phím tắt tùy biến",
//         type: "Tính năng",
//         price: "95.000đ",
//       },
//     ],
//   },
//   "Phụ kiện thú cưng": {
//     id: 129,
//     names: ["Vòng cổ định vị", "Balo phi hành gia", "Máy cho ăn tự động"],
//     features: [
//       {
//         text: "Kết nối GPS theo dõi thời gian thực 4G",
//         type: "Công nghệ",
//         price: "420.000đ",
//       },
//       {
//         text: "Mặt kính Polycarbonate chống trầy quan sát",
//         type: "Chất liệu",
//         price: "115.000đ",
//       },
//       {
//         text: "Hệ thống hẹn giờ ăn thông minh qua App",
//         type: "Công nghệ",
//         price: "350.000đ",
//       },
//       {
//         text: "Chất liệu nhựa thực phẩm ABS BPA-Free",
//         type: "An toàn",
//         price: "90.000đ",
//       },
//       {
//         text: "Dây đeo thoát nhiệt tổ ong Air-flow",
//         type: "Thiết kế",
//         price: "65.000đ",
//       },
//       {
//         text: "Pin Lithium chờ lên tới 7 ngày liên tục",
//         type: "Thông số",
//         price: "180.000đ",
//       },
//       {
//         text: "Loa đàm thoại hai chiều gọi thú cưng",
//         type: "Tiện ích",
//         price: "135.000đ",
//       },
//       {
//         text: "Cảm biến trọng lượng báo lượng thức ăn",
//         type: "Công nghệ",
//         price: "225.000đ",
//       },
//     ],
//   },
//   "Đồ dùng mẹ và bé": {
//     id: 130,
//     names: [
//       "Máy hút sữa điện đôi",
//       "Máy tiệt trùng bình sữa",
//       "Gối chữ U cho bé",
//     ],
//     features: [
//       {
//         text: "Công nghệ hút mô phỏng nhịp bú 3 giai đoạn",
//         type: "Công nghệ",
//         price: "480.000đ",
//       },
//       {
//         text: "Tiệt trùng hơi nước kết hợp tia UV-C 360",
//         type: "An toàn",
//         price: "390.000đ",
//       },
//       {
//         text: "Phễu Silicon Comfort-Fit mềm mại",
//         type: "Chất liệu",
//         price: "125.000đ",
//       },
//       {
//         text: "Vải bọc Cotton Organic 100% sợi tre",
//         type: "Chất liệu",
//         price: "155.000đ",
//       },
//       {
//         text: "Động cơ vận hành êm ái dưới 45dB",
//         type: "Thông số",
//         price: "80.000đ",
//       },
//       {
//         text: "Hệ thống sấy khô tuần hoàn tránh vi khuẩn",
//         type: "Công nghệ",
//         price: "210.000đ",
//       },
//       {
//         text: "Màn hình cảm ứng hiển thị thời gian thực",
//         type: "Giao diện",
//         price: "95.000đ",
//       },
//       {
//         text: "Thiết kế chống chảy ngược sữa thông minh",
//         type: "Thiết kế",
//         price: "70.000đ",
//       },
//     ],
//   },
//   "Thiết bị smarthome": {
//     id: 131,
//     names: ["Khóa cửa vân tay", "Chuông cửa có hình", "Ổ cắm thông minh"],
//     features: [
//       {
//         text: "Nhận diện vân tay sinh trắc học 0.5s",
//         type: "Công nghệ",
//         price: "480.000đ",
//       },
//       {
//         text: "Camera cảm biến Sony Full HD 1080p",
//         type: "Linh kiện",
//         price: "350.000đ",
//       },
//       {
//         text: "Đàm thoại 2 chiều lọc nhiễu AI",
//         type: "Tiện ích",
//         price: "120.000đ",
//       },
//       {
//         text: "Hẹn giờ bật tắt lập lịch tự động",
//         type: "Công nghệ",
//         price: "45.000đ",
//       },
//       {
//         text: "Cảnh báo đột nhập thời gian thực qua App",
//         type: "An toàn",
//         price: "95.000đ",
//       },
//       {
//         text: "Chống nước bụi tiêu chuẩn IP65",
//         type: "Thông số",
//         price: "150.000đ",
//       },
//       {
//         text: "Kết nối hệ sinh thái Apple HomeKit/Google",
//         type: "Công nghệ",
//         price: "210.000đ",
//       },
//       {
//         text: "Vỏ hợp kim nhôm hàng không nguyên khối",
//         type: "Chất liệu",
//         price: "430.000đ",
//       },
//     ],
//   },
//   "Quà tặng & Lưu niệm": {
//     id: 132,
//     names: ["Hộp nhạc bằng gỗ", "Quả cầu tuyết", "Nến thơm tinh dầu"],
//     features: [
//       {
//         text: "Gỗ sồi đỏ Bắc Mỹ tự nhiên cao cấp",
//         type: "Chất liệu",
//         price: "320.000đ",
//       },
//       {
//         text: "Bộ cơ lên dây cót Sankyo Nhật Bản",
//         type: "Linh kiện",
//         price: "185.000đ",
//       },
//       {
//         text: "Sáp đậu nành thiên nhiên không khói",
//         type: "Chất liệu",
//         price: "95.000đ",
//       },
//       {
//         text: "Mùi hương gỗ đàn hương và cỏ Vetiver",
//         type: "Thẩm mỹ",
//         price: "140.000đ",
//       },
//       {
//         text: "Gia công thủ công khảm trai tỉ mỉ",
//         type: "Gia công",
//         price: "450.000đ",
//       },
//       {
//         text: "Thiết kế nghệ thuật phong cách Retro",
//         type: "Thiết kế",
//         price: "110.000đ",
//       },
//       {
//         text: "Đèn LED đổi màu hiệu ứng cực quang",
//         type: "Công nghệ",
//         price: "75.000đ",
//       },
//       {
//         text: "Hộp quà cứng cáp kèm thiệp viết tay",
//         type: "Phụ kiện",
//         price: "35.000đ",
//       },
//     ],
//   },
//   "Dụng cụ sửa chữa": {
//     id: 133,
//     names: ["Máy khoan pin", "Bộ tua vít đa năng", "Thước cuộn thép"],
//     features: [
//       {
//         text: "Động cơ Brushless không chổi than",
//         type: "Công nghệ",
//         price: "495.000đ",
//       },
//       {
//         text: "Pin Lithium-ion 21V dung lượng 4000mAh",
//         type: "Linh kiện",
//         price: "350.000đ",
//       },
//       {
//         text: "Đầu vít thép S2 độ cứng 60HRC",
//         type: "Chất liệu",
//         price: "120.000đ",
//       },
//       {
//         text: "Đèn LED hỗ trợ làm việc góc tối",
//         type: "Tiện ích",
//         price: "30.000đ",
//       },
//       {
//         text: "Vỏ nhựa ABS chịu lực chống va đập",
//         type: "Chất liệu",
//         price: "85.000đ",
//       },
//       {
//         text: "Lực vặn Momen xoắn cực đại 45Nm",
//         type: "Thông số",
//         price: "180.000đ",
//       },
//       {
//         text: "Thước cuộn thép phủ Nylon chống trầy",
//         type: "Chất liệu",
//         price: "55.000đ",
//       },
//       {
//         text: "Bộ đầu khẩu mạ Crom-Vanadium",
//         type: "Phụ kiện",
//         price: "215.000đ",
//       },
//     ],
//   },
//   "Đồ dùng phòng tắm": {
//     id: 134,
//     names: ["Thảm đá siêu thấm", "Vòi hoa sen tăng áp", "Kệ góc dán tường"],
//     features: [
//       {
//         text: "Thảm đá Diatomite siêu thấm hút",
//         type: "Chất liệu",
//         price: "190.000đ",
//       },
//       {
//         text: "Bề mặt tự động khô nhanh sau 10s",
//         type: "Công nghệ",
//         price: "45.000đ",
//       },
//       {
//         text: "Lọc nước hạt ion khử Clo dư",
//         type: "Công nghệ",
//         price: "85.000đ",
//       },
//       {
//         text: "Keo dán cường lực chịu tải 10kg",
//         type: "Tiện ích",
//         price: "35.000đ",
//       },
//       {
//         text: "Inox 304 điện hóa không han gỉ",
//         type: "Chất liệu",
//         price: "240.000đ",
//       },
//       {
//         text: "Mặt sen phun lỗ Nano tăng áp 300%",
//         type: "Thiết kế",
//         price: "115.000đ",
//       },
//       {
//         text: "Đầu massage Silicon mềm mại",
//         type: "Thiết kế",
//         price: "60.000đ",
//       },
//       {
//         text: "Đèn LED hiển thị nhiệt độ nước",
//         type: "Công nghệ",
//         price: "320.000đ",
//       },
//     ],
//   },
//   "Thời trang bé trai & bé gái": {
//     id: 135,
//     names: [
//       "Áo thun Cotton organic",
//       "Áo khoác gió lót nỉ",
//       "Bộ đồ thun lạnh",
//     ],
//     features: [
//       {
//         text: "Chất liệu Cotton hữu cơ đạt chuẩn GOTS",
//         type: "Chất liệu",
//         price: "220.000đ",
//       },
//       {
//         text: "An toàn Hypoallergenic cho da nhạy cảm",
//         type: "An toàn",
//         price: "0đ",
//       },
//       {
//         text: "Sợi co giãn 4 chiều Lycra linh hoạt",
//         type: "Chất liệu",
//         price: "75.000đ",
//       },
//       {
//         text: "Công nghệ in lụa gốc nước bền màu",
//         type: "Công nghệ",
//         price: "45.000đ",
//       },
//       {
//         text: "Khóa kéo bọc lớp bảo vệ chống kẹp da",
//         type: "Thiết kế",
//         price: "35.000đ",
//       },
//       {
//         text: "Kết cấu vải thoáng khí kháng khuẩn",
//         type: "Công nghệ",
//         price: "90.000đ",
//       },
//       {
//         text: "Nút bấm bấm đồng không chì (Lead-free)",
//         type: "Phụ kiện",
//         price: "25.000đ",
//       },
//       {
//         text: "Lớp lót nỉ cào siêu ấm và nhẹ",
//         type: "Chất liệu",
//         price: "165.000đ",
//       },
//     ],
//   },
// };

const generateProductsXXX = (count, dbFileName, filePath) => {
  console.log("👽 Start create Products DB...");
  const categories = Object.keys(dataMap);
  const list_products = [];
  const list_seenID = []; // Lưu { cateIdx, nameIdx, featIdx } để tránh trùng tên hoàn toàn

  for (let i = 1; i <= count; i++) {
    const now = dt.getUTCNowWithFormat("yyyyMMddhhmmss");

    // 1. Chọn Category ngẫu nhiên
    const cateIdx = Math.floor(Math.random() * categories.length);
    const cateName = categories[cateIdx];
    const source = dataMap[cateName];

    let nameIdx, featIdx, isDuplicate;
    let attempts = 0;

    // 2. Tìm cặp Name + Feature chưa từng xuất hiện (giới hạn 50 lần thử để tránh vòng lặp vô tận)
    do {
      nameIdx = Math.floor(Math.random() * source.names.length);
      featIdx = Math.floor(Math.random() * source.features.length);

      isDuplicate = list_seenID.some(
        (item) =>
          item.cateIdx === cateIdx &&
          item.nameIdx === nameIdx &&
          item.featIdx === featIdx,
      );
      attempts++;
    } while (isDuplicate && attempts < 50);

    if (isDuplicate) {
      console.log("Đã trùng lặp, bỏ qua");
      continue;
    }

    // Lưu lại index đã dùng
    list_seenID.push({ cateIdx, nameIdx, featIdx });

    const selectedName = source.names[nameIdx];
    const featureForName = source.features[featIdx];
    const fullName = `${selectedName} ${featureForName.text}`;

    // 3. Tạo featureString: Loại bỏ feature đã dùng trong Name
    const remainingFeatures = source.features.filter(
      (_, index) => index !== featIdx,
    );

    // Trộn ngẫu nhiên các feature còn lại
    const shuffledRemaining = remainingFeatures.sort(() => 0.5 - Math.random());

    // Lấy tối đa XXX=5 cái từ danh sách còn lại
    const selectedDescriptions = shuffledRemaining.slice(0, 5);
    const featureString = selectedDescriptions.map((f) => f.text).join(". ");

    list_products.push({
      id: i,
      name: fullName,
      cate_id: source.id,
      cateName: cateName,
      price: featureForName.price,
      feature: featureString,
      create_at: now,
      update_at: now,
    });
  }

  fs.writeFileSync(filePath, JSON.stringify(list_products, null, 2), "utf8");
  console.log(`   ✅ Successfully generated ${count} products to ${filePath}`);

  return list_products;
};

// Sử dụng

// Generate and save products
const run = async () => {
  const count = 10;

  const dbFileName = "products-list.json";
  const filePath = path.join(__dirname, dbFileName);
  generateProductsXXX(count, dbFileName, filePath);

  // Build index and save
  //   const engine = new SearchEngine();
  //   await engine.loadFromFile(filePath); // => Build index
  //   const indexPath = "products-list-index.json";
  //   engine.saveIndex(indexPath);
  //   console.log(`-----> Search index built and saved to ${indexPath}`);

  let indexPath = "products-list-index.json";
  indexPath = path.join(__dirname, indexPath);
  await loadDataFromFile_and_build_index_for_db(filePath, indexPath);

  // BUILD VectorDB
  console.log("👽 Start create VectorDB...");
  await VectorDB.cleanDB(); // Clear old files before building
  // await vectorDB.init();
  // await vectorDB.buildFromJSON(indexPath); buildFromJSON_LangChain
  //await vectorDB.buildFromJSON_LangChain(indexPath);
};

async function loadDataFromFile_and_build_index_for_db(
  productsFilePath,
  indexPath,
) {
  let index = new Map(); // từ khóa -> Set(id)
  let products = new Map(); // id -> product
  let isIndexed = false;

  function buildIndex(productsArray) {
    console.time("   ⏱️ Xây dựng index");

    products.clear();
    index.clear();

    let totalKeywords = 0;

    for (const product of productsArray) {
      // Chuẩn hóa sản phẩm: đưa name và feature về chữ thường
      const normalizedProduct = {
        ...product,
        name: product.name ? product.name.toLowerCase() : "",
        feature: product.feature ? product.feature.toLowerCase() : "",
      };

      // Lưu sản phẩm
      products.set(normalizedProduct.id, normalizedProduct);

      // Trích xuất từ khóa từ name và feature
      const keywords = extractKeywords(normalizedProduct);

      for (const keyword of keywords) {
        if (!index.has(keyword)) {
          index.set(keyword, new Set());
        }
        index.get(keyword).add(normalizedProduct.id);
        totalKeywords++;
      }
    }

    isIndexed = true;
    console.timeEnd("   ⏱️ Xây dựng index");
    console.log(`   ✓ Gen Index thành công:`);
    console.log(`   - ${products.size.toLocaleString()} sản phẩm`);
    console.log(`   - ${index.size.toLocaleString()} từ khóa độc nhất`);
    console.log(
      `   - ${totalKeywords.toLocaleString()} liên kết từ khóa-sản phẩm`,
    );
  }

  function extractKeywords(product) {
    const keywords = new Set();

    function tokenize(text) {
      if (!text) return [];
      const cleaned = COMMON.clearnWords(text);
      // return array words
      return cleaned.split(" ");
    }

    const addKeywords = (propName) => {
      let value = product[propName];
      value = COMMON.clearnWords(value);

      if (value) {
        COMMON.GenerateSubPhrases(value).forEach((www) => {
          keywords.add(www);
        });

        // getAllSubStrings(value).forEach((www) => {
        //   keywords.add(www);
        // });

        const words = tokenize(value);
        words.forEach((w) => {
          keywords.add(w);
        });
      }
    };
    addKeywords(`name`);
    addKeywords(`feature`);

    return keywords;
  }

  function saveIndex_toFile(_indexPath) {
    function getStats() {
      return {
        totalProducts: products.size,
        uniqueKeywords: index.size,
        isIndexed: isIndexed,
        memoryUsage: process.memoryUsage(),
        topKeywords: getTopKeywords(100),
      };
    }

    // Lấy từ khóa phổ biến nhất
    function getTopKeywords(limit = 100) {
      const keywordSizes = [];
      for (const [keyword, ids] of index) {
        keywordSizes.push({ keyword, count: ids.size });
      }
      keywordSizes.sort((a, b) => b.count - a.count);
      return keywordSizes.slice(0, limit);
    }

    const indexObj = {};
    for (const [keyword, ids] of index) {
      indexObj[keyword] = Array.from(ids);
    }

    // Transform products to just use the products Map values, since they are already lowercase from buildIndex
    const transformedProducts = Array.from(products.values());

    const data = {
      index: indexObj,
      products: transformedProducts,
      stats: getStats(),
    };

    fs.writeFileSync(_indexPath, JSON.stringify(data, null, 2));
    console.log(`   ✓ Đã lưu index vào ${_indexPath}`);
  }

  console.log("👽 Start create index for DB...");
  console.log(`   📂 Đang đọc file: ${productsFilePath}`);
  console.time("   ⌛ Load file JSON");

  try {
    // Đọc file JSON
    const data = fs.readFileSync(productsFilePath, "utf8");
    const productsArray = JSON.parse(data);

    console.timeEnd("   ⌛ Load file JSON");
    console.log(
      `   😂 Đã đọc xong ${productsArray.length.toLocaleString()} sản phẩm`,
    );

    // Xây dựng index
    buildIndex(productsArray);
    saveIndex_toFile(indexPath);
    console.log("   ✅ Successfully generated index");
    return true;
  } catch (error) {
    console.error("❌ Lỗi đọc file:", error.message);
    return false;
  }
}

run();
