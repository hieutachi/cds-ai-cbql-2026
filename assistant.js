/* Trợ lý quản trị số chuyên sâu ngạch THPT (Tài liệu tham khảo)
 * 7 ngăn tác nghiệp quanh năm:
 *   1. Công cụ dùng ngay (Ẩn danh AI · Sổ hạn văn bản eOffice · Cân đối Tổ hợp lớp 10)
 *   2. Quy trình nghiệp vụ THPT (6 SOP chi tiết + câu lệnh AI)
 *   3. Thư viện Câu lệnh AI R-C-T-I-F (có ô điền tham số tự động lắp ghép)
 *   4. Lịch việc 12 tháng năm học THPT (tích hoàn thành lưu cục bộ)
 *   5. Danh mục hồ sơ quản lý THPT (phân loại số hóa / bãi bỏ sổ giấy)
 *   6. Đèn giao thông An toàn AI (Xanh – Vàng – Đỏ)
 *   7. Tra cứu Văn bản pháp quy THPT (có tìm kiếm)
 */
(() => {
  'use strict';
  const H = window.Hub;
  const STORE_KEY = 'hn2026.thpt.assistant.v1';

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return {
      calDone: [],
      docsDone: [],
      dispatches: [
        { id: 1, code: 'CV-115/SGD', title: 'Rà soát đối soát định danh Đề án 06 & Học bạ số HK II', owner: 'Phó HT CM + CNTT', due: '2026-04-20', done: false },
        { id: 2, code: 'KH-42/THPT', title: 'Ban hành lịch & phân công coi thi thử tốt nghiệp đợt 1', owner: 'Thư ký HĐ', due: '2026-03-25', done: false },
        { id: 3, code: 'TB-18/THPT', title: 'Công bố phương án 6 tổ hợp môn lớp 10 năm học mới', owner: 'Ban giám hiệu', due: '2026-05-10', done: true }
      ],
      combos: [
        { name: 'Tổ hợp KHTN 1 (Lý – Hóa – Sinh – Tin)', students: 175 },
        { name: 'Tổ hợp KHTN 2 (Lý – Hóa – Tin – GDKTPL)', students: 132 },
        { name: 'Tổ hợp KHTN 3 (Lý – Sinh – Công nghệ – Tin)', students: 88 },
        { name: 'Tổ hợp KHXH 1 (Địa – GDKTPL – Tin – Mỹ thuật)', students: 140 },
        { name: 'Tổ hợp KHXH 2 (Địa – GDKTPL – Hóa – Công nghệ)', students: 96 },
        { name: 'Tổ hợp KHXH 3 (Địa – GDKTPL – Sinh – Âm nhạc)', students: 49 }
      ],
      maxPerClass: 45
    };
  }

  let local = loadLocal();
  function saveLocal() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(local)); } catch {}
  }

  const SOPS = [
    {
      id: 'to-hop-10',
      tag: 'Tuyển sinh & GDPT 2018',
      title: 'Đăng ký & chốt 5–8 Tổ hợp môn lớp 10 (GDPT 2018)',
      summary: 'Cân đối định mức giáo viên, giảm ùn tắc mùa nhập học tháng 7 và hạn chế xin đổi tổ hợp giữa chừng.',
      steps: [
        'Tháng 4: Rà soát đội ngũ giáo viên & phòng bộ môn để chốt 5–8 tổ hợp cố định (4/9 môn lựa chọn).',
        'Trước nhập học ≥ 7 ngày: Công bố bảng mô tả từng tổ hợp gắn định hướng nghề nghiệp trên 1 kênh chính thức.',
        'Thu đăng ký nguyện vọng 1–2 bằng biểu mẫu khóa Data Validation; chạy công cụ Cân đối Tổ hợp để dự kiến số lớp.',
        'Công bố danh sách phân lớp tổ hợp, lưu biên bản xác nhận phụ huynh và thông báo nguyên tắc chỉ xét chuyển vào cuối năm học.'
      ],
      docs: ['Kế hoạch xây dựng tổ hợp môn lớp 10', 'Biểu mẫu đăng ký nguyện vọng (có Data Validation)', 'Bảng cân đối định mức giáo viên các tổ'],
      mistakes: ['Mở quá nhiều tổ hợp lẻ gây thiếu giáo viên Lý/Hóa/Tin/Nhạc/Mỹ thuật cục bộ.', 'Trả lời phụ huynh rải rác trên nhiều nhóm Zalo gây hiểu nhầm quy định chuyển tổ hợp.'],
      prompt: 'Vai trò: Phó Hiệu trưởng chuyên môn trường THPT.\nBối cảnh: Trường mở 6 tổ hợp môn lớp 10 theo GDPT 2018.\nNhiệm vụ: Soạn 6 câu Hỏi–Đáp ngắn gọn giúp phụ huynh và học sinh chọn tổ hợp phù hợp năng lực.\nHướng dẫn: Văn phong gần gũi, dễ đọc trên điện thoại; không tự bịa số hiệu văn bản.\nĐịnh dạng: Bảng 2 cột (Câu hỏi phụ huynh | Giải đáp ngắn gọn).'
    },
    {
      id: 'hoc-ba-so',
      tag: 'Hồ sơ & CSDL ngành',
      title: 'Quy trình 5 bước phát hành Học bạ số THPT cuối năm',
      summary: 'Bảo đảm 100% hồ sơ khối 10–12 đồng bộ sạch trên csdl.hanoi.edu.vn, không treo hồ sơ sát hạn xét tuyển ĐH.',
      steps: [
        'Trước tháng 4: Kiểm tra hạn chứng thư số (USB Token / Remote Signing) của toàn bộ GVBM, GVCN và BGH.',
        'Chạy đối soát 100% mã định danh Đề án 06 trên CSDL ngành; tách danh sách lỗi để GVCN xác minh 1–1 với phụ huynh.',
        'Khóa điểm bộ môn và tổ chức kiểm tra chéo cấp tổ chuyên môn (Tổ trưởng chịu trách nhiệm rà soát).',
        'GVBM ký số điểm môn → GVCN kiểm tra nhận xét & ký số lớp → Thư ký hội đồng đối chiếu tổng thể.',
        'Hiệu trưởng ký số phát hành học bạ điện tử, công bố trên cổng chính thức và lưu trữ theo quy định.'
      ],
      docs: ['Báo cáo đối soát định danh Đề án 06', 'Ma trận RACI phát hành Học bạ số (mỗi bước đúng 1 A)', 'Biên bản xử lý điều chỉnh sai sót (nếu có)'],
      mistakes: ['Đẩy vai trò duyệt đúng/sai điểm số cho cán bộ CNTT.', 'Để sát cuối tháng 5 mới phát hiện học sinh lệch ngày sinh với CSDL dân cư.'],
      prompt: 'Vai trò: Hiệu trưởng trường THPT.\nBối cảnh: Trường sắp bước vào đợt khóa sổ điểm và ký số Học bạ điện tử cuối năm cho khối 10–12.\nNhiệm vụ: Soạn thông báo nội bộ gồm lộ trình 5 mốc thời gian và bảng phân công RACI rõ vai trò.\nHướng dẫn: Nhấn mạnh tuyệt đối không giao USB Token/OTP cho người khác; để [ngày/tháng] để trường tự điền.\nĐịnh dạng: Thông báo 1 trang A4 + bảng 4 cột.'
    },
    {
      id: 'thi-thu-k12',
      tag: 'Khảo thí & Chất lượng',
      title: 'Điều phối kỳ thi thử tốt nghiệp THPT & Phân tích phổ điểm',
      summary: 'Tinh gọn phân công 45 phòng thi bằng Kanban và dùng dữ liệu ẩn danh tìm nhóm HS cần phụ đạo.',
      steps: [
        'Lập bảng Kanban 4 cột cho kỳ thi thử (Đề thi – In sao – Phân công coi/chấm – Công bố & phân tích).',
        'Ký số quyết định hội đồng coi/chấm thi qua eOffice (Remote Signing), bỏ khâu in giấy chụp ảnh gửi nhóm.',
        'Chuẩn hóa bảng kết quả theo mã học sinh (ẩn danh), tính tỷ lệ học sinh dưới ngưỡng an toàn theo môn/lớp.',
        'Họp 8 tổ chuyên môn nhìn cùng 1 biểu đồ phân tích để phân nhóm phụ đạo trúng đích (không xếp hạng bêu tên).'
      ],
      docs: ['Bảng Kanban điều phối thi thử', 'Quyết định hội đồng ký số eOffice', 'Bảng phân tích xu hướng điểm qua 3 đợt thi thử'],
      mistakes: ['Chỉ nhìn điểm trung bình chung mà bỏ qua mẫu số và độ lệch phân bố điểm.', 'Chia sẻ bảng điểm có họ tên + SĐT học sinh lên link Drive công khai.'],
      prompt: 'Vai trò: Phó Hiệu trưởng chuyên môn THPT.\nBối cảnh: Sau đợt thi thử tốt nghiệp lần 1 (dữ liệu đã ẩn danh), có 2 môn tỷ lệ dưới 5 điểm tăng 6%.\nNhiệm vụ: Soạn chương trình họp tổ chuyên môn 45 phút tìm nguyên nhân thực tế và giải pháp hỗ trợ học sinh.\nHướng dẫn: Giọng điệu xây dựng, không phê bình cảm tính; nêu 3 câu hỏi kiểm tra mẫu số và bối cảnh lớp.\nĐịnh dạng: Dàn ý 3 phần + bảng hành động 2 tuần.'
    },
    {
      id: 'eoffice-lean',
      tag: 'Hành chính tinh gọn',
      title: 'Tinh gọn báo cáo định kỳ & Vận hành eOffice (NĐ 30/2020)',
      summary: 'Loại bỏ cảnh ghép tay 45 tệp Word của GVCN và dồn ứ văn bản chờ ký khi BGH đi họp.',
      steps: [
        'Rà soát toàn bộ báo cáo tuần/tháng; cắt bỏ ít nhất 1 báo cáo trùng dữ liệu đã có trên CSDL ngành.',
        'Thay gửi tệp Word rời bằng 01 biểu mẫu chuẩn 5–7 trường bắt buộc đổ thẳng vào bảng tổng hợp.',
        'Cố định 02 khung giờ ký số eOffice hằng ngày (11:00 & 16:30) và thống nhất quy ước tên tệp.',
        'Ban hành văn bản công bố danh mục hồ sơ điện tử đã ký số hợp lệ được bãi bỏ bản in giấy song song.'
      ],
      docs: ['Danh mục báo cáo đã tinh gọn', 'Quy ước đặt tên tệp & khung giờ ký số', 'Thông báo bãi bỏ sổ sách giấy trùng lặp'],
      mistakes: ['Số hóa nguyên xi biểu mẫu 20 cột rườm rà khiến giáo viên tốn thời gian hơn.', 'Chưa có văn bản bãi bỏ sổ giấy nên giáo viên vẫn in song song vì sợ đoàn kiểm tra.'],
      prompt: 'Vai trò: Hiệu trưởng trường THPT.\nBối cảnh: Cần cắt giảm báo cáo trùng lặp và bãi bỏ in sổ điểm giấy song song.\nNhiệm vụ: Soạn dự thảo thông báo chuyển sang 1 biểu mẫu chuẩn + ký số eOffice.\nHướng dẫn: Ngắn gọn, nhấn mạnh lợi ích giảm tải cụ thể cho giáo viên.\nĐịnh dạng: Dự thảo 4 mục rõ ràng.'
    },
    {
      id: 'an-toan-du-lieu',
      tag: 'An toàn thông tin',
      title: 'Ứng phó sự cố lộ dữ liệu & Phòng chống lừa đảo phụ huynh',
      summary: 'Bảo vệ học sinh, phụ huynh và tuân thủ Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15.',
      steps: [
        'Trong 15 phút đầu: Thu hồi ngay quyền chia sẻ công khai hoặc khóa tài khoản nghi ngờ bị lộ.',
        'Trong 2 giờ: Báo cáo Hiệu trưởng & cán bộ CNTT; ghi nhận phạm vi dữ liệu bị ảnh hưởng.',
        'Thống nhất Hiệu trưởng là đầu mối phát ngôn duy nhất; phát cảnh báo ngắn trên kênh chính thức nếu có giả mạo.',
        'Phối hợp Công an địa bàn/Sở GD&ĐT khi có dấu hiệu lừa đảo; rà lại 2FA và quyền chia sẻ toàn trường.'
      ],
      docs: ['Ma trận phân quyền Xem / Sửa / Duyệt', 'Quy trình ứng phó sự cố 24 giờ', 'Thông báo khuyến cáo phụ huynh phòng chống lừa đảo'],
      mistakes: ['Mỗi thầy cô tự giải thích một kiểu trên nhóm lớp gây hoang mang.', 'Tiếp tục trích dẫn NĐ 13/2023/NĐ-CP thay vì Luật 91/2025/QH15 (hiệu lực 01/01/2026).'],
      prompt: 'Vai trò: Hiệu trưởng trường THPT.\nBối cảnh: Xuất hiện thủ đoạn giả danh nhà trường gọi phụ huynh báo lỗi học bạ điện tử hoặc con cấp cứu để lừa chuyển tiền.\nNhiệm vụ: Soạn thông báo cảnh báo ngắn gọn gửi toàn thể phụ huynh qua kênh chính thức.\nHướng dẫn: Nêu rõ 3 điều nhà trường KHÔNG BAO GIỜ làm (thu tiền qua link lạ, hỏi OTP, yêu cầu cài app) và chừa [Số máy trực xác thực].\nĐịnh dạng: Thông báo ngắn đọc trong 45 giây.'
    },
    {
      id: 'du-gio-ai',
      tag: 'Sư phạm & Trường thông minh',
      title: 'Dự giờ tiết học ứng dụng CNTT/AI (Thang 20 điểm) & Liêm chính AI',
      summary: 'Đánh giá thực chất hành vi học tập của học sinh THPT thay vì chỉ đếm thiết bị trình chiếu.',
      steps: [
        'Phổ biến trước 4 nhóm tiêu chí thang 20 điểm (Thiết kế 5đ – HS chủ động 5đ – Phản hồi đánh giá 5đ – An toàn AI 5đ).',
        'Trong giờ dự: Quan sát công nghệ có giúp học sinh lớp 10–12 tranh luận, tự giải quyết vấn đề hay không.',
        'Thảo luận sau giờ theo hướng nghiên cứu bài học (góp ý cải tiến, không soi lỗi thao tác kỹ thuật nhỏ).',
        'Ban hành quy ước liêm chính học thuật: học sinh dùng AI gợi ý phải tự kiểm chứng và ghi nguồn minh bạch.'
      ],
      docs: ['Phiếu đánh giá giờ dạy CNTT & AI (thang 20 điểm)', 'Quy ước sử dụng AI trung thực cho học sinh THPT'],
      mistakes: ['Chấm điểm cao chỉ vì slide nhiều hiệu ứng trong khi học sinh ngồi thụ động.', 'Cấm đoán cực đoan AI thay vì hướng dẫn dùng minh bạch theo TT 02/2025 (Miền 6).'],
      prompt: 'Vai trò: Tổ trưởng chuyên môn THPT.\nBối cảnh: Học sinh khối 11–12 bắt đầu dùng AI hỗ trợ dự án học tập và nghiên cứu khoa học.\nNhiệm vụ: Soạn quy ước 5 điều ngắn gọn về sử dụng AI trung thực, có trích dẫn.\nHướng dẫn: Dễ hiểu, khích lệ tư duy độc lập.\nĐịnh dạng: 5 gạch đầu dòng rõ ràng.'
    }
  ];

  /* Interactive Parameterized Prompt Templates (fill fields -> live assembled R-C-T-I-F prompt) */
  const PROMPT_TEMPLATES = [
    {
      id: 'p-tohop', cat: 'Chuyên môn', title: 'Tư vấn chọn Tổ hợp môn lớp 10 (GDPT 2018)',
      fields: [
        { k: 'school', label: 'Tên trường / Loại hình', def: 'Trường THPT công lập tại Hà Nội' },
        { k: 'count', label: 'Số tổ hợp môn mở', def: '6 tổ hợp (3 Tự nhiên, 3 Xã hội)' },
        { k: 'extra', label: 'Lưu ý riêng cần nhấn mạnh', def: 'chỉ xem xét chuyển đổi tổ hợp vào cuối năm học' }
      ],
      build: f => `Vai trò (R): Bạn là Phó Hiệu trưởng phụ trách chuyên môn của ${f.school}.\nBối cảnh (C): Chuẩn bị mùa tuyển sinh lớp 10 theo Chương trình GDPT 2018, trường xây dựng ${f.count}.\nNhiệm vụ (T): Soạn bộ 6 câu Hỏi–Đáp ngắn gọn giúp phụ huynh và học sinh hiểu rõ cách chọn tổ hợp phù hợp năng lực, định hướng nghề nghiệp.\nHướng dẫn & Rào chắn (I): Văn phong rõ ràng, gần gũi, dễ đọc trên điện thoại; nhấn mạnh nguyên tắc ${f.extra}; không tự bịa số hiệu văn bản pháp quy.\nĐịnh dạng (F): Bảng 2 cột (Câu hỏi phụ huynh | Giải đáp ngắn gọn).`
    },
    {
      id: 'p-hocba', cat: 'Dữ liệu & Học bạ', title: 'Kế hoạch 5 bước phát hành Học bạ số cuối năm',
      fields: [
        { k: 'grade', label: 'Khối áp dụng', def: 'khối 10, 11 và ưu tiên hoàn tất sớm khối 12' },
        { k: 'deadline', label: 'Mốc hoàn thành phát hành', def: 'trước ngày 28/05' },
        { k: 'system', label: 'Hệ thống đang dùng', def: 'CSDL ngành (csdl.hanoi.edu.vn) & phần mềm nhà trường' }
      ],
      build: f => `Vai trò (R): Bạn là Hiệu trưởng trường THPT.\nBối cảnh (C): Triển khai khóa sổ điểm và ký số Học bạ điện tử cuối năm cho ${f.grade} trên ${f.system}.\nNhiệm vụ (T): Soạn thông báo kế hoạch 5 bước (đối soát Đề án 06 → rà hạn chứng thư số → kiểm tra chéo tổ → GVBM/GVCN ký số → Hiệu trưởng ký phát hành) hoàn tất ${f.deadline}.\nHướng dẫn & Rào chắn (I): Nêu rõ quy tắc mỗi bước đúng 1 người chịu trách nhiệm cuối (A), CNTT chỉ hỗ trợ kỹ thuật, tuyệt đối không giao USB Token/OTP cho người khác.\nĐịnh dạng (F): Thông báo ngắn 1 trang A4 + bảng phân công 4 cột.`
    },
    {
      id: 'p-scam', cat: 'An toàn & Phụ huynh', title: 'Cảnh báo phụ huynh chống lừa đảo giả danh trường',
      fields: [
        { k: 'channel', label: 'Kênh phát ngôn chính thức', def: 'Cổng thông tin điện tử & ứng dụng liên lạc chính thức của trường' },
        { k: 'hotline', label: 'Đầu mối xác thực (ẩn danh mẫu)', def: 'Số máy trực Ban giám hiệu & GVCN lớp' },
        { k: 'season', label: 'Thời điểm cảnh báo', def: 'mùa tuyển sinh lớp 10 và ôn thi tốt nghiệp THPT' }
      ],
      build: f => `Vai trò (R): Bạn là Hiệu trưởng trường THPT.\nBối cảnh (C): Trong ${f.season}, xuất hiện thủ đoạn giả danh nhà trường/Công an gọi phụ huynh báo lỗi học bạ điện tử, thiếu hồ sơ thi hoặc con cấp cứu để lừa chuyển tiền.\nNhiệm vụ (T): Soạn thông báo cảnh báo ngắn gọn phát trên ${f.channel}.\nHướng dẫn & Rào chắn (I): Nêu nổi bật 3 điều nhà trường KHÔNG BAO GIỜ làm (không gọi đòi chuyển tiền, không gửi link cài app lạ, không hỏi OTP) và hướng dẫn gọi xác thực ngay qua ${f.hotline}.\nĐịnh dạng (F): Thông báo súc tích đọc hết trong 45 giây trên điện thoại.`
    },
    {
      id: 'p-meeting', cat: 'Hành chính', title: 'Tóm tắt biên bản họp thành bảng theo dõi Kanban',
      fields: [
        { k: 'topic', label: 'Chủ đề cuộc họp', def: 'Họp giao ban Ban giám hiệu và 8 Tổ trưởng chuyên môn tháng' },
        { k: 'cycle', label: 'Chu kỳ rà soát', def: 'hàng tuần vào sáng thứ Hai' },
        { k: 'note', label: 'Yêu cầu bảo mật', def: 'đã ẩn danh tên cá nhân nhạy cảm' }
      ],
      build: f => `Vai trò (R): Bạn là Thư ký hội đồng trường THPT.\nBối cảnh (C): Có nội dung ${f.topic} (${f.note}).\nNhiệm vụ (T): Rút gọn toàn bộ kết luận thành danh sách đầu việc sẵn sàng đưa lên bảng Kanban để theo dõi ${f.cycle}.\nHướng dẫn & Rào chắn (I): Không tự suy diễn thêm đầu việc ngoài biên bản; chỗ nào chưa rõ hạn chót hãy ghi [CẦN CHỐT HẠN].\nĐịnh dạng (F): Bảng 4 cột (Đầu việc | Bộ phận phụ trách | Hạn hoàn thành | Trạng thái Kanban).`
    },
    {
      id: 'p-exam', cat: 'Chuyên môn', title: 'Phân tích xu hướng điểm thi thử K12 (dữ liệu ẩn danh)',
      fields: [
        { k: 'round', label: 'Đợt thi thử', def: 'Thi thử tốt nghiệp THPT đợt 1' },
        { k: 'signal', label: 'Tín hiệu cần phân tích', def: '2 môn có tỷ lệ dưới 5 điểm tăng 6% so với khảo sát đầu năm' },
        { k: 'goal', label: 'Mục tiêu cuộc họp', def: 'phân nhóm phụ đạo trúng đích trong 4 tuần tới' }
      ],
      build: f => `Vai trò (R): Bạn là Phó Hiệu trưởng chuyên môn THPT.\nBối cảnh (C): Sau ${f.round} (dữ liệu tổng hợp đã ẩn danh theo khối/môn), ghi nhận ${f.signal}.\nNhiệm vụ (T): Soạn chương trình họp 8 tổ chuyên môn 45 phút hướng tới ${f.goal}.\nHướng dẫn & Rào chắn (I): Tuyệt đối không dùng số liệu để xếp hạng, phê bình giáo viên; đưa sẵn 3 câu hỏi kiểm tra mẫu số và bối cảnh lớp trước khi kết luận.\nĐịnh dạng (F): 3 phần ngắn gọn + bảng kế hoạch phụ đạo 4 tuần.`
    },
    {
      id: 'p-lean', cat: 'Hành chính', title: 'Thông báo tinh gọn báo cáo & bãi bỏ sổ giấy trùng',
      fields: [
        { k: 'removed', label: 'Hồ sơ giấy được bãi bỏ', def: 'in sổ điểm giấy và gửi file Word báo cáo chuyên cần rời' },
        { k: 'replaced', label: 'Công cụ số thay thế', def: 'Sổ điểm điện tử ký số & 01 biểu mẫu chuẩn 5 trường' },
        { k: 'date', label: 'Thời điểm áp dụng', def: 'từ đầu tháng tới' }
      ],
      build: f => `Vai trò (R): Bạn là Hiệu trưởng trường THPT.\nBối cảnh (C): Nhằm giảm tải hành chính thực chất cho giáo viên, nhà trường thống nhất bãi bỏ ${f.removed} và chuyển sang ${f.replaced} ${f.date}.\nNhiệm vụ (T): Soạn thông báo chính thức gửi toàn thể cán bộ, giáo viên để mọi người yên tâm thực hiện.\nHướng dẫn & Rào chắn (I): Văn phong rõ ràng, tích cực, khẳng định giá trị pháp lý của hồ sơ điện tử đã ký số hợp lệ.\nĐịnh dạng (F): Thông báo 4 mục đánh số.`
    }
  ];

  const CALENDAR = [
    { m: 8, name: 'Tháng 8', theme: 'Chuẩn bị năm học & Chốt tổ hợp lớp 10', tasks: ['Hoàn tất nhập học lớp 10 & phân lớp theo 5–8 tổ hợp môn GDPT 2018.', 'Rà soát hạ tầng Wi-Fi, tài khoản csdl.hanoi.edu.vn và phân quyền thư mục năm học mới.', 'Bật 2FA cho 100% tài khoản BGH, văn thư, kế toán, CNTT và Fanpage trường.'] },
    { m: 9, name: 'Tháng 9', theme: 'Khai giảng, Định danh Đề án 06 & Kênh gia đình', tasks: ['Đối soát 100% mã định danh Đề án 06 cho HS lớp 10 mới và HS chuyển đến.', 'Ban hành quy chế 1 kênh thông báo chính thức & cảnh báo phụ huynh chống lừa đảo.', 'Chốt kế hoạch dạy học 8 tổ chuyên môn qua 1 biểu mẫu chuẩn và bảng Kanban năm học.'] },
    { m: 10, name: 'Tháng 10', theme: 'Vận hành tinh gọn & Khảo sát đầu năm', tasks: ['Ban hành văn bản bãi bỏ sổ sách giấy trùng lặp với hồ sơ điện tử đã ký số.', 'Phân tích số liệu khảo sát đầu năm (ẩn danh) tìm nhóm HS cần hỗ trợ sớm.', 'Tập huấn đồng đẳng 1 kèm 1 tại tổ chuyên môn theo khung TT 18/2026.'] },
    { m: 11, name: 'Tháng 11', theme: 'Thí điểm tiết dạy CNTT/AI & Dự giờ 20 điểm', tasks: ['Tổ chức dạy minh họa & dự giờ theo Phiếu đánh giá CNTT/AI thang 20 điểm.', 'Rà soát giữa kỳ dữ liệu chuyên cần, điểm kiểm tra theo chuẩn Đúng–Đủ–Sạch–Sống.', 'Kiểm tra sao lưu 3-2-1 và rà quyền chia sẻ công khai trên Drive/OneDrive trường.'] },
    { m: 12, name: 'Tháng 12', theme: 'Kiểm tra cuối HK I & Sổ điểm điện tử', tasks: ['Khóa sổ điểm điện tử HK I đúng hạn; tổ trưởng kiểm tra chéo trước khi trình BGH.', 'Tổng hợp Dashboard chất lượng HK I (kèm mẫu số & giới hạn diễn giải).', 'Tự đánh giá tiến độ CĐS giữa năm học theo bộ tiêu chí QĐ 4725/QĐ-BGDĐT.'] },
    { m: 1, name: 'Tháng 1', theme: 'Sơ kết HK I & Điều chỉnh ôn thi K12', tasks: ['Báo cáo sơ kết HK I dùng biểu đồ trực quan, cắt giảm báo cáo giấy dài dòng.', 'Rà soát nhóm HS khối 12 dưới ngưỡng an toàn để điều chỉnh kế hoạch phụ đạo HK II.', 'Kiểm tra hiệu lực các văn bản pháp quy trong Sổ tay tra cứu (NotebookLM).'] },
    { m: 2, name: 'Tháng 2', theme: 'Triển khai HK II & Giáo dục AI cho HS', tasks: ['Đẩy mạnh chuyên đề công dân số & Giáo dục AI phù hợp THPT (TT 02/2025 Miền 6).', 'Thử nghiệm 1–2 AI Skill rà soát đề cương ôn tập theo ma trận đặc tả.', 'Cập nhật bảng Kanban điều phối thi học sinh giỏi và ôn thi tốt nghiệp.'] },
    { m: 3, name: 'Tháng 3', theme: 'Thi thử tốt nghiệp đợt 1 & Chứng thư số', tasks: ['Vận hành kỳ thi thử đợt 1 qua eOffice ký số từ xa & Kanban 45 phòng thi.', 'Rà soát hạn sử dụng chứng thư số của 100% GVBM, GVCN và BGH.', 'Phát cảnh báo phụ huynh khối 12 chống lừa đảo giả danh hồ sơ thi tốt nghiệp.'] },
    { m: 4, name: 'Tháng 4', theme: 'Hồ sơ thi tốt nghiệp & Thi thử đợt 2', tasks: ['Khóa sạch 100% định danh Đề án 06 phục vụ đăng ký dự thi tốt nghiệp THPT.', 'Phân tích chênh lệch thi thử đợt 1 → đợt 2 để hỗ trợ nước rút cho từng nhóm lớp.', 'Dự kiến phương án 5–8 tổ hợp môn lớp 10 cho năm học mới theo định mức GV.'] },
    { m: 5, name: 'Tháng 5', theme: 'Khóa sổ điểm & Phát hành Học bạ số THPT', tasks: ['Thực hiện quy trình 5 bước phát hành Học bạ số theo đúng Ma trận RACI.', 'Xem xét nguyện vọng chuyển đổi tổ hợp môn cuối năm (nếu có) theo quy định.', 'Thu hồi ngay quyền truy cập của cán bộ/GV nghỉ hưu hoặc chuyển công tác.'] },
    { m: 6, name: 'Tháng 6', theme: 'Thi tốt nghiệp THPT & Đánh giá CĐS năm học', tasks: ['Lưu trữ số hồ sơ năm học theo sao lưu 3-2-1 và xóa các tệp nháp tạm thừa.', 'Hoàn thiện hồ sơ tự đánh giá mức độ CĐS trường THPT theo QĐ 4725 kèm minh chứng.', 'Tổng kết sáng kiến ứng dụng CNTT/AI của giáo viên để nhân rộng năm sau.'] },
    { m: 7, name: 'Tháng 7', theme: 'Tuyển sinh lớp 10 trực tuyến & Kế hoạch mới', tasks: ['Vận hành tuyển sinh lớp 10 trực tuyến & tư vấn chọn tổ hợp môn.', 'Cập nhật Đề án/Kế hoạch CĐS & AI giai đoạn 2026–2030 theo kết quả thực tế.', 'Bảo trì phòng máy, thiết bị dạy học và hạ tầng mạng trước năm học mới.'] }
  ];

  const SCHOOL_DOCS = [
    { id: 'd1', group: 'Hồ sơ Nhà trường', name: 'Sổ đăng bộ & Danh sách học sinh toàn trường', digital: '100% CSDL ngành (csdl.hanoi.edu.vn)', paperless: true, owner: 'Văn thư / Thư ký' },
    { id: 'd2', group: 'Hồ sơ Nhà trường', name: 'Học bạ số THPT (Khối 10, 11, 12)', digital: 'Ký số GVBM → GVCN → Hiệu trưởng (CV 115)', paperless: true, owner: 'Ban giám hiệu' },
    { id: 'd3', group: 'Hồ sơ Nhà trường', name: 'Sổ quản lý văn bản đi / đến & Quyết định điều hành', digital: 'eOffice 4 khâu & Ký số từ xa (NĐ 30/2020)', paperless: true, owner: 'Văn thư & Hiệu trưởng' },
    { id: 'd4', group: 'Hồ sơ Nhà trường', name: 'Quy chế bảo mật & Phân quyền truy cập dữ liệu', digital: 'Cập nhật theo Luật 91/2025/QH15 & NĐ 356/2025', paperless: false, owner: 'Hiệu trưởng + CNTT' },
    { id: 'd5', group: 'Tổ chuyên môn', name: 'Kế hoạch giáo dục của tổ chuyên môn & Phân công dạy học', digital: 'Nộp qua 1 biểu mẫu chuẩn & lưu kho chung phân quyền', paperless: true, owner: 'Tổ trưởng CM' },
    { id: 'd6', group: 'Tổ chuyên môn', name: 'Sổ sinh hoạt chuyên môn & Phiếu dự giờ CNTT/AI (20đ)', digital: 'Biên bản điện tử có chữ ký số / xác nhận tổ', paperless: true, owner: 'Tổ trưởng CM' },
    { id: 'd7', group: 'Giáo viên & Lớp', name: 'Sổ theo dõi và đánh giá học sinh (Sổ điểm điện tử)', digital: 'Đồng bộ phần mềm trường ↔ CSDL ngành (TT 22/2021)', paperless: true, owner: 'GVBM & GVCN' },
    { id: 'd8', group: 'Giáo viên & Lớp', name: 'Hồ sơ đăng ký & cam kết chọn Tổ hợp môn lớp 10', digital: 'Biểu mẫu số + lưu bản xác nhận của cha mẹ HS', paperless: false, owner: 'Ban tuyển sinh & GVCN' }
  ];

  const TRAFFIC = [
    { level: 'XANH · Được phép dùng với AI công cộng', cls: 'tl-green', desc: 'Dữ liệu công khai, khung mẫu chung hoặc số liệu tổng hợp đã ẩn danh hoàn toàn.', items: ['Cấu trúc 5–8 tổ hợp môn lớp 10 công khai của trường', 'Mẫu thông báo chung, lịch sự kiện, khung kế hoạch năm học', 'Số liệu tổng hợp theo khối/môn (không gắn tên cá nhân HS/GV)', 'Văn bản pháp quy công khai để tra cứu (vẫn phải kiểm chứng nguồn gốc)'] },
    { level: 'VÀNG · Phải ẩn danh trước khi đưa vào AI', cls: 'tl-yellow', desc: 'Có thể dùng Công cụ Ẩn danh ở Tab 1 để xóa tự động SĐT, CCCD, email trước khi dán sang AI.', items: ['Bảng điểm thi thử theo lớp → thay họ tên bằng mã HS-01, HS-02', 'Biên bản họp chuyên môn → bỏ tên cá nhân và nội dung nhạy cảm', 'Phiếu góp ý phụ huynh → cắt bỏ SĐT và tên phụ huynh', 'Dự thảo phân công chuyên môn → thay tên giáo viên bằng mã tổ'] },
    { level: 'ĐỎ · Tuyệt đối CẤM đưa vào AI công cộng', cls: 'tl-red', desc: 'Dữ liệu cá nhân được bảo vệ theo Luật 91/2025/QH15 và thông tin mật/an ninh nhà trường.', items: ['Họ tên kèm CCCD / mã định danh Đề án 06 / ngày sinh / SĐT học sinh & phụ huynh', 'Hồ sơ kỷ luật, sức khỏe, tâm lý học đường, hoàn cảnh gia đình học sinh', 'Mật khẩu CSDL ngành, mã OTP, thông tin USB Token chữ ký số', 'Bảng lương chi tiết, tài khoản ngân hàng giáo viên, đề thi chưa mở niêm phong'] }
  ];

  const LEGAL = [
    { code: 'Luật 91/2025/QH15 & NĐ 356/2025', status: 'Hiệu lực 01/01/2026', badge: 'new', scope: 'Bảo vệ dữ liệu cá nhân (thay thế NĐ 13/2023/NĐ-CP). Căn cứ bắt buộc cho Quy chế bảo mật & xử lý sự cố THPT.' },
    { code: 'Thông tư 18/2026/TT-BGDĐT', status: 'Hiệu lực 12/05/2026', badge: 'new', scope: 'Khung năng lực số cho nhà giáo và CBQL — bồi dưỡng đội ngũ & chuẩn mực đạo đức số.' },
    { code: 'Thông tư 02/2025/TT-BGDĐT', status: 'Đang hiệu lực', badge: 'ok', scope: 'Khung năng lực số cho người học (6 miền, gồm Miền 6 về Ứng dụng AI).' },
    { code: 'QĐ 4725/QĐ-BGDĐT', status: 'Đang hiệu lực', badge: 'ok', scope: 'Bộ chỉ số đánh giá mức độ CĐS cơ sở giáo dục phổ thông (2 nhóm tiêu chí, 3 mức độ).' },
    { code: 'QĐ 131/QĐ-TTg (25/01/2022)', status: 'Đang hiệu lực', badge: 'ok', scope: 'Đề án tăng cường ứng dụng CNTT & CĐS ngành GD giai đoạn 2022–2025, định hướng 2030.' },
    { code: 'Nghị định 30/2020/NĐ-CP', status: 'Đang hiệu lực', badge: 'ok', scope: 'Công tác văn thư, thể thức văn bản điện tử, quy trình eOffice và chữ ký số cơ quan.' },
    { code: 'Công văn 115/BGDĐT-GDTrH', status: 'Triển khai cấp TH', badge: 'ok', scope: 'Hướng dẫn triển khai Học bạ số cấp THCS và THPT đồng bộ với CSDL ngành.' },
    { code: 'Thông tư 22/2021/TT-BGDĐT', status: 'Đang hiệu lực', badge: 'ok', scope: 'Quy định đánh giá học sinh THCS và THPT — căn cứ cho sổ điểm điện tử & học bạ số.' }
  ];

  function copyText(text, btn) {
    const orig = btn.textContent;
    const ok = () => { btn.textContent = '✓ Đã sao chép'; setTimeout(() => { btn.textContent = orig; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, () => { btn.textContent = 'Chọn văn bản để chép'; });
    } else {
      btn.textContent = 'Chọn văn bản để chép';
    }
  }

  function anonymizeText(input) {
    let counts = { cccd: 0, phone: 0, email: 0, dob: 0 };
    let out = input
      .replace(/\b\d{12}\b/g, () => { counts.cccd++; return '[CCCD-DA-AN]'; })
      .replace(/\b(0|\+84)[35789]\d{8}\b/g, () => { counts.phone++; return '[SDT-DA-AN]'; })
      .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, () => { counts.email++; return '[EMAIL-DA-AN]'; })
      .replace(/\b\d{1,2}[/-]\d{1,2}[/-](19|20)\d{2}\b/g, () => { counts.dob++; return '[NGAYSINH-DA-AN]'; });
    return { out, counts };
  }

  function dueBadge(dueStr, done) {
    if (done) return '<span class="pill done">Đã xong</span>';
    const diff = Math.ceil((new Date(dueStr + 'T23:59:59') - new Date()) / 86400000);
    if (Number.isNaN(diff)) return '<span class="pill">Đang theo dõi</span>';
    if (diff < 0) return `<span class="pill warn">Quá hạn ${Math.abs(diff)} ngày</span>`;
    if (diff <= 3) return `<span class="pill warn">Còn ${diff} ngày</span>`;
    return `<span class="pill">Còn ${diff} ngày</span>`;
  }

  H.assistant = function (root) {
    let activeTab = 'tools';
    let activeTool = 'anon';
    let activeSop = SOPS[0].id;
    let activePromptId = PROMPT_TEMPLATES[0].id;
    let promptVals = {};
    let activeMonth = 9;
    let legalQuery = '';
    let docQuery = '';
    let anonInput = 'HS Nguyễn Văn A (Lớp 12A1, sinh 15/08/2008, CCCD 001208012345) — PH: 0912345678, email phuhuynh@example.com — Điểm thi thử Toán: 6.5.';
    let anonResult = anonymizeText(anonInput);

    const tabs = [
      ['tools', 'Công cụ dùng ngay (3)'],
      ['sops', 'Quy trình THPT (6)'],
      ['prompts', 'Câu lệnh AI điền tự động'],
      ['calendar', 'Lịch việc 12 tháng'],
      ['docs', 'Hồ sơ quản lý THPT'],
      ['safety', 'Đèn an toàn AI'],
      ['legal', 'Văn bản pháp quy']
    ];

    function draw() {
      const tabBar = tabs.map(([k, lbl]) => `<button type="button" class="hero-tab" data-atab="${k}" aria-pressed="${k === activeTab}">${H.esc(lbl)}</button>`).join('');
      let bodyHtml = '';

      if (activeTab === 'tools') {
        const toolTabs = [
          ['anon', '1. Ẩn danh dữ liệu trước khi dùng AI'],
          ['dispatch', '2. Sổ theo dõi hạn văn bản eOffice'],
          ['combo', '3. Tính cân đối 6 Tổ hợp môn lớp 10']
        ].map(([k, lbl]) => `<button type="button" class="role-tab" data-tool="${k}" aria-pressed="${k === activeTool}">${H.esc(lbl)}</button>`).join('');

        let toolBody = '';
        if (activeTool === 'anon') {
          const c = anonResult.counts;
          const totalMasked = c.cccd + c.phone + c.email + c.dob;
          toolBody = `
            <div class="panel stack">
              <div class="bar-between">
                <div>
                  <p class="eyebrow">Công cụ bảo vệ dữ liệu cá nhân (Luật 91/2025/QH15)</p>
                  <h2>Ẩn danh tự động SĐT, CCCD, Email, Ngày sinh trước khi dán vào AI</h2>
                </div>
                <span class="pill ${totalMasked ? 'done' : ''}">Đã che ${totalMasked} trường nhạy cảm</span>
              </div>
              <p class="muted">Xử lý 100% cục bộ ngay trên trình duyệt của bạn, không gửi dữ liệu ra mạng. Dán đoạn văn bản giả lập/nháp vào ô trái rồi sao chép kết quả đã ẩn danh ở ô phải.</p>
              <div class="grid" style="margin:.25rem 0">
                <label class="stack"><span><strong>Văn bản gốc cần kiểm tra</strong></span><textarea id="anon-in" rows="6">${H.esc(anonInput)}</textarea></label>
                <div class="stack">
                  <span><strong>Kết quả đã ẩn danh (an toàn để dán vào AI)</strong></span>
                  <textarea id="anon-out" rows="6" readonly style="background:var(--surface-2)">${H.esc(anonResult.out)}</textarea>
                </div>
              </div>
              <div class="pill-row">
                <span class="pill">CCCD: ${c.cccd}</span>
                <span class="pill">Số ĐT: ${c.phone}</span>
                <span class="pill">Email: ${c.email}</span>
                <span class="pill">Ngày sinh: ${c.dob}</span>
              </div>
              <div class="actions">
                <button type="button" id="btn-run-anon" class="primary">Chạy ẩn danh ngay</button>
                <button type="button" id="btn-copy-anon">Sao chép bản đã ẩn danh</button>
                <button type="button" id="btn-clear-anon" class="ghost">Xóa trắng</button>
              </div>
            </div>
          `;
        } else if (activeTool === 'dispatch') {
          const rows = local.dispatches.map((d, idx) => `
            <tr>
              <td><strong>${H.esc(d.code)}</strong></td>
              <td>${H.esc(d.title)}</td>
              <td>${H.esc(d.owner)}</td>
              <td style="white-space:nowrap">${H.esc(d.due)}</td>
              <td>${dueBadge(d.due, d.done)}</td>
              <td style="white-space:nowrap">
                <button type="button" class="ghost btn-toggle-d" data-didx="${idx}" style="min-height:32px;padding:.25rem .6rem;font-size:.82rem">${d.done ? 'Mở lại' : 'Hoàn thành'}</button>
                <button type="button" class="ghost btn-del-d" data-didx="${idx}" style="min-height:32px;padding:.25rem .6rem;font-size:.82rem">Xóa</button>
              </td>
            </tr>
          `).join('');
          toolBody = `
            <div class="panel stack">
              <p class="eyebrow">Điều hành văn bản điện tử (NĐ 30/2020/NĐ-CP)</p>
              <h2>Sổ theo dõi hạn văn bản đến &amp; Ký số eOffice</h2>
              <p class="muted">Tự động tính số ngày còn lại và lưu trực tiếp trên trình duyệt của bạn. Không nhập thông tin mật.</p>
              <form id="dispatch-form" class="toolbar" style="grid-template-columns:minmax(7rem,.8fr) minmax(12rem,2fr) minmax(8rem,1fr) minmax(9rem,1fr) auto">
                <input name="code" required placeholder="Số hiệu (VD: CV-88)">
                <input name="title" required placeholder="Trích yếu ngắn gọn...">
                <input name="owner" required placeholder="Người phụ trách">
                <input name="due" type="date" required value="2026-04-30">
                <button type="submit" class="primary">+ Thêm</button>
              </form>
              <div class="table-box">
                <table>
                  <thead><tr><th>Số hiệu</th><th>Trích yếu</th><th>Phụ trách</th><th>Hạn chót</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
                  <tbody>${rows || '<tr><td colspan="6" class="muted">Chưa có văn bản nào.</td></tr>'}</tbody>
                </table>
              </div>
              <div class="actions">
                <button type="button" id="btn-copy-dispatch">Sao chép báo cáo nhanh giao ban</button>
              </div>
            </div>
          `;
        } else {
          const maxC = Math.max(20, Math.min(60, Number(local.maxPerClass) || 45));
          let totalHS = 0, totalClasses = 0, khtn = 0, khxh = 0;
          const rows = local.combos.map((cb, idx) => {
            const st = Math.max(0, Number(cb.students) || 0);
            const cls = st ? Math.ceil(st / maxC) : 0;
            const avg = cls ? (st / cls).toFixed(1) : '0';
            totalHS += st; totalClasses += cls;
            if (cb.name.includes('KHTN')) khtn += st; else khxh += st;
            return `
              <tr>
                <td><strong>${H.esc(cb.name)}</strong></td>
                <td style="width:9rem"><input type="number" min="0" max="1000" class="combo-in" data-cidx="${idx}" value="${st}" style="min-height:34px"></td>
                <td><strong>${cls} lớp</strong></td>
                <td>${avg} HS/lớp</td>
              </tr>
            `;
          }).join('');
          const pctTN = totalHS ? Math.round((khtn / totalHS) * 100) : 0;
          const pctXH = totalHS ? (100 - pctTN) : 0;
          toolBody = `
            <div class="panel stack">
              <div class="bar-between">
                <div>
                  <p class="eyebrow">Nghiệp vụ đặc thù THPT (GDPT 2018)</p>
                  <h2>Tính nhanh cân đối 6 Tổ hợp môn lớp 10 &amp; Số lớp dự kiến</h2>
                </div>
                <label class="inline-select"><span>Sĩ số tối đa/lớp:</span><input id="max-per-class" type="number" min="25" max="55" value="${maxC}" style="width:5.5rem;min-height:38px"></label>
              </div>
              <div class="grid" style="margin:.2rem 0">
                <div class="role-card"><span class="role-step">Tổng HS đăng ký</span><h3>${totalHS} học sinh</h3></div>
                <div class="role-card role-card-accent"><span class="role-step">Tổng số lớp dự kiến</span><h3>${totalClasses} lớp (≤ ${maxC} HS/lớp)</h3></div>
                <div class="role-card"><span class="role-step">Tỷ lệ KHTN / KHXH</span><h3>${pctTN}% Tự nhiên · ${pctXH}% Xã hội</h3></div>
              </div>
              ${Math.abs(pctTN - pctXH) >= 25 ? `<div class="callout"><strong>Cảnh báo lệch định mức giáo viên:</strong> Tỷ lệ đăng ký chênh lệch lớn (${pctTN}% KHTN vs ${pctXH}% KHXH). Ban giám hiệu cần kiểm tra lại định mức tiết dạy các tổ Lý/Hóa/Sinh vs Địa/GDKTPL trước khi chốt phân lớp.</div>` : ''}
              <div class="table-box">
                <table>
                  <thead><tr><th>Tổ hợp môn lớp 10</th><th>Số HS đăng ký</th><th>Số lớp mở</th><th>Sĩ số TB/lớp</th></tr></thead>
                  <tbody>${rows}</tbody>
                </table>
              </div>
              <div class="actions">
                <button type="button" id="btn-copy-combo" class="primary">Sao chép bảng dự kiến phân lớp</button>
              </div>
            </div>
          `;
        }

        bodyHtml = `<section class="stack"><div class="role-tabs">${toolTabs}</div>${toolBody}</section>`;
      } else if (activeTab === 'sops') {
        const sop = SOPS.find(s => s.id === activeSop) || SOPS[0];
        const listHtml = SOPS.map(s => `
          <button type="button" class="sop-item" data-sop="${s.id}" aria-pressed="${s.id === sop.id}">
            <small>${H.esc(s.tag)}</small>
            <strong>${H.esc(s.title)}</strong>
          </button>
        `).join('');
        bodyHtml = `
          <div class="sop-layout">
            <div class="sop-list" role="group" aria-label="Danh sách quy trình THPT">${listHtml}</div>
            <article class="panel stack" style="margin-bottom:0">
              <p class="eyebrow">${H.esc(sop.tag)}</p>
              <h2>${H.esc(sop.title)}</h2>
              <p class="muted">${H.esc(sop.summary)}</p>
              <h3>Các bước thực hiện chuẩn</h3>
              <ol class="sop-steps">${sop.steps.map(x => `<li>${H.esc(x)}</li>`).join('')}</ol>
              <div class="grid" style="margin:.4rem 0">
                <div class="role-card"><span class="role-step">Hồ sơ &amp; biểu mẫu cần có</span><ul class="list-clean">${sop.docs.map(x => `<li>${H.esc(x)}</li>`).join('')}</ul></div>
                <div class="role-card" style="background:var(--warn-bg);border-color:var(--warn-border)"><span class="role-step" style="color:var(--warn-ink)">Lỗi thường gặp cần tránh</span><ul class="list-clean">${sop.mistakes.map(x => `<li>${H.esc(x)}</li>`).join('')}</ul></div>
              </div>
              <div class="prompt-box">
                <div class="bar-between" style="margin-bottom:.5rem"><strong style="color:#fde68a">Câu lệnh AI hỗ trợ (R-C-T-I-F · Đã ẩn danh)</strong><button type="button" class="btn-copy-sop">Sao chép câu lệnh</button></div>
                <pre>${H.esc(sop.prompt)}</pre>
              </div>
            </article>
          </div>
        `;
      } else if (activeTab === 'prompts') {
        const tpl = PROMPT_TEMPLATES.find(p => p.id === activePromptId) || PROMPT_TEMPLATES[0];
        const curVals = {};
        tpl.fields.forEach(f => { curVals[f.k] = promptVals[tpl.id + ':' + f.k] ?? f.def; });
        const assembled = tpl.build(curVals);
        const listHtml = PROMPT_TEMPLATES.map(p => `
          <button type="button" class="sop-item" data-pid="${p.id}" aria-pressed="${p.id === tpl.id}">
            <small>${H.esc(p.cat)}</small>
            <strong>${H.esc(p.title)}</strong>
          </button>
        `).join('');
        const fieldsHtml = tpl.fields.map(f => `
          <label class="stack" style="gap:.3rem">
            <span style="font-weight:650;font-size:.88rem">${H.esc(f.label)}</span>
            <input class="p-field" data-fkey="${f.k}" value="${H.esc(curVals[f.k])}">
          </label>
        `).join('');
        bodyHtml = `
          <div class="sop-layout">
            <div class="sop-list" role="group" aria-label="Chọn mẫu câu lệnh AI">${listHtml}</div>
            <article class="panel stack" style="margin-bottom:0">
              <p class="eyebrow">Bộ lắp ghép câu lệnh R-C-T-I-F · ${H.esc(tpl.cat)}</p>
              <h2>${H.esc(tpl.title)}</h2>
              <p class="muted">Điền nhanh 3 thông tin đặc thù của trường bạn — câu lệnh hoàn chỉnh bên dưới sẽ tự động cập nhật để sao chép 1 chạm.</p>
              <div class="grid" style="margin:.2rem 0">${fieldsHtml}</div>
              <div class="prompt-box">
                <div class="bar-between" style="margin-bottom:.5rem"><strong style="color:#fde68a">Câu lệnh hoàn chỉnh (sẵn sàng dán vào Gemini / ChatGPT)</strong><button type="button" class="btn-copy-sop" id="btn-copy-tpl">Sao chép câu lệnh</button></div>
                <pre id="tpl-preview">${H.esc(assembled)}</pre>
              </div>
            </article>
          </div>
        `;
      } else if (activeTab === 'calendar') {
        const cur = CALENDAR.find(c => c.m === activeMonth) || CALENDAR[0];
        const mBtns = CALENDAR.map(c => `<button type="button" class="month-btn" data-m="${c.m}" aria-pressed="${c.m === activeMonth}">${H.esc(c.name)}</button>`).join('');
        const items = cur.tasks.map((t, i) => {
          const cid = `m${cur.m}-${i}`;
          const chk = local.calDone.includes(cid);
          return `<label class="check-line"><input type="checkbox" class="cal-chk" data-cid="${cid}"${chk ? ' checked' : ''}><span>${H.esc(t)}</span></label>`;
        }).join('');
        bodyHtml = `
          <section class="panel stack">
            <p class="eyebrow">Chu kỳ năm học THPT (Tháng 8 → Tháng 7)</p>
            <h2>Lịch việc quản trị số trọng tâm theo tháng</h2>
            <div class="month-grid">${mBtns}</div>
            <div class="scenario-box">
              <strong>${H.esc(cur.name)} — ${H.esc(cur.theme)}</strong>
              <div class="stack" style="margin-top:.75rem;gap:.5rem">${items}</div>
            </div>
          </section>
        `;
      } else if (activeTab === 'docs') {
        const q = docQuery.trim().toLowerCase();
        const filtered = SCHOOL_DOCS.filter(d => !q || (d.name + d.group + d.digital + d.owner).toLowerCase().includes(q));
        const rows = filtered.map(d => {
          const chk = local.docsDone.includes(d.id);
          return `
            <tr>
              <td><input type="checkbox" class="doc-chk" data-did="${d.id}"${chk ? ' checked' : ''} style="width:17px;height:17px;accent-color:var(--navy)"></td>
              <td><strong>${H.esc(d.name)}</strong><div class="muted" style="font-size:.82rem">${H.esc(d.group)}</div></td>
              <td>${H.esc(d.digital)}</td>
              <td>${d.paperless ? '<span class="pill done">Bỏ sổ giấy trùng</span>' : '<span class="pill warn">Lưu kèm bản gốc/biên bản</span>'}</td>
              <td>${H.esc(d.owner)}</td>
            </tr>
          `;
        }).join('');
        bodyHtml = `
          <section class="panel stack">
            <div class="bar-between">
              <div>
                <p class="eyebrow">Rà soát hồ sơ điện tử THPT</p>
                <h2>Danh mục hồ sơ quản lý &amp; Trạng thái bãi bỏ sổ giấy</h2>
              </div>
              <input id="doc-q" type="search" placeholder="Lọc hồ sơ..." value="${H.esc(docQuery)}" style="max-width:16rem">
            </div>
            <div class="table-box">
              <table>
                <thead><tr><th>Đã rà</th><th>Tên hồ sơ</th><th>Phương thức số hóa chuẩn</th><th>Bãi bỏ sổ giấy</th><th>Đầu mối</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          </section>
        `;
      } else if (activeTab === 'safety') {
        const cards = TRAFFIC.map(t => `
          <article class="card ${t.cls}">
            <div class="card-meta">${H.esc(t.level)}</div>
            <p class="muted">${H.esc(t.desc)}</p>
            <ul class="list-clean">${t.items.map(i => `<li>${H.esc(i)}</li>`).join('')}</ul>
          </article>
        `).join('');
        bodyHtml = `
          <section class="stack">
            <div class="callout info"><strong>Quy tắc 3 giây trước khi bấm Gửi cho AI:</strong> Nếu đoạn văn bản chứa họ tên thật, SĐT, CCCD hay hồ sơ riêng học sinh → hãy chuyển sang ngăn <strong>Công cụ dùng ngay</strong> để chạy Ẩn danh hóa tự động trước!</div>
            <div class="grid">${cards}</div>
          </section>
        `;
      } else {
        const q = legalQuery.trim().toLowerCase();
        const filtered = LEGAL.filter(l => !q || (l.code + l.status + l.scope).toLowerCase().includes(q));
        const rows = filtered.map(l => `
          <tr>
            <td><strong>${H.esc(l.code)}</strong></td>
            <td><span class="pill${l.badge === 'new' ? ' warn' : ' done'}">${H.esc(l.status)}</span></td>
            <td>${H.esc(l.scope)}</td>
          </tr>
        `).join('');
        bodyHtml = `
          <section class="panel stack">
            <div class="bar-between">
              <div>
                <p class="eyebrow">Tra cứu nhanh căn cứ pháp lý THPT</p>
                <h2>Văn bản pháp quy trọng tâm (cập nhật 2026)</h2>
              </div>
              <input id="legal-q" type="search" placeholder="Tìm số hiệu hoặc từ khóa..." value="${H.esc(legalQuery)}" style="max-width:18rem">
            </div>
            <div class="table-box">
              <table>
                <thead><tr><th>Số hiệu văn bản</th><th>Tình trạng hiệu lực</th><th>Phạm vi áp dụng tại trường THPT</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
            </div>
          </section>
        `;
      }

      root.innerHTML = `
        <section class="stack">
          <section class="hero-panel stack" style="margin-bottom:.25rem">
            <p class="eyebrow">Trợ lý quản trị số · Ngạch CBQL THPT (Tài liệu tham khảo)</p>
            <h1>Trợ lý tác nghiệp quanh năm cho CBQL THPT</h1>
            <p class="muted">Tích hợp 03 công cụ chạy trực tiếp (Ẩn danh AI, Sổ hạn văn bản eOffice, Cân đối 6 Tổ hợp môn lớp 10), 06 quy trình nghiệp vụ THPT, bộ lắp ghép câu lệnh AI R-C-T-I-F, lịch việc 12 tháng và danh mục hồ sơ số hóa.</p>
            <div class="hero-tabs">${tabBar}</div>
          </section>
          ${bodyHtml}
        </section>
      `;

      // Wire main tabs
      root.querySelectorAll('.hero-tab').forEach(btn => {
        btn.onclick = () => { activeTab = btn.dataset.atab; draw(); };
      });

      // Wire Tools tab
      root.querySelectorAll('[data-tool]').forEach(btn => {
        btn.onclick = () => { activeTool = btn.dataset.tool; draw(); };
      });
      const anonBtn = root.querySelector('#btn-run-anon');
      if (anonBtn) {
        anonBtn.onclick = () => {
          anonInput = root.querySelector('#anon-in').value;
          anonResult = anonymizeText(anonInput);
          draw();
        };
        root.querySelector('#btn-copy-anon').onclick = e => copyText(anonResult.out, e.target);
        root.querySelector('#btn-clear-anon').onclick = () => { anonInput = ''; anonResult = anonymizeText(''); draw(); };
      }
      const dForm = root.querySelector('#dispatch-form');
      if (dForm) {
        dForm.onsubmit = e => {
          e.preventDefault();
          const fd = new FormData(dForm);
          local.dispatches.unshift({
            id: Date.now(),
            code: String(fd.get('code')).trim(),
            title: String(fd.get('title')).trim(),
            owner: String(fd.get('owner')).trim(),
            due: String(fd.get('due')),
            done: false
          });
          saveLocal(); draw();
        };
        root.querySelectorAll('.btn-toggle-d').forEach(b => {
          b.onclick = () => { local.dispatches[Number(b.dataset.didx)].done = !local.dispatches[Number(b.dataset.didx)].done; saveLocal(); draw(); };
        });
        root.querySelectorAll('.btn-del-d').forEach(b => {
          b.onclick = () => { local.dispatches.splice(Number(b.dataset.didx), 1); saveLocal(); draw(); };
        });
        root.querySelector('#btn-copy-dispatch').onclick = e => {
          const lines = ['BÁO CÁO NHANH VĂN BẢN ĐẾN / KÝ SỐ eOFFICE:', ...local.dispatches.map(d => `- [${d.done ? 'XONG' : 'HẠN ' + d.due}] ${d.code}: ${d.title} (${d.owner})`)];
          copyText(lines.join('\n'), e.target);
        };
      }
      const maxIn = root.querySelector('#max-per-class');
      if (maxIn) {
        maxIn.onchange = () => { local.maxPerClass = Number(maxIn.value) || 45; saveLocal(); draw(); };
        root.querySelectorAll('.combo-in').forEach(inp => {
          inp.onchange = () => { local.combos[Number(inp.dataset.cidx)].students = Math.max(0, Number(inp.value) || 0); saveLocal(); draw(); };
        });
        root.querySelector('#btn-copy-combo').onclick = e => {
          const maxC = Number(local.maxPerClass) || 45;
          const lines = [`DỰ KIẾN PHÂN LỚP TỔ HỢP MÔN LỚP 10 (≤ ${maxC} HS/lớp):`, ...local.combos.map(cb => `- ${cb.name}: ${cb.students} HS → ${cb.students ? Math.ceil(cb.students / maxC) : 0} lớp`)];
          copyText(lines.join('\n'), e.target);
        };
      }

      // Wire SOPs
      root.querySelectorAll('.sop-item[data-sop]').forEach(btn => {
        btn.onclick = () => { activeSop = btn.dataset.sop; draw(); };
      });
      const sopCopy = root.querySelector('.btn-copy-sop:not(#btn-copy-tpl)');
      if (sopCopy) {
        const sop = SOPS.find(s => s.id === activeSop) || SOPS[0];
        sopCopy.onclick = () => copyText(sop.prompt, sopCopy);
      }

      // Wire Interactive Prompt Builder
      root.querySelectorAll('.sop-item[data-pid]').forEach(btn => {
        btn.onclick = () => { activePromptId = btn.dataset.pid; draw(); };
      });
      const tplPreview = root.querySelector('#tpl-preview');
      if (tplPreview) {
        const tpl = PROMPT_TEMPLATES.find(p => p.id === activePromptId) || PROMPT_TEMPLATES[0];
        root.querySelectorAll('.p-field').forEach(inp => {
          inp.oninput = () => {
            promptVals[tpl.id + ':' + inp.dataset.fkey] = inp.value;
            const vals = {};
            tpl.fields.forEach(f => { vals[f.k] = promptVals[tpl.id + ':' + f.k] ?? f.def; });
            tplPreview.textContent = tpl.build(vals);
          };
        });
        root.querySelector('#btn-copy-tpl').onclick = e => copyText(tplPreview.textContent, e.target);
      }

      // Wire Calendar
      root.querySelectorAll('.month-btn').forEach(btn => {
        btn.onclick = () => { activeMonth = Number(btn.dataset.m); draw(); };
      });
      root.querySelectorAll('.cal-chk').forEach(cb => {
        cb.onchange = () => {
          const id = cb.dataset.cid;
          if (cb.checked) local.calDone = [...new Set([...local.calDone, id])];
          else local.calDone = local.calDone.filter(x => x !== id);
          saveLocal();
        };
      });

      // Wire Docs & Legal Search
      const docQ = root.querySelector('#doc-q');
      if (docQ) {
        docQ.oninput = () => {
          docQuery = docQ.value;
          draw();
          const el = root.querySelector('#doc-q');
          if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
        };
        root.querySelectorAll('.doc-chk').forEach(cb => {
          cb.onchange = () => {
            const id = cb.dataset.did;
            if (cb.checked) local.docsDone = [...new Set([...local.docsDone, id])];
            else local.docsDone = local.docsDone.filter(x => x !== id);
            saveLocal();
          };
        });
      }
      const legQ = root.querySelector('#legal-q');
      if (legQ) {
        legQ.oninput = () => {
          legalQuery = legQ.value;
          draw();
          const el = root.querySelector('#legal-q');
          if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
        };
      }
    }

    draw();
  };
})();
