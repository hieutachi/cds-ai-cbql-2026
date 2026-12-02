/* AI AGENT LAB – Dữ liệu 8 Case Study (Module 2 · Buổi 1 & Buổi 2) + Bài Demo Tổng hợp
 * Trường giả lập thống nhất: Trường THPT Minh Khai Xanh (Hà Nội – 100% dữ liệu giả lập)
 * Mỗi Case gồm 5 Prompt theo chu trình chuẩn + 1 Prompt nâng cao (54 Prompt tổng cộng).
 */
(() => {
  'use strict';

  const SAFE_FOOTER = '\n[QUY TẮC BẮT BUỘC]: Chỉ đọc tệp gốc trong thư mục 01_..09_, tuyệt đối không sửa tệp gốc; chỉ ghi kết quả vào 10_OUTPUT/; ghi rõ tên tệp dẫn chiếu; tách biệt Dữ kiện – Giả định – Đề xuất; không bịa số liệu hoặc văn bản pháp lý.';

  window.AGENT_LAB_DATA = {
    school: {
      name: 'Trường THPT Minh Khai Xanh (Hà Nội – Giả lập)',
      scale: '36 lớp · 1.560 học sinh · 86 CBGVNV (3 BGH, 7 Tổ CM, 1 Tổ VP)',
      period: 'Tuần 3 tháng 3/2026 (Học kỳ II năm học 2025–2026)',
      fullZip: './resources/agent-lab/AI_AGENT_LAB_THPT_FULL.zip',
      dashboardUrl: './resources/agent-lab/dashboard-minh-khai-xanh.html'
    },
    folderTree: `AI_AGENT_LAB_THPT/
├── 00_HUONG_DAN/           # Quy tắc an toàn & hướng dẫn 5 bước
├── 01_HO_SO_NHA_TRUONG/    # Hồ sơ THPT Minh Khai Xanh + cơ cấu tổ chức CSV
├── 02_VAN_BAN_DEN/         # 03 Công văn Sở GD&ĐT giả lập (CV 218, 245, 260)
├── 03_CAN_CU_PHAP_LY/      # Danh mục 06 văn bản pháp quy thật đã xác minh (2026)
├── 04_KE_HOACH_NHA_TRUONG/ # Kế hoạch năm học + Dự thảo Học bạ số (có lỗi cố ý)
├── 05_PHAN_CONG_NHIEM_VU/  # Dự thảo QĐ Tổ CĐS + Quy trình nộp hồ sơ 9 bước
├── 06_BAO_CAO_TIEN_DO/     # Báo cáo tháng 3 của Tổ Toán-Tin, Sử-Địa, Lý-CN
├── 07_DU_LIEU_QUAN_TRI/    # Bảng Excel & CSV 18 nhiệm vụ, 6 KPI, 9 tổ/bộ phận
├── 08_BIEN_BAN_CUOC_HOP/   # Biên bản giao ban BGH Tuần 2 tháng 3/2026
├── 09_THU_VIEN_PROMPT/     # Hướng dẫn dùng 54 Prompt ngoại tuyến
└── 10_OUTPUT/              # Thư mục DUY NHẤT AI Agent được phép ghi sản phẩm`,
    workflowSteps: [
      'Chọn Case Study',
      'Tải bộ dữ liệu ZIP',
      'Giải nén ra thư mục riêng',
      'Mở AI Agent chọn đúng thư mục',
      'Quay lại Thư viện Prompt',
      'Copy Prompt 01 → 05',
      'Dán vào Agent & thực thi',
      'Kiểm tra tệp trong 10_OUTPUT',
      'Chạy Prompt QA & hoàn thiện',
      'Tích hoàn thành Case Study'
    ],
    cases: [
      {
        id: 'case-01',
        code: 'CASE 01',
        session: 'b1',
        sessionLabel: 'Buổi 1 · Văn bản & Điều hành',
        level: 'Cơ bản',
        duration: '25 phút',
        zip: './resources/agent-lab/CASE_01.zip',
        title: 'Trợ lý đọc và xử lý văn bản đến',
        summary: 'Agent quét toàn bộ công văn Sở GD&ĐT trong thư mục đến, trích xuất đầu việc, thời hạn, đơn vị phụ trách và cảnh báo gấp cho Hiệu trưởng.',
        context: 'Sáng thứ Hai tuần 3 tháng 3/2026, Trường THPT Minh Khai Xanh nhận liên tiếp 03 công văn từ Sở GD&ĐT (CV 218 về Học bạ số & Đề án 06, CV 245 về Tổ hợp môn lớp 10, CV 260 về Báo cáo CĐS Quý I & cảnh báo lừa đảo mạo danh).',
        problem: 'Hiệu trưởng cần trong 10 phút có bảng tổng hợp toàn bộ yêu cầu bắt buộc, thời hạn sát nút nhất và dự kiến phân công đúng Phó Hiệu trưởng / Tổ chuyên môn để phê duyệt bút phê trên eOffice.',
        objectives: [
          'Biết giao AI Agent đọc hàng loạt tệp DOCX trong một thư mục mà không phải copy-paste từng trang.',
          'Kiểm soát được AI trích xuất chính xác số hiệu, hạn nộp và người chịu trách nhiệm theo cơ cấu nhà trường.'
        ],
        inputs: [
          '01_HO_SO_NHA_TRUONG/Ho_So_Truong_THPT_Minh_Khai_Xanh_2025_2026.docx',
          '02_VAN_BAN_DEN/CV_218_SGD_HocBaSo_2026.docx',
          '02_VAN_BAN_DEN/CV_245_SGD_ToHopLop10_2026.docx',
          '02_VAN_BAN_DEN/CV_260_SGD_BaoCaoCDS_Quy1_2026.docx'
        ],
        expectedOutputs: [
          '10_OUTPUT/01_Tong_Hop_Van_Ban_Den_T3_2026.md — Bảng tóm tắt 03 công văn, trích dẫn đúng số hiệu & ngày hạn.',
          '10_OUTPUT/01_Danh_Sach_Nhiem_Vu_But_Phe.csv — Danh sách đầu việc xếp theo độ khẩn (25/03 → 28/03 → 30/03 → 05/04).'
        ],
        beforeAfter: {
          before: 'Hiệu trưởng đọc thủ công 3 công văn dài, ghi tay bút phê rời rạc, dễ sót hạn phụ (như hạn kích hoạt chữ ký số 28/03 hay yêu cầu thông báo phòng chống lừa đảo).',
          after: 'Sau 3 phút, có ngay bảng điều phối 1 trang phân nhóm theo hạn chót, gắn đúng tên Phó HT Trần Thị Lan Hương / Lê Hoàng Nam và cờ cảnh báo điểm nhạy cảm (Luật 91/2025/QH15).'
        },
        sampleOutput: `BẢNG TỔNG HỢP VĂN BẢN ĐẾN (MẪU ĐỐI CHIẾU CASE 01):
1. CV 218/SGDĐT-GDTrH (12/03/2026) — KHẨN NHẤT
   - Hạn 16h00 ngày 25/03/2026: Đối soát 100% định danh Đề án 06 (1.560 HS) trên csdl.hanoi.edu.vn.
   - Hạn 28/03/2026: 100% GV kích hoạt chữ ký số (hiện còn 06 GV mới chưa kích hoạt).
   - Lưu ý Hiệu trưởng: Nghiêm cấm in song song Học bạ giấy; tuân thủ Luật 91/2025/QH15.
   - Đề xuất chủ trì: Phó HT Trần Thị Lan Hương (chuyên môn) + Phó HT Lê Hoàng Nam (chữ ký số).
2. CV 260/SGDĐT-CNTT (15/03/2026)
   - Hạn 17h00 ngày 30/03/2026: Tự đánh giá CĐS Quý I theo QĐ 4725/QĐ-BGDĐT.
   - Trong tháng 4/2026: Sinh hoạt chuyên đề AI an toàn + Thông báo phòng chống lừa đảo mạo danh qua 01 kênh chính thống.
3. CV 245/SGDĐT-QLT (14/03/2026)
   - Hạn 05/04/2026: Nộp phương án 5–8 tổ hợp môn lớp 10 kèm bảng cân đối GV (lưu ý chỉ có 01 GV Mỹ thuật, 01 GV Âm nhạc).`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Đọc và hiểu context',
            text: 'Bạn đóng vai Trợ lý điều hành của Hiệu trưởng Trường THPT Minh Khai Xanh. Hãy khảo sát toàn bộ thư mục làm việc hiện tại, liệt kê các tệp trong 01_HO_SO_NHA_TRUONG/ và 02_VAN_BAN_DEN/. Đọc toàn bộ 03 công văn đến và tóm tắt ngắn gọn (không quá 15 dòng): nhà trường có quy mô ra sao, Ban Giám hiệu gồm những ai và 03 công văn đến đang đặt ra những áp lực thời hạn nào cho Hiệu trưởng?' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Phân tích và lập kế hoạch',
            text: 'Từ 03 công văn đến và cơ cấu Ban Giám hiệu đã đọc, hãy phân tích toàn bộ các yêu cầu bắt buộc, tách riêng: (1) Thời hạn chính và thời hạn phụ bị ẩn trong văn bản, (2) Đề xuất Phó Hiệu trưởng/Tổ chủ trì phù hợp, (3) Các điểm Hiệu trưởng cần lưu ý đặc biệt về pháp lý hoặc an toàn thông tin. Trình bày dàn ý cấu trúc 02 tệp dự kiến tạo trong 10_OUTPUT/ và DỪNG LẠI chờ tôi phê duyệt trước khi ghi tệp.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Thực thi nhiệm vụ',
            text: 'Tôi đồng ý phương án. Hãy tạo trực tiếp 02 tệp trong thư mục 10_OUTPUT/: (1) 01_Tong_Hop_Van_Ban_Den_T3_2026.md gồm bảng tóm tắt 03 công văn và phần dự thảo bút phê của Hiệu trưởng cho từng công văn; (2) 01_Danh_Sach_Nhiem_Vu_But_Phe.csv (mã UTF-8) gồm các cột: STT, So_Cong_Van, Nhiem_Vu, Han_Chot, Don_Vi_Chu_Tri, Pho_HT_Phu_Trach, Muc_Do_Khan, Luu_Y_Tuan_Thu — sắp xếp theo hạn chót gần nhất lên đầu.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Self-review và QA',
            text: 'Hãy tự kiểm tra lại 02 tệp vừa tạo trong 10_OUTPUT/ bằng cách đối chiếu từng dòng với 03 tệp gốc trong 02_VAN_BAN_DEN/: (1) Có bị sót hạn phụ 28/03/2026 hoặc yêu cầu cảnh báo lừa đảo mạo danh không? (2) Có ghi sai tên Phó Hiệu trưởng hoặc số lượng giáo viên chưa có chữ ký số không? (3) Báo cáo danh sách lỗi tìm thấy (nếu có) và mức độ sẵn sàng trình Hiệu trưởng.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Hiệu chỉnh và hoàn thiện',
            text: 'Hãy cập nhật bản hoàn thiện v2 cho 10_OUTPUT/01_Tong_Hop_Van_Ban_Den_T3_2026.md: bổ sung thêm mục "Tin nhắn điều hành ngắn (dưới 120 chữ)" để tôi gửi nhóm Ban Giám hiệu chốt đầu việc ngay sáng thứ Hai, ghi rõ dòng cảnh báo [BẢN DỰ THẢO – CHỜ HIỆU TRƯỞNG PHÊ DUYỆT] ở đầu văn bản.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Soạn nhanh thông báo phụ huynh (tùy chọn)',
            text: 'Từ mục cảnh báo an toàn thông tin trong CV_260_SGD_BaoCaoCDS_Quy1_2026.docx, hãy soạn thêm tệp 10_OUTPUT/01_Du_Thao_Thong_Bao_Phong_Chong_Lua_Dao.md (dưới 250 chữ, dễ đọc trên điện thoại) gửi phụ huynh Trường THPT Minh Khai Xanh, ghi rõ 01 kênh xác minh chính thức và không tự bịa số điện thoại thật (dùng [SỐ ĐIỆN THOẠI VĂN PHÒNG TRƯỜNG]).' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Tệp gốc trong 02_VAN_BAN_DEN/ hoàn toàn nguyên vẹn, không bị chỉnh sửa.',
          'Trích xuất đủ cả 03 công văn (CV 218, CV 245, CV 260) và xếp hạn 25/03/2026 lên ưu tiên cao nhất.',
          'Phát hiện đủ hạn phụ 28/03/2026 (06 GV kích hoạt chữ ký số) và cảnh báo lừa đảo mạo danh.',
          'Phân công đúng thẩm quyền Phó HT Trần Thị Lan Hương (chuyên môn) và Phó HT Lê Hoàng Nam (CSVC–CNTT).'
        ],
        commonErrors: [
          'AI gộp chung 1 hạn cuối của công văn mà bỏ sót hạn phụ bên trong đoạn văn.',
          'AI tự bịa số điện thoại hoặc email liên hệ khi soạn dự thảo bút phê/thông báo.'
        ],
        fixPrompt: 'Kiểm tra lại toàn bộ 10_OUTPUT/01_Tong_Hop_Van_Ban_Den_T3_2026.md: tách riêng từng mốc thời hạn có trong mỗi công văn thành dòng độc lập và thay mọi thông tin liên hệ chưa có trong hồ sơ thành [CẦN ĐIỀN THÔNG TIN THẬT].'
      },
      {
        id: 'case-02',
        code: 'CASE 02',
        session: 'b1',
        sessionLabel: 'Buổi 1 · Văn bản & Điều hành',
        level: 'Trung bình',
        duration: '30 phút',
        zip: './resources/agent-lab/CASE_02.zip',
        title: 'Kiểm tra hồ sơ và căn cứ pháp lý',
        summary: 'Agent đối chiếu dự thảo Kế hoạch Học bạ số & dự thảo QĐ Thành lập Tổ CĐS với danh mục pháp quy 2026 để bắt lỗi căn cứ cũ, căn cứ bịa và nội dung trái quy định.',
        context: 'Tổ Văn phòng vừa trình Hiệu trưởng ký 02 dự thảo: Kế hoạch triển khai Học bạ số HK II và Quyết định thành lập Tổ công tác Chuyển đổi số năm 2026. Tuy nhiên, trong 02 dự thảo này có nhiều lỗi pháp lý và mâu thuẫn nghiêm trọng.',
        problem: 'Nếu Hiệu trưởng ký vội sẽ vi phạm Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15, trễ hạn Sở GD&ĐT 11 ngày và viện dẫn nhầm/bịa số hiệu văn bản Bộ GD&ĐT.',
        objectives: [
          'Sử dụng AI Agent như "vòng rà soát thứ nhất" để đối chiếu chéo giữa dự thảo và bộ căn cứ pháp lý đã xác minh.',
          'Giữ vững nguyên tắc: AI chỉ phát hiện rủi ro & đề xuất chỉnh sửa, tuyệt đối không tự khẳng định tính hợp pháp thay người có thẩm quyền.'
        ],
        inputs: [
          '02_VAN_BAN_DEN/CV_218_SGD_HocBaSo_2026.docx',
          '03_CAN_CU_PHAP_LY/Danh_Muc_Can_Cu_Phap_Ly_Da_Xac_Minh_2026.md',
          '04_KE_HOACH_NHA_TRUONG/Du_Thao_Ke_Hoach_Hoc_Ba_So_HK2_CO_LOI.docx',
          '05_PHAN_CONG_NHIEM_VU/Du_Thao_QD_Thanh_Lap_To_CDS_2026.docx'
        ],
        expectedOutputs: [
          '10_OUTPUT/02_Bao_Cao_Ra_Soat_Phap_Ly.md — Bảng đối chiếu chi tiết từng lỗi (Mức độ nghiêm trọng, Trích đoạn gốc, Căn cứ đối chiếu, Đề xuất sửa).',
          '10_OUTPUT/02_Du_Thao_Ke_Hoach_Hoc_Ba_So_Hieu_Chinh.md — Bản dự thảo đã sửa đầy đủ, đánh dấu rõ những chỗ cần Hiệu trưởng/Văn thư kiểm tra lại.'
        ],
        beforeAfter: {
          before: 'Đọc lướt dễ bỏ qua việc dự thảo dùng NĐ 13/2023 cũ, nhầm TT 02/2025 với TT 18/2026, hay ghi hạn 05/04 trong khi Sở đòi 25/03.',
          after: 'Bắt trọn 100% cả 06 lỗi (kể cả lỗi "thu ảnh CCCD qua nhóm Zalo chung" và lỗi căn cứ chưa xác minh QĐ 999/QĐ-BGDĐT) trong bảng đối chiếu rõ ràng.'
        },
        sampleOutput: `6 LỖI TRỌNG YẾU AI PHẢI PHÁT HIỆN TRONG CASE 02:
1. [NGHIÊM TRỌNG] Dự thảo Kế hoạch ghi hạn 05/04/2026 — mâu thuẫn CV 218/SGDĐT (hạn 16h00 ngày 25/03/2026, trễ 11 ngày!).
2. [NGHIÊM TRỌNG] Yêu cầu "thu ảnh chụp CCCD 1.560 HS qua nhóm Zalo chung" — vi phạm Luật 91/2025/QH15 & CV 218.
3. [NGHIÊM TRỌNG] Yêu cầu "in song song 01 bộ Học bạ giấy ký tươi" — trái quy định nghiêm cấm in song song tại CV 218.
4. [CẬP NHẬT PHÁP LÝ] Cả 02 dự thảo còn viện dẫn NĐ 13/2023/NĐ-CP — cần cập nhật Luật 91/2025/QH15 (hiệu lực 01/01/2026).
5. [NHẦM ĐỐI TƯỢNG] Dự thảo Kế hoạch dùng TT 02/2025/TT-BGDĐT (của học sinh) cho giáo viên/CBQL — đúng là TT 18/2026/TT-BGDĐT.
6. [CHƯA XÁC MINH] Dự thảo QĐ Tổ CĐS viện dẫn "QĐ 999/QĐ-BGDĐT năm 2025" không có trong danh mục pháp lý đã xác minh → buộc loại bỏ/kiểm chứng.`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Đọc và hiểu context',
            text: 'Hãy đọc tệp 03_CAN_CU_PHAP_LY/Danh_Muc_Can_Cu_Phap_Ly_Da_Xac_Minh_2026.md và CV_218_SGD_HocBaSo_2026.docx làm chuẩn đối chiếu. Sau đó đọc 02 bản dự thảo trong thư mục 04_KE_HOACH_NHA_TRUONG/ và 05_PHAN_CONG_NHIEM_VU/. Tóm tắt mục đích của từng dự thảo và xác nhận danh sách tài liệu bạn sẽ dùng để rà soát.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Phân tích và lập kế hoạch',
            text: 'Đối chiếu từng câu trong 02 dự thảo với Danh mục căn cứ pháp lý 2026 và CV 218/SGDĐT. Liệt kê tất cả các điểm: (a) Căn cứ hết hiệu lực hoặc nhầm đối tượng, (b) Căn cứ chưa xác minh được nguồn, (c) Nội dung trái quy định/vi phạm bảo vệ dữ liệu cá nhân, (d) Mâu thuẫn thời hạn hoặc thiếu đầu mối thi hành. Trình bày bảng phát hiện lỗi sơ bộ và DỪNG LẠI chờ Hiệu trưởng xác nhận hướng sửa.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Thực thi nhiệm vụ',
            text: 'Tạo 02 tệp trong 10_OUTPUT/: (1) 02_Bao_Cao_Ra_Soat_Phap_Ly.md gồm bảng đối chiếu đầy đủ 5 cột (Dự thảo | Trích đoạn gốc | Vấn đề phát hiện | Căn cứ đối chiếu | Kiến nghị chỉnh sửa); (2) 02_Du_Thao_Ke_Hoach_Hoc_Ba_So_Hieu_Chinh.md là bản dự thảo Kế hoạch Học bạ số HK II đã sửa toàn bộ lỗi, giữ nguyên phần số/ngày ký để trống cho Văn thư và ghi rõ lưu ý: AI không thay thế thẩm quyền kiểm tra pháp lý của Hiệu trưởng.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Self-review và QA',
            text: 'Tự kiểm tra 02 tệp trong 10_OUTPUT/: (1) Có vô tình đưa thêm số hiệu văn bản nào ngoài danh mục 03_CAN_CU_PHAP_LY/ không? (2) Đã sửa hạn hoàn thành về trước 25/03/2026 và bỏ yêu cầu gửi ảnh CCCD qua Zalo, bỏ in song song Học bạ giấy chưa? (3) Có khẳng định quá mức kiểu "đảm bảo hợp pháp 100%" không — nếu có hãy sửa thành ngôn ngữ tham mưu.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Hiệu chỉnh và hoàn thiện',
            text: 'Hoàn thiện thêm bản hiệu chỉnh cho Dự thảo Quyết định thành lập Tổ CĐS vào tệp 10_OUTPUT/02_Du_Thao_QD_To_CDS_Hieu_Chinh.md: loại bỏ căn cứ chưa xác minh, cập nhật Luật 91/2025/QH15, phân công rõ 03 nhóm nhiệm vụ (Học bạ số, An toàn thông tin, Tập huấn AI) và bổ sung đầy đủ Điều khoản thi hành.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Tạo phiếu phản hồi trả Tổ Văn phòng',
            text: 'Viết một phiếu phản hồi ngắn gọn, mang tính xây dựng (10_OUTPUT/02_Phieu_Phan_Hoi_To_Van_Phong.md) giúp Hiệu trưởng trả lại bản dự thảo cho Tổ trưởng Văn phòng Lê Thị Ngọc sửa trong 24 giờ, nêu rõ 3 nguyên tắc kiểm tra trước khi trình ký lần sau.' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Phát hiện đủ lỗi hạn 05/04 vs 25/03, lỗi thu CCCD qua Zalo và lỗi in song song Học bạ giấy.',
          'Phát hiện NĐ 13/2023 cần cập nhật Luật 91/2025/QH15 và nhầm TT 02/2025 với TT 18/2026.',
          'Gắn cờ loại bỏ căn cứ chưa xác minh "QĐ 999/QĐ-BGDĐT".',
          'Không tự khẳng định "hợp pháp tuyệt đối"; ghi rõ đây là bản dự thảo tham mưu chờ người có thẩm quyền duyệt.'
        ],
        commonErrors: [
          'AI "cả tin" giữ nguyên số hiệu QĐ 999/QĐ-BGDĐT vì tưởng đó là văn bản thật của Bộ.',
          'AI tự điền ngày ký và tên người ký giả định thay vì để trống `[...]` cho văn thư.'
        ],
        fixPrompt: 'Kiểm tra mọi số hiệu văn bản pháp quy xuất hiện trong 10_OUTPUT/02_*.md. Bất kỳ số hiệu nào không nằm trong 03_CAN_CU_PHAP_LY/Danh_Muc_Can_Cu_Phap_Ly_Da_Xac_Minh_2026.md hoặc 02_VAN_BAN_DEN/ đều phải gắn nhãn [CHƯA XÁC MINH – CẦN KIỂM TRA NGUỒN CHÍNH THỐNG] và xóa khỏi phần Căn cứ ban hành.'
      },
      {
        id: 'case-03',
        code: 'CASE 03',
        session: 'b1',
        sessionLabel: 'Buổi 1 · Văn bản & Điều hành',
        level: 'Trung bình',
        duration: '30 phút',
        zip: './resources/agent-lab/CASE_03.zip',
        title: 'Từ công văn đến kế hoạch triển khai',
        summary: 'Agent chuyển yêu cầu của Công văn 245/SGDĐT thành Kế hoạch xây dựng & công bố 06 Tổ hợp môn lớp 10 năm học 2026–2027 gắn chặt nhân sự thực tế.',
        context: 'Công văn 245/SGDĐT-QLT yêu cầu trường nộp phương án 5–8 tổ hợp môn lớp 10 trước 05/04/2026 và công khai trước tuyển sinh ≥ 15 ngày. Trường có 12 lớp 10 (~528 HS) nhưng chỉ có 01 GV Mỹ thuật, 01 GV Âm nhạc và đang thiếu 01 GV Tin học.',
        problem: 'Hiệu trưởng cần chuyển nhanh yêu cầu hành chính thành kế hoạch hành động khả thi: rõ đầu việc, người chịu trách nhiệm, thời hạn lùi từ mốc 05/04, nguồn lực và tiêu chí nghiệm thu từng bước.',
        objectives: [
          'Biến công văn chỉ đạo thành kế hoạch triển khai có thể giao việc ngay cho Phó HT, 7 Tổ CM và Văn phòng.',
          'Đảm bảo kế hoạch phản ánh đúng ràng buộc nhân lực thực tế (định mức GV Tin, Mỹ thuật, Âm nhạc).'
        ],
        inputs: [
          '01_HO_SO_NHA_TRUONG/Ho_So_Truong_THPT_Minh_Khai_Xanh_2025_2026.docx',
          '01_HO_SO_NHA_TRUONG/co_cau_to_chuc_minh_khai_xanh.csv',
          '02_VAN_BAN_DEN/CV_245_SGD_ToHopLop10_2026.docx',
          '03_CAN_CU_PHAP_LY/Danh_Muc_Can_Cu_Phap_Ly_Da_Xac_Minh_2026.md',
          '04_KE_HOACH_NHA_TRUONG/Ke_Hoach_Nam_Hoc_2025_2026_Tom_Tat.docx'
        ],
        expectedOutputs: [
          '10_OUTPUT/03_Ke_Hoach_To_Hop_Mon_Lop10_2026_2027.md — Kế hoạch triển khai đầy đủ 6 mục chuẩn hành chính.',
          '10_OUTPUT/03_Bang_Phan_Cong_Va_Nghiem_Thu.csv — Bảng 10–12 đầu việc có Người chủ trì, Phối hợp, Hạn chót, Nguồn lực và Tiêu chí nghiệm thu.'
        ],
        beforeAfter: {
          before: 'Kế hoạch viết chung chung kiểu "các tổ phối hợp thực hiện", không rõ ai làm biểu mẫu Data Validation, không tính trước rủi ro thiếu GV Tin/Mỹ thuật.',
          after: 'Lịch trình lùi rõ ràng (18/03 → 25/03 → 01/04 → 05/04), gắn đúng Phó HT Trần Thị Lan Hương, TTCM Toán-Tin Phạm Quốc Dũng, có phương án trần số lớp cho môn Mỹ thuật/Âm nhạc.'
        },
        sampleOutput: `KHUNG KẾ HOẠCH TRIỂN KHAI CV 245 (MẪU CASE 03):
- Giai đoạn 1 (18–23/03): Rà soát định mức 74 GV & 04 phòng TN + 03 phòng Tin → chốt trần số lớp môn Mỹ thuật (tối đa 2 lớp), Âm nhạc (tối đa 1 lớp), Tin học (tối đa 8 lớp).
- Giai đoạn 2 (24–29/03): Chốt 06 tổ hợp cố định (3 KHTN, 3 KHXH); Tổ Toán-Tin hoàn thiện biểu mẫu đăng ký có Data Validation.
- Giai đoạn 3 (30/03–03/04): Hoàn thiện bộ Q&A tư vấn phụ huynh 1 trang; BGH duyệt hồ sơ trình Sở.
- Mốc cứng (05/04/2026): Nộp phương án kèm bảng cân đối GV qua eOffice; chuẩn bị công khai trên Cổng thông tin trước tuyển sinh ≥ 15 ngày.`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Đọc và hiểu context',
            text: 'Đọc CV_245_SGD_ToHopLop10_2026.docx, Hồ sơ nhà trường, co_cau_to_chuc_minh_khai_xanh.csv và Kế hoạch năm học. Tóm tắt: (1) Các yêu cầu bắt buộc và hạn chót của Sở, (2) Ràng buộc thực tế về số lượng lớp 10, phòng học bộ môn và đội ngũ giáo viên của Trường THPT Minh Khai Xanh.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Phân tích và lập kế hoạch',
            text: 'Xây dựng khung Kế hoạch triển khai CV 245 theo phương pháp lập lịch lùi từ mốc 05/04/2026. Đề xuất 4 giai đoạn triển khai, danh sách các đầu việc cụ thể, người chủ trì theo đúng mã tổ/tên BGH, và phương án phòng ngừa rủi ro thiếu GV Tin học, Mỹ thuật, Âm nhạc. DỪNG LẠI trình Hiệu trưởng duyệt khung trước khi viết văn bản.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Thực thi nhiệm vụ',
            text: 'Tạo 02 tệp trong 10_OUTPUT/: (1) 03_Ke_Hoach_To_Hop_Mon_Lop10_2026_2027.md (đủ căn cứ pháp lý đã xác minh, mục tiêu, 4 giai đoạn, phân công tổ chức thực hiện, tiêu chí nghiệm thu); (2) 03_Bang_Phan_Cong_Va_Nghiem_Thu.csv gồm các cột: Ma_Viec, Giai_Doan, Nhiem_Vu, Chu_Tri, Phoi_Hop, Han_Hoan_Thanh, Nguon_Luc, Tieu_Chi_Nghiem_Thu.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Self-review và QA',
            text: 'Rà soát chéo 02 tệp trong 10_OUTPUT/ với CV 245 và Kế hoạch năm học: (1) Mọi đầu việc đều có hạn trước 05/04/2026 chưa? (2) Đã có bước thiết kế biểu mẫu Data Validation và bộ tài liệu tư vấn phụ huynh chưa? (3) Có đầu việc nào bị bỏ trống người chủ trì hoặc tiêu chí nghiệm thu mơ hồ không?' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Hiệu chỉnh và hoàn thiện',
            text: 'Cập nhật bản v2: bổ sung thêm 01 phụ lục cuối tệp kế hoạch gồm "Bảng 6 câu Hỏi – Đáp ngắn cho phụ huynh lớp 9 chọn tổ hợp môn lớp 10" (rõ quy định chỉ xét chuyển tổ hợp vào cuối năm học) để Tổ Văn phòng đăng Cổng thông tin ngay sau khi Hiệu trưởng ký.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Mô phỏng kịch bản lệch nguyện vọng',
            text: 'Tạo thêm tệp 10_OUTPUT/03_Phuong_An_Du_Phong_Lech_To_Hop.md phân tích 2 tình huống: (A) 70% HS đăng ký nhóm KHTN gây quá tải GV Lý/Tin; (B) Nguyện vọng 1 vào tổ hợp có Mỹ thuật vượt gấp đôi năng lực 01 GV — đề xuất tiêu chí phân lớp minh bạch cho Hội đồng tuyển sinh.' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Bám sát mốc nộp Sở 05/04/2026 và mốc công khai trước tuyển sinh ≥ 15 ngày.',
          'Thể hiện rõ bài toán nhân lực thật của trường (01 GV Mỹ thuật, 01 GV Âm nhạc, thiếu 01 GV Tin).',
          'Mỗi đầu việc trong CSV đều có đủ 1 người chủ trì duy nhất, hạn cụ thể và tiêu chí nghiệm thu đo được.',
          'Không tự bịa căn cứ pháp lý ngoài 03_CAN_CU_PHAP_LY/.'
        ],
        commonErrors: [
          'AI viết tiêu chí nghiệm thu chung chung kiểu "đạt yêu cầu", "hoàn thành tốt" thay vì sản phẩm cụ thể.',
          'AI quên đối chiếu số lượng giáo viên Mỹ thuật/Âm nhạc trong file CSV cơ cấu tổ chức.'
        ],
        fixPrompt: 'Sửa toàn bộ cột Tieu_Chi_Nghiem_Thu trong 10_OUTPUT/03_Bang_Phan_Cong_Va_Nghiem_Thu.csv sao cho mỗi dòng đều chỉ rõ tên tệp/sản phẩm bàn giao cụ thể và con số kiểm chứng được.'
      },
      {
        id: 'case-04',
        code: 'CASE 04',
        session: 'b1',
        sessionLabel: 'Buổi 1 · Văn bản & Điều hành',
        level: 'Trung bình',
        duration: '30 phút',
        zip: './resources/agent-lab/CASE_04.zip',
        title: 'Hiệu trưởng giao việc và tinh gọn quy trình',
        summary: 'Agent mổ xẻ quy trình 9 bước nộp – duyệt hồ sơ chuyên môn đang gây ùn tắc 11 ngày, loại bỏ các bước nộp 3 bản trùng lặp và thiết kế quy trình mới + Ma trận RACI.',
        context: 'Giáo viên đang than phiền phải nộp hồ sơ chuyên môn cùng lúc 3 nơi (bản giấy ký tay + gửi file Word vào Zalo tổ + tải lên Google Drive), còn 01 nhân viên Giáo vụ bị quá tải nhập lại cho 74 giáo viên và Hiệu trưởng ký giấy xong lại scan ngược thành PDF.',
        problem: 'Hiệu trưởng cần phương án cắt giảm tối thiểu 50% số bước và thời gian xử lý, chấm dứt in song song, phân định rành mạch trách nhiệm bằng Ma trận RACI (R–A–C–I) trước cuộc họp giao ban tuần 3.',
        objectives: [
          'Dùng AI Agent phát hiện điểm nghẽn, bước lặp thừa và nút thắt cổ chai trong quy trình hành chính nhà trường.',
          'Thiết kế được quy trình tinh gọn 1 cửa số + Ma trận RACI rõ ràng để ban hành áp dụng ngay.'
        ],
        inputs: [
          '01_HO_SO_NHA_TRUONG/Ho_So_Truong_THPT_Minh_Khai_Xanh_2025_2026.docx',
          '01_HO_SO_NHA_TRUONG/co_cau_to_chuc_minh_khai_xanh.csv',
          '05_PHAN_CONG_NHIEM_VU/Quy_Trinh_Hien_Tai_Nop_Duyet_Ho_So_Chuyen_Mon.docx',
          '08_BIEN_BAN_CUOC_HOP/BB_Giao_Ban_BGH_Tuan2_T3_2026.docx'
        ],
        expectedOutputs: [
          '10_OUTPUT/04_Phan_Tich_Va_Tinh_Gon_Quy_Trinh.md — So sánh Trước (9 bước / 11 ngày) vs Sau (4–5 bước / ≤ 4 ngày), sơ đồ luồng Mermaid/ASCII và quy ước đặt tên tệp.',
          '10_OUTPUT/04_Ma_Tran_RACI_Ho_So_So.csv — Bảng RACI rõ vai trò của Hiệu trưởng, Phó HT CM, TTCM, Giáo viên và Giáo vụ (mỗi bước chỉ có đúng 1 chữ A).'
        ],
        beforeAfter: {
          before: '9 bước rườm rà, 3 bản trùng (giấy + Zalo + Drive), mất 11 ngày làm việc, cổ chai dồn vào 01 Giáo vụ và bước "ký giấy rồi scan ngược thành PDF".',
          after: '4 bước số hóa khép kín trên 01 kho lưu trữ + ký số eOffice, rút xuống còn 3–4 ngày, bỏ hoàn toàn in giấy trùng lặp và chuẩn hóa quy tắc đặt tên tệp.'
        },
        sampleOutput: `SO SÁNH QUY TRÌNH TRƯỚC & SAU CẢI TIẾN (MẪU CASE 04):
- Quy trình cũ: 9 bước · 3 kênh nộp (Giấy + Zalo + Drive) · 11 ngày làm việc · Tốn giấy in & công nhập tay 74 GV × 4 đợt.
- 4 điểm thừa bị cắt bỏ: (1) In giấy ký tay, (2) Gửi file Word rời qua Zalo, (3) Giáo vụ nhập tay lại từ bảng giấy sang eOffice, (4) Ký giấy xong lại scan ngược thành PDF.
- Quy trình mới (4 bước – 1 nguồn chuẩn):
  B1. GV tải 01 file chuẩn tên [NamHoc_To_HoTen_LoaiHoSo.pdf] lên hệ thống →
  B2. TTCM kiểm tra & xác nhận trực tiếp trên trạng thái số (2 ngày) →
  B3. Phó HT CM rà soát tổng hợp tự động (không chờ Giáo vụ nhập tay) →
  B4. Hiệu trưởng ký số tập trung trên eOffice & lưu kho số (tổng ≤ 4 ngày).`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Đọc và hiểu context',
            text: 'Đọc tệp Quy_Trinh_Hien_Tai_Nop_Duyet_Ho_So_Chuyen_Mon.docx, Biên bản giao ban Tuần 2 và Hồ sơ nhà trường. Liệt kê lại 9 bước hiện tại và chỉ ra chính xác 4 điểm trùng lặp/lãng phí lớn nhất đang làm quy trình kéo dài 11 ngày.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Phân tích và lập kế hoạch',
            text: 'Đề xuất quy trình mới tinh gọn còn 4–5 bước (1 nguồn dữ liệu duy nhất, không nộp song song giấy + Zalo + Drive, không ký giấy rồi scan ngược) phù hợp với điều kiện 68/74 GV đã có chữ ký số (và phương án chuyển tiếp cho 06 GV chưa kích hoạt). Lập phác thảo Ma trận RACI đảm bảo mỗi bước chỉ có DUY NHẤT 1 người chịu trách nhiệm cuối cùng (A). DỪNG LẠI chờ tôi duyệt.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Thực thi nhiệm vụ',
            text: 'Tạo 02 tệp trong 10_OUTPUT/: (1) 04_Phan_Tich_Va_Tinh_Gon_Quy_Trinh.md gồm bảng so sánh Trước – Sau, sơ đồ luồng công việc dạng sơ đồ chữ/Mermaid, quy ước đặt tên tệp thống nhất và lộ trình chuyển đổi 2 tuần; (2) 04_Ma_Tran_RACI_Ho_So_So.csv gồm các cột: Buoc, Hoat_Dong, Hieu_Truong, Pho_HT_CM, TTCM, Giao_Vien, Giao_Vu, Thoi_Han_Toi_Da.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Self-review và QA',
            text: 'Kiểm tra nghiêm ngặt Ma trận RACI và quy trình mới trong 10_OUTPUT/: (1) Có bước nào có 0 hoặc 2 chữ A (Accountable) không? (2) Đã có giải pháp tạm thời cho 06 giáo viên mới chưa có chữ ký số mà không làm quay lại thói quen in giấy toàn trường không? (3) Thời gian xử lý dự kiến đã giảm tối thiểu 50% so với 11 ngày chưa?' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Hiệu chỉnh và hoàn thiện',
            text: 'Hoàn thiện bản v2 cho 10_OUTPUT/04_Phan_Tich_Va_Tinh_Gon_Quy_Trinh.md: bổ sung mục "3 câu hỏi phản biện thường gặp của giáo viên lớn tuổi khi bỏ sổ giấy" và câu trả lời ngắn gọn, thuyết phục để Hiệu trưởng dùng ngay trong cuộc họp hội đồng sư phạm.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Thiết kế biểu mẫu hướng dẫn 1 trang cho GV',
            text: 'Tạo thêm tệp 10_OUTPUT/04_Huong_Dan_1_Trang_Cho_Giao_Vien.md trình bày quy trình 4 bước và 3 ví dụ đặt tên tệp đúng/sai để in hoặc gửi Zalo cho 74 giáo viên đọc hiểu trong 1 phút.' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Chỉ ra đúng 4 điểm lãng phí trong quy trình 9 bước (in giấy, Zalo, nhập tay lại, ký giấy rồi scan ngược).',
          'Ma trận RACI hợp lệ: mỗi hàng có đúng 1 chữ A và ít nhất 1 chữ R.',
          'Có phương án chuyển tiếp hợp lý cho 06 GV chưa kích hoạt chữ ký số.',
          'Có quy ước đặt tên tệp chuẩn hóa cho 7 tổ chuyên môn.'
        ],
        commonErrors: [
          'AI gán cả Hiệu trưởng và Phó Hiệu trưởng cùng là A (Accountable) trong một bước, gây chồng chéo trách nhiệm.',
          'AI đề xuất mua thêm phần mềm đắt tiền thay vì tận dụng ngay hệ thống eOffice và CSDL sẵn có của trường.'
        ],
        fixPrompt: 'Kiểm tra lại toàn bộ 10_OUTPUT/04_Ma_Tran_RACI_Ho_So_So.csv: đảm bảo mỗi dòng chỉ có duy nhất 1 ô ghi A, không đề xuất mua phần mềm mới ngoài hạ tầng đang có của Trường THPT Minh Khai Xanh.'
      },
      {
        id: 'case-05',
        code: 'CASE 05',
        session: 'b2',
        sessionLabel: 'Buổi 2 · Tiến độ, KPI & Dashboard',
        level: 'Trung bình',
        duration: '30 phút',
        zip: './resources/agent-lab/CASE_05.zip',
        title: 'Trợ lý kiểm tra tiến độ công việc',
        summary: 'Agent đối chiếu chéo bảng 18 nhiệm vụ (Excel/CSV) với báo cáo Word của 03 tổ chuyên môn để bắt lỗi "báo cáo đẹp trên giấy nhưng chậm trên hệ thống".',
        context: 'Cuối tuần 3 tháng 3/2026, các tổ chuyên môn gửi báo cáo tiến độ dạng Word về Văn phòng, trong khi hệ thống quản trị lưu bảng tiến độ thực tế 18 nhiệm vụ. Hiệu trưởng nghi ngờ số liệu tự báo cáo của một số tổ không khớp thực tế.',
        problem: 'Cần phân loại ngay 18 đầu việc thành 4 trạng thái (Hoàn thành / Đang làm / Nguy cơ trễ hạn / Chậm tiến độ), đặc biệt bóc tách sự chênh lệch giữa báo cáo miệng/Word và dữ liệu hệ thống để Hiệu trưởng can thiệp đúng chỗ.',
        objectives: [
          'Giao AI Agent đối chiếu chéo đa định dạng (DOCX + CSV + XLSX) để phát hiện mâu thuẫn số liệu.',
          'Tạo bảng Kanban điều hành và danh sách "việc đỏ" cần Hiệu trưởng đôn đốc trực tiếp.'
        ],
        inputs: [
          '04_KE_HOACH_NHA_TRUONG/Ke_Hoach_Nam_Hoc_2025_2026_Tom_Tat.docx',
          '06_BAO_CAO_TIEN_DO/BC_To_Toan_Tin_T3_2026.docx',
          '06_BAO_CAO_TIEN_DO/BC_To_Su_Dia_T3_2026.docx',
          '06_BAO_CAO_TIEN_DO/BC_To_Ly_CN_T3_2026.docx',
          '07_DU_LIEU_QUAN_TRI/tien_do_nhiem_vu_2026.csv',
          '07_DU_LIEU_QUAN_TRI/Du_Lieu_Quan_Tri_KPI_2026.xlsx'
        ],
        expectedOutputs: [
          '10_OUTPUT/05_Bao_Cao_Kiem_Tra_Tien_Do_Va_Kanban.md — Bảng Kanban 4 cột + Mục "Đối chiếu phát hiện lệch số liệu" + Danh sách 5 việc cần can thiệp.',
          '10_OUTPUT/05_Danh_Sach_Can_Thiep_Khan.csv — Trích xuất riêng các đầu việc Chậm tiến độ, Nguy cơ trễ hạn hoặc Thiếu minh chứng.'
        ],
        beforeAfter: {
          before: 'Đọc riêng báo cáo Tổ Sử-Địa thấy ghi "đạt 90%", Hiệu trưởng yên tâm tưởng sắp xong — đến sát hạn 25/03 mới phát hiện thực tế hệ thống chỉ mới 62%.',
          after: 'Agent tự động đối chiếu chéo chỉ ra ngay độ lệch 28% (90% vs 62%) của Tổ Sử-Địa, cảnh báo NV12 quá hạn 6 ngày của Tổ Lý-CN và 3 việc nguy cơ trễ hạn (NV03, NV14, NV16).'
        },
        sampleOutput: `KẾT QUẢ KIỂM TRA CHÉO 18 NHIỆM VỤ (MẪU CASE 05):
- Tổng quan: 3 Hoàn thành (NV06, NV08, NV15) · 10 Đang thực hiện · 3 Nguy cơ trễ hạn (NV03, NV14, NV16) · 2 Chậm tiến độ (NV05, NV12).
- PHÁT HIỆN MÂU THUẪN SỐ LIỆU:
  + Tổ Sử – Địa – GDKTPL (NV05): BC_To_Su_Dia_T3_2026.docx tự báo 90% (ước lượng qua nhóm chat), nhưng tien_do_nhiem_vu_2026.csv ghi thực tế hệ thống mới đạt 62% (lệch -28%) và thiếu biên bản đối soát của 4/11 GV.
- 5 VIỆC CẦN HIỆU TRƯỞNG CAN THIỆP NGAY:
  1. NV12 (Tổ Lý-CN, 35%, quá hạn 06 ngày) → Duyệt phương án hỗ trợ 1 NV Văn phòng dán QR, chốt hạn mới 26/03.
  2. NV05 (Tổ Sử-Địa, 62%, hạn 24/03) → Yêu cầu xuất báo cáo trực tiếp từ CSDL ngành, nộp đủ 4 biên bản trước 21/03.
  3. NV16 (BGH, 40%, hạn 20/03) → Chốt ngay thông báo phòng chống lừa đảo mạo danh.
  4. NV03 (BGH, 50%, hạn 28/03) → Thúc đẩy hoàn thiện hồ sơ chứng thư số cho 3/6 GV còn lại.
  5. NV14 (Tổ VP, 55%, hạn 28/03) → Gắn trực tiếp với quy trình tinh gọn Case 04.`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Đọc và hiểu context',
            text: 'Đọc bảng 18 nhiệm vụ trong 07_DU_LIEU_QUAN_TRI/tien_do_nhiem_vu_2026.csv và 03 báo cáo tháng 3 của các tổ chuyên môn trong 06_BAO_CAO_TIEN_DO/. Thống kê nhanh số lượng đầu việc theo từng trạng thái và cho biết có điểm nào bất thường giữa báo cáo Word của các tổ với dữ liệu bảng CSV không?' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Phân tích và lập kế hoạch',
            text: 'Phân loại toàn bộ 18 nhiệm vụ vào bảng Kanban 4 cột (Hoàn thành | Đang thực hiện | Nguy cơ trễ hạn | Chậm tiến độ), đồng thời lập danh sách các nhiệm vụ "Thiếu minh chứng" hoặc "Lệch số liệu giữa báo cáo và hệ thống". Đề xuất thứ tự ưu tiên can thiệp cho Hiệu trưởng và DỪNG LẠI chờ phê duyệt.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Thực thi nhiệm vụ',
            text: 'Tạo 02 tệp trong 10_OUTPUT/: (1) 05_Bao_Cao_Kiem_Tra_Tien_Do_Va_Kanban.md gồm Bảng Kanban 4 cột, Bảng đối chiếu lệch số liệu (trích rõ tên tệp), và 5 khuyến nghị can thiệp cụ thể; (2) 05_Danh_Sach_Can_Thiep_Khan.csv lọc đúng các nhiệm vụ Chậm tiến độ / Nguy cơ trễ hạn / Thiếu minh chứng kèm cột Hanh_Dong_De_Xuat.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Self-review và QA',
            text: 'Kiểm tra lại con số đếm trong 10_OUTPUT/05_Bao_Cao_Kiem_Tra_Tien_Do_Va_Kanban.md so với 18 dòng trong tien_do_nhiem_vu_2026.csv: tổng 4 cột Kanban có đúng bằng 18 nhiệm vụ không? Có phát hiện đúng độ lệch 90% vs 62% của Tổ Sử-Địa và tình trạng quá hạn 6 ngày của Tổ Lý-CN không?' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Hiệu chỉnh và hoàn thiện',
            text: 'Cập nhật bản v2: thêm vào cuối tệp báo cáo 03 mẫu tin nhắn đôn đốc ngắn gọn, lịch sự nhưng dứt khoát (mỗi tin dưới 80 chữ) gửi riêng cho: (1) TTCM Sử-Địa Hoàng Văn Bình, (2) TTCM Lý-CN Vũ Minh Tuấn, (3) Phó HT Lê Hoàng Nam.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Cảnh báo sớm chuỗi phụ thuộc',
            text: 'Phân tích thêm chuỗi phụ thuộc giữa các nhiệm vụ trong 18 đầu việc (ví dụ: NV03 kích hoạt chữ ký số chậm sẽ ảnh hưởng trực tiếp tới NV04, NV05, NV07, NV09 và NV13 như thế nào?) và bổ sung mục "Bản đồ rủi ro dây chuyền" vào báo cáo.' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Tổng số đầu việc phân loại vào 4 cột Kanban khớp chính xác 18/18 nhiệm vụ.',
          'Bắt chính xác lỗi lệch số liệu Tổ Sử-Địa (tự báo 90% vs hệ thống 62%, thiếu 4 biên bản).',
          'Chỉ rõ 02 việc Chậm tiến độ (NV05, NV12) và 03 việc Nguy cơ trễ hạn (NV03, NV14, NV16).',
          'Mọi nhận xét đều dẫn chiếu rõ tên tệp nguồn (DOCX/CSV).'
        ],
        commonErrors: [
          'AI đếm sót hoặc đếm trùng nhiệm vụ khiến tổng Kanban khác 18.',
          'AI chỉ đọc CSV mà quên đọc 3 file DOCX báo cáo nên bỏ sót lỗi "tự báo 90%" của Tổ Sử-Địa.'
        ],
        fixPrompt: 'Đối chiếu lại từng mã từ NV01 đến NV18 trong tien_do_nhiem_vu_2026.csv với 3 tệp DOCX trong 06_BAO_CAO_TIEN_DO/. Lập bảng kiểm đếm xác nhận đủ 18 mã, không trùng, không thiếu và nêu rõ mọi khác biệt giữa DOCX và CSV.'
      },
      {
        id: 'case-06',
        code: 'CASE 06',
        session: 'b2',
        sessionLabel: 'Buổi 2 · Tiến độ, KPI & Dashboard',
        level: 'Trung bình',
        duration: '30 phút',
        zip: './resources/agent-lab/CASE_06.zip',
        title: 'Trợ lý chuẩn bị giao ban Ban Giám hiệu',
        summary: 'Agent tổng hợp biên bản tuần trước, công văn mới, tiến độ 18 nhiệm vụ và 6 KPI thành hồ sơ họp giao ban BGH gọn 1 trang + danh sách quyết định cần chốt.',
        context: 'Sáng thứ Hai 08h00, Ban Giám hiệu họp giao ban Tuần 3 tháng 3/2026 trong đúng 60 phút. Hiệu trưởng cần nhìn lại 04 kết luận của Tuần 2 (BB_Giao_Ban_BGH_Tuan2_T3_2026.docx), đối chiếu công văn mới và chốt nhanh các quyết định tháo gỡ.',
        problem: 'Thay vì họp lan man đọc lại từng báo cáo dài, Hiệu trưởng muốn có bộ tài liệu họp chuẩn điều hành: Báo cáo 1 trang, Chương trình họp phân phút (60 phút), Danh sách 4 quyết định cần BGH biểu quyết/chốt và bảng nhiệm vụ sau cuộc họp.',
        objectives: [
          'Khai thác AI Agent tổng hợp đa nguồn thành Báo cáo điều hành 1 trang (Executive Brief) sắc gọn.',
          'Biết cách cấu trúc cuộc họp giao ban theo hướng "ra quyết định" thay vì "đọc báo cáo".'
        ],
        inputs: [
          '01_HO_SO_NHA_TRUONG/Ho_So_Truong_THPT_Minh_Khai_Xanh_2025_2026.docx',
          '02_VAN_BAN_DEN/CV_218_SGD_HocBaSo_2026.docx',
          '02_VAN_BAN_DEN/CV_260_SGD_BaoCaoCDS_Quy1_2026.docx',
          '06_BAO_CAO_TIEN_DO/BC_To_Su_Dia_T3_2026.docx',
          '06_BAO_CAO_TIEN_DO/BC_To_Ly_CN_T3_2026.docx',
          '07_DU_LIEU_QUAN_TRI/tien_do_nhiem_vu_2026.csv',
          '07_DU_LIEU_QUAN_TRI/kpi_tong_hop_2026.csv',
          '08_BIEN_BAN_CUOC_HOP/BB_Giao_Ban_BGH_Tuan2_T3_2026.docx'
        ],
        expectedOutputs: [
          '10_OUTPUT/06_Bao_Cao_Dieu_Hanh_1_Trang.md — Tóm tắt toàn cảnh tuần 3 trong đúng 1 trang A4 (KPI chính, kết quả rà soát kết luận tuần 2, 3 điểm nóng).',
          '10_OUTPUT/06_Chuong_Trinh_Hop_Va_Quyet_Dinh_BGH.md — Kịch bản họp 60 phút, 4 vấn đề cần Hiệu trưởng quyết định ngay và khung bảng phân công sau họp.'
        ],
        beforeAfter: {
          before: 'Mất 2–3 giờ tổng hợp thủ công chiều Chủ nhật; họp giao ban dễ kéo dài 2 tiếng vì mỗi bộ phận kể lể dài dòng, quên rà soát kết luận tuần trước.',
          after: 'Chuẩn bị xong bộ hồ sơ họp trong 15 phút; mở đầu kiểm điểm thẳng 4 kết luận Tuần 2, tập trung 60 phút chốt 4 quyết định tháo gỡ điểm nghẽn.'
        },
        sampleOutput: `CHƯƠNG TRÌNH HỌP GIAO BAN BGH 60 PHÚT (MẪU CASE 06):
- 00–10' | Kiểm điểm 4 kết luận Tuần 2 (BB 09/03): Chữ ký số 6 GV mới đạt 50%, Kế hoạch Học bạ số bị lỗi hạn/pháp lý, Kiểm kê phòng TN Lý-CN quá hạn 6 ngày.
- 10–30' | Chốt 4 quyết định điều hành ngay:
  (Q1) Gia hạn kiểm kê Lý-CN sang 26/03 + điều động 1 NV Văn phòng hỗ trợ dán QR?
  (Q2) Yêu cầu Tổ Sử-Địa đối soát trực tiếp trên CSDL ngành (khắc phục lệch 90% vs 62%) trước 21/03?
  (Q3) Chốt phát hành Thông báo phòng chống lừa đảo mạo danh (NV16) ngay trong ngày 18/03?
  (Q4) Thông qua lộ trình bỏ nộp hồ sơ 3 bản song song (NV14) từ tuần 4 tháng 3?
- 30–50' | Phân công mốc cứng cuối tháng 3 (25/03 Học bạ số, 30/03 Báo cáo CĐS QĐ 4725).
- 50–60' | Thống nhất bảng giao việc sau họp & ấn định lịch kiểm tra chéo thứ Sáu.`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Đọc và hiểu context',
            text: 'Đọc Biên bản giao ban BGH Tuần 2 (08_BIEN_BAN_CUOC_HOP/), 02 công văn khẩn (CV 218, CV 260), báo cáo Tổ Sử-Địa, Tổ Lý-CN và 02 tệp CSV (tien_do_nhiem_vu_2026.csv, kpi_tong_hop_2026.csv). Đánh giá nhanh tình trạng thực hiện 04 kết luận từ phiên họp Tuần 2 đến hiện tại.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Phân tích và lập kế hoạch',
            text: 'Thiết kế khung hồ sơ chuẩn bị giao ban BGH Tuần 3 (thời lượng đúng 60 phút). Chỉ ra 4 vấn đề cốt lõi nhất cần Hiệu trưởng ra quyết định tại bàn họp (mỗi vấn đề có 2 phương án A/B để lựa chọn). DỪNG LẠI chờ tôi phê duyệt khung chương trình.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Thực thi nhiệm vụ',
            text: 'Tạo 02 tệp trong 10_OUTPUT/: (1) 06_Bao_Cao_Dieu_Hanh_1_Trang.md (ngắn gọn, súc tích dưới 450 chữ, gồm Bảng 6 KPI, Kiểm điểm 4 kết luận Tuần 2, 3 cảnh báo đỏ); (2) 06_Chuong_Trinh_Hop_Va_Quyet_Dinh_BGH.md gồm khung thời gian 60 phút, 4 mục cần quyết định (kèm phương án A/B) và mẫu Bảng giao việc sau cuộc họp.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Self-review và QA',
            text: 'Kiểm tra lại 02 tệp trong 10_OUTPUT/: (1) Báo cáo 1 trang có thực sự gọn để Hiệu trưởng đọc trong 3 phút không? (2) Toàn bộ 6 con số KPI (88.5%, 91.9%, 92.0%, 42.0%, 72.2%, 74.5%) có khớp tuyệt đối với kpi_tong_hop_2026.csv không? (3) Có mục nào tự kết luận thay Hiệu trưởng thay vì đưa phương án để BGH chốt không?' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Hiệu chỉnh và hoàn thiện',
            text: 'Hoàn thiện bản v2: bổ sung thêm tệp 10_OUTPUT/06_Mau_Bien_Ban_Ket_Luan_Tuan3.md dạng khung điền sẵn để Thư ký Lê Thị Ngọc chỉ cần ghi nhanh lựa chọn của Hiệu trưởng và ban hành Kết luận giao ban trong vòng 2 giờ sau họp.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Lọc câu hỏi chất vấn trọng tâm cho từng Phó HT',
            text: 'Tạo thêm mục "03 câu hỏi trọng tâm Hiệu trưởng cần làm rõ với từng Phó Hiệu trưởng" (Phó HT Trần Thị Lan Hương và Phó HT Lê Hoàng Nam) dựa trên đúng các đầu việc đang có rủi ro trong tien_do_nhiem_vu_2026.csv.' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Có mục kiểm điểm đối chiếu đầy đủ 04 kết luận từ Biên bản Tuần 2 (09/03/2026).',
          '6 con số KPI khớp tuyệt đối 100% với tệp kpi_tong_hop_2026.csv.',
          'Chương trình họp gói gọn đúng 60 phút và nêu rõ các quyết định Hiệu trưởng cần chốt.',
          'Không tự ý ban hành quyết định thay Hiệu trưởng.'
        ],
        commonErrors: [
          'AI viết báo cáo quá dài (3–4 trang) khiến Hiệu trưởng không kịp đọc trước giờ họp.',
          'AI quên đối chiếu lại Biên bản Tuần 2 nên bỏ sót mạch theo dõi liên tục.'
        ],
        fixPrompt: 'Rút gọn 10_OUTPUT/06_Bao_Cao_Dieu_Hanh_1_Trang.md xuống tối đa 400 chữ, dùng gạch đầu dòng ngắn và bảng số liệu 6 KPI, bắt buộc giữ phần đối chiếu 4 kết luận Tuần 2.'
      },
      {
        id: 'case-07',
        code: 'CASE 07',
        session: 'b2',
        sessionLabel: 'Buổi 2 · Tiến độ, KPI & Dashboard',
        level: 'Nâng cao (Không cần biết code)',
        duration: '35 phút',
        zip: './resources/agent-lab/CASE_07.zip',
        dashboardPreview: './resources/agent-lab/dashboard-minh-khai-xanh.html',
        title: 'Xây dựng Dashboard quản trị nhà trường',
        summary: 'Hiệu trưởng đặt yêu cầu nghiệp vụ (không cần viết một dòng code nào) để AI Agent tạo Dashboard HTML tương tác mở trực tiếp trên trình duyệt từ dữ liệu Excel/CSV.',
        context: 'Bảng Excel 18 nhiệm vụ và 6 KPI rất khó nhìn nhanh trên màn hình chiếu trong cuộc họp giao ban hay khi Hiệu trưởng xem trên máy tính cá nhân. Nhà trường cần một trang Dashboard HTML tự chạy ngoại tuyến (1 file duy nhất, không cần cài phần mềm).',
        problem: 'Hiệu trưởng đóng vai "người đặt hàng & nghiệm thu": mô tả rõ các chỉ số cần thấy, bộ lọc cần có, cảnh báo đỏ cần nổi bật — để AI Agent tự lập trình, kiểm thử và bàn giao tệp HTML hoàn chỉnh.',
        objectives: [
          'Trải nghiệm trực tiếp sức mạnh của AI Agent: từ file CSV/Excel thô sinh ra Dashboard HTML tương tác chỉ bằng yêu cầu tiếng Việt.',
          'Biết cách nghiệm thu Dashboard trên trình duyệt (kiểm tra số liệu, bộ lọc theo tổ, lọc theo trạng thái và tính chạy ngoại tuyến).'
        ],
        inputs: [
          '01_HO_SO_NHA_TRUONG/co_cau_to_chuc_minh_khai_xanh.csv',
          '07_DU_LIEU_QUAN_TRI/tien_do_nhiem_vu_2026.csv',
          '07_DU_LIEU_QUAN_TRI/kpi_tong_hop_2026.csv',
          '07_DU_LIEU_QUAN_TRI/tien_do_theo_to_2026.csv',
          '07_DU_LIEU_QUAN_TRI/Du_Lieu_Quan_Tri_KPI_2026.xlsx'
        ],
        expectedOutputs: [
          '10_OUTPUT/07_Dashboard_Quan_Tri_THPT_Minh_Khai_Xanh.html — Tệp HTML tự chứa 100% ngoại tuyến (không phụ thuộc link mạng ngoài), mở trực tiếp bằng Chrome/Edge.',
          'Có đủ 4 khối: Cảnh báo nóng cho Hiệu trưởng · 6 thẻ KPI kèm thanh tiến độ · 9 thẻ tiến độ & điểm CĐS theo tổ · Bảng 18 nhiệm vụ có lọc theo Tổ, Trạng thái và ô Tìm kiếm.'
        ],
        beforeAfter: {
          before: 'Mở file Excel nhiều sheet, kéo qua kéo lại khó nhìn bức tranh tổng thể, muốn lọc theo từng tổ phải thao tác thủ công dễ làm hỏng công thức.',
          after: 'Nhấp đúp mở 1 tệp HTML duy nhất: toàn bộ 6 KPI, 9 tổ và 18 đầu việc hiển thị trang trọng, lọc tức thì 1 chạm khi họp giao ban — mà Hiệu trưởng không phải viết bất kỳ dòng code nào.'
        },
        sampleOutput: `TIÊU CHUẨN NGHIỆM THU DASHBOARD CASE 07 (Bấm nút "Xem Dashboard mẫu ↗" bên dưới để mở trực tiếp):
- Giao diện trang trọng (tông Xanh Navy – Xanh lam – Vàng đồng – Đỏ cảnh báo), rõ chữ trên máy chiếu và điện thoại.
- Khối cảnh báo đỏ trên cùng nêu đích danh 3 điểm nóng: NV05 (Tổ Sử-Địa lệch 90% vs 62%), NV12 (Tổ Lý-CN quá hạn 6 ngày), NV03 & NV16.
- 6 thẻ KPI hiển thị đúng 88.5% · 91.9% · 92.0% · 42.0% · 72.2% · 74.5%.
- Bộ lọc tương tác hoạt động mượt 100% khi không có Internet (không tải thư viện CDN bên ngoài).`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Đọc và hiểu context',
            text: 'Đọc 03 tệp CSV trong 07_DU_LIEU_QUAN_TRI/ (tien_do_nhiem_vu_2026.csv, kpi_tong_hop_2026.csv, tien_do_theo_to_2026.csv). Tóm tắt cấu trúc cột, số lượng bản ghi và xác nhận 3 rủi ro nổi bật nhất cần được đưa lên đầu Dashboard điều hành cho Hiệu trưởng.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Phân tích và lập kế hoạch',
            text: 'Tôi là Hiệu trưởng và KHÔNG biết lập trình. Hãy đề xuất thiết kế bố cục một trang Dashboard HTML tự chạy ngoại tuyến (1 tệp duy nhất, không dùng CDN ngoài để đảm bảo mở được khi mất mạng) với phong cách trang trọng, dễ nhìn trên máy chiếu: (1) Khối cảnh báo nóng, (2) 6 thẻ KPI, (3) Tiến độ 9 tổ/bộ phận, (4) Bảng 18 nhiệm vụ có bộ lọc Tổ + Trạng thái + Tìm kiếm. DỪNG LẠI chờ tôi duyệt bố cục.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Thực thi nhiệm vụ',
            text: 'Hãy xây dựng hoàn chỉnh tệp 10_OUTPUT/07_Dashboard_Quan_Tri_THPT_Minh_Khai_Xanh.html (tự chứa toàn bộ CSS, JS và dữ liệu nhúng trực tiếp từ 03 tệp CSV để nhấp đúp mở được ngay bằng Chrome/Edge mà không cần máy chủ hay Internet). Nhãn tiêu đề ghi rõ "DỮ LIỆU GIẢ LẬP – TRƯỜNG THPT MINH KHAI XANH".' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Self-review và QA',
            text: 'Kiểm tra kỹ mã nguồn và dữ liệu nhúng trong 10_OUTPUT/07_Dashboard_Quan_Tri_THPT_Minh_Khai_Xanh.html: (1) Có chứa bất kỳ đường link https:// bên ngoài nào gây lỗi khi chạy offline không? (2) Đủ 6 KPI, 9 tổ và 18 nhiệm vụ khớp chính xác 100% với 03 file CSV không? (3) Bộ lọc theo Tổ, Trạng thái và Tìm kiếm có hoạt động kết hợp cùng lúc không?' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Hiệu chỉnh và hoàn thiện',
            text: 'Nâng cấp tệp Dashboard lên phiên bản hoàn thiện v2: thêm nút "Chỉ xem các việc cần Hiệu trưởng can thiệp" (tự lọc nhanh các việc Chậm tiến độ & Nguy cơ trễ hạn) và nút "In báo cáo giao ban" (`window.print()`) có định dạng trang in sạch sẽ.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Thêm nút nạp file CSV mới (tùy chọn)',
            text: 'Bổ sung thêm nút "Nạp tệp tien_do_nhiem_vu.csv mới từ máy tính" trên thanh công cụ Dashboard để tháng sau khi Văn phòng cập nhật bảng Excel/CSV mới, Hiệu trưởng chỉ cần chọn file là Dashboard tự cập nhật lại toàn bộ số liệu.' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Nhấp đúp mở tệp HTML bằng Chrome/Edge hiển thị đẹp ngay cả khi tắt Wi-Fi (0 link CDN ngoài).',
          'Đủ 6 KPI, 9 tổ/bộ phận và 18 nhiệm vụ khớp chính xác với dữ liệu CSV gốc.',
          'Thử chọn lọc "Tổ Sử – Địa" hoặc trạng thái "Chậm tiến độ" ra đúng kết quả tức thì.',
          'Khối cảnh báo đỏ trên cùng nổi bật đúng 3 điểm nóng cần Hiệu trưởng xử lý.'
        ],
        commonErrors: [
          'AI dùng thư viện Chart.js qua link CDN ngoài khiến khi mất mạng hoặc bị chặn mạng trường thì biểu đồ trắng tinh.',
          'AI dùng `fetch("./tien_do.csv")` gây lỗi CORS khi Hiệu trưởng nhấp đúp mở trực tiếp bằng `file://`.'
        ],
        fixPrompt: 'Kiểm tra 10_OUTPUT/07_Dashboard_Quan_Tri_THPT_Minh_Khai_Xanh.html: loại bỏ hoàn toàn mọi thẻ `<script src="http...">`, `<link href="http...">` và lệnh `fetch()`; nhúng trực tiếp dữ liệu mảng JSON và vẽ thanh tiến độ/biểu đồ bằng CSS/SVG thuần để mở trực tiếp bằng file:// 100% không lỗi.'
      },
      {
        id: 'case-08',
        code: 'CASE 08',
        session: 'b2',
        sessionLabel: 'Buổi 2 · Tiến độ, KPI & Dashboard',
        level: 'Nâng cao',
        duration: '30 phút',
        zip: './resources/agent-lab/CASE_08.zip',
        title: 'Đánh giá hiệu quả triển khai và tham mưu ra quyết định',
        summary: 'Agent đối chiếu Kế hoạch năm học ban đầu với 6 KPI, 18 nhiệm vụ và báo cáo các tổ để chẩn đoán nguyên nhân gốc và xây dựng Kế hoạch hành động 30 ngày tiếp theo.',
        context: 'Cuối Quý I/2026, 4/6 chỉ số KPI của trường chưa chạm mục tiêu (đặc biệt tỷ lệ bỏ sổ giấy trùng lặp mới đạt 42%/60% và tỷ lệ đầu việc đúng tiến độ mới đạt 72.2%/85%). Hiệu trưởng cần báo cáo đánh giá thẳng thắn để điều chỉnh nhịp điều hành trong 30 ngày cao điểm tháng 4/2026.',
        problem: 'Cần phân biệt rõ đâu là nguyên nhân khách quan (ốm đau, trùng lịch thi thử) và đâu là nguyên nhân hệ thống (quy trình 3 bản trùng, báo cáo ước lượng qua chat, chậm cấp chữ ký số), từ đó đưa ra 3 quyết sách điều chỉnh kèm kế hoạch 30 ngày khả thi.',
        objectives: [
          'Khai thác AI Agent tổng hợp đa chiều để phân tích nguyên nhân gốc (Root Cause) thay vì chỉ liệt kê lại số liệu.',
          'Nhận được phương án tham mưu có phân tích đánh đổi (lợi ích – rủi ro – nguồn lực) để Hiệu trưởng tự ra quyết định.'
        ],
        inputs: [
          '04_KE_HOACH_NHA_TRUONG/Ke_Hoach_Nam_Hoc_2025_2026_Tom_Tat.docx',
          '06_BAO_CAO_TIEN_DO/BC_To_Toan_Tin_T3_2026.docx',
          '06_BAO_CAO_TIEN_DO/BC_To_Su_Dia_T3_2026.docx',
          '06_BAO_CAO_TIEN_DO/BC_To_Ly_CN_T3_2026.docx',
          '07_DU_LIEU_QUAN_TRI/tien_do_nhiem_vu_2026.csv',
          '07_DU_LIEU_QUAN_TRI/kpi_tong_hop_2026.csv',
          '07_DU_LIEU_QUAN_TRI/tien_do_theo_to_2026.csv'
        ],
        expectedOutputs: [
          '10_OUTPUT/08_Bao_Cao_Danh_Gia_Va_Tham_Muu_Quyet_Dinh.md — So sánh Mục tiêu vs Thực đạt, phân tích nguyên nhân gốc (Khách quan vs Hệ thống) và 3 nhóm quyết sách tham mưu.',
          '10_OUTPUT/08_Ke_Hoach_Hanh_Dong_30_Ngay.csv — Kế hoạch nước rút 4 tuần tiếp theo (Tuần 1 → Tuần 4) gắn KPI mục tiêu đầu ra.'
        ],
        beforeAfter: {
          before: 'Báo cáo sơ kết thường mang tính hình thức ("cơ bản hoàn thành, còn một số hạn chế"), không chỉ ra nguyên nhân hệ thống và không có kế hoạch 30 ngày đo được.',
          after: 'Báo cáo chỉ thẳng khoảng cách từng KPI (-18% bỏ sổ giấy, -12.8% tiến độ, -11.5% Đề án 06), tách bạch nguyên nhân gốc và lên lịch nước rút 30 ngày cho từng tổ.'
        },
        sampleOutput: `PHÂN TÍCH NGUYÊN NHÂN GỐC & 3 QUYẾT SÁCH THAM MƯU (MẪU CASE 08):
- 3 nguyên nhân hệ thống kéo tụt KPI Quý I:
  (1) "Nút thắt chữ ký số": 06 GV chưa kích hoạt chữ ký số làm dây chuyền Học bạ số bị chững ở 4 tổ.
  (2) "Kỷ luật dữ liệu": Tổ Sử-Địa báo cáo ước lượng qua chat (90%) thay vì xuất dữ liệu từ CSDL ngành (62%).
  (3) "Gánh nặng thủ tục kép": Quy trình nộp hồ sơ 3 bản song song làm KPI bỏ sổ giấy chỉ đạt 42% (mục tiêu 60%).
- 3 Quyết sách tham mưu 30 ngày tới:
  + Tuần 1 (18–25/03): "Chiến dịch 7 ngày sạch dữ liệu" — chốt 100% Đề án 06 & Học bạ số + cấp xong 06 chữ ký số.
  + Tuần 2 (26/03–01/04): Áp dụng quy trình 4 bước 1 cửa số (bãi bỏ nộp 3 bản) & chốt báo cáo QĐ 4725.
  + Tuần 3–4 (02–17/04): Chốt phương án 06 tổ hợp lớp 10 (05/04), phụ đạo 42 HS K12 Toán/Anh và tập huấn AI an toàn theo Luật 91/2025/QH15.`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Đọc và hiểu context',
            text: 'Đọc Kế hoạch năm học 2025–2026 (04_KE_HOACH_NHA_TRUONG/), 03 báo cáo tổ chuyên môn và 03 tệp CSV trong 07_DU_LIEU_QUAN_TRI/. Lập bảng đối chiếu nhanh giữa Mục tiêu ban đầu và Thực đạt cuối Quý I cho cả 06 chỉ số KPI.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Phân tích và lập kế hoạch',
            text: 'Phân tích nguyên nhân gốc rễ khiến 4/6 KPI chưa đạt mục tiêu, tách bạch rõ: (A) Nguyên nhân khách quan ngắn hạn, (B) Nguyên nhân hệ thống/quy trình nội bộ. Từ đó đề xuất 3 quyết sách điều chỉnh trọng tâm cho Hiệu trưởng kèm phân tích lợi ích – rủi ro. DỪNG LẠI chờ tôi góp ý trước khi viết báo cáo chính thức.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Thực thi nhiệm vụ',
            text: 'Tạo 02 tệp trong 10_OUTPUT/: (1) 08_Bao_Cao_Danh_Gia_Va_Tham_Muu_Quyet_Dinh.md (đủ 4 phần: Bảng so sánh KPI, Chẩn đoán nguyên nhân gốc, 3 Quyết sách tham mưu có phương án A/B, Khuyến nghị phân bổ nguồn lực); (2) 08_Ke_Hoach_Hanh_Dong_30_Ngay.csv chia theo 4 tuần (Tuan, Trong_Tam, Hanh_Dong_Cu_The, Chu_Tri, Chi_So_Dau_Ra, Moc_Kiem_Tra).' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Self-review và QA',
            text: 'Tự kiểm tra 02 tệp trong 10_OUTPUT/: (1) Mỗi kết luận nguyên nhân đều có dẫn chiếu số liệu/tệp cụ thể chưa? (2) Kế hoạch 30 ngày có giải quyết trực tiếp 4 KPI đang dưới mục tiêu (KPI-01, KPI-02, KPI-04, KPI-05) và 42 HS K12 cần phụ đạo không? (3) Có phân biệt rõ đâu là dữ kiện, đâu là giả định/đề xuất chưa?' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Hiệu chỉnh và hoàn thiện',
            text: 'Cập nhật bản v2: bổ sung mục "Thước đo thành công sau 30 ngày" (so sánh KPI Hiện tại tháng 3 → Mục tiêu cuối tháng 4) và viết đoạn kết luận phát biểu 2 phút cho Hiệu trưởng khích lệ đội ngũ tại phiên họp Hội đồng sư phạm đầu tháng 4.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Mô phỏng rủi ro nếu giữ nguyên hiện trạng',
            text: 'Thêm phần "Kịch bản Không hành động (Do-Nothing Risk)": dự báo 3 hệ lụy cụ thể vào tháng 5–6/2026 (mùa chốt Học bạ số, tuyển sinh lớp 10 và thi TN THPT) nếu nhà trường không xử lý ngay 3 nguyên nhân hệ thống trong tháng 3–4.' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Đối chiếu đủ 06 KPI giữa mục tiêu năm học và thực đạt tháng 3/2026.',
          'Tách bạch rõ nguyên nhân khách quan (ốm đau, trùng lịch) và nguyên nhân hệ thống (quy trình 3 bản, thiếu kỷ luật dữ liệu).',
          'Kế hoạch hành động 30 ngày chia rõ 4 tuần, có người chủ trì và chỉ số đầu ra kiểm chứng được.',
          'Phân biệt minh bạch 3 lớp: Dữ kiện – Giả định – Đề xuất.'
        ],
        commonErrors: [
          'AI viết báo cáo đánh giá chung chung kiểu "cần tăng cường chỉ đạo, nâng cao nhận thức" mà không có hành động đo lường được.',
          'AI bỏ quên chi tiết 42 HS khối 12 cần phụ đạo môn Toán/Anh trong NV15.'
        ],
        fixPrompt: 'Rà soát 10_OUTPUT/08_Ke_Hoach_Hanh_Dong_30_Ngay.csv: thay mọi cụm từ chung chung ("tăng cường", "đẩy mạnh", "nâng cao") bằng hành động cụ thể có số lượng, thời hạn và người chịu trách nhiệm rõ ràng.'
      },
      {
        id: 'demo',
        code: 'DEMO TỔNG HỢP',
        session: 'demo',
        sessionLabel: 'Bài Demo tổng hợp cuối Buổi 2',
        level: 'Tổng hợp liên hoàn (End-to-End)',
        duration: '45 phút',
        zip: './resources/agent-lab/DEMO_TONG_HOP.zip',
        dashboardPreview: './resources/agent-lab/dashboard-minh-khai-xanh.html',
        title: 'MỘT NGÀY LÀM VIỆC CỦA HIỆU TRƯỞNG CÙNG AI AGENT',
        summary: 'Tình huống xuyên suốt trên 01 thư mục duy nhất: từ nhận công văn mới → rà soát pháp lý → lập kế hoạch & phân công → kiểm tra tiến độ → dựng Dashboard → chuẩn bị giao ban → chốt kế hoạch 30 ngày, có Nhật ký điều hành và các điểm dừng phê duyệt của Hiệu trưởng.',
        context: 'Một ngày làm việc cao điểm tại Trường THPT Minh Khai Xanh (Thứ Hai, 16/03/2026): Hiệu trưởng ThS. Nguyễn Minh Quang cần xử lý trọn gói chuỗi công việc từ sáng đến chiều trên cùng một kho hồ sơ duy nhất mà vẫn giữ toàn quyền kiểm soát ở các chốt phê duyệt quan trọng.',
        problem: 'Làm sao để AI Agent vận hành một chuỗi nhiệm vụ liên hoàn dài hơi mà KHÔNG bị rối ngữ cảnh, KHÔNG tự ý quyết định thay Hiệu trưởng, luôn ghi lại Nhật ký thực hiện (`RUN_LOG.md`), các giả định và vấn đề chưa giải quyết?',
        objectives: [
          'Nhìn thấy toàn bộ chuỗi giá trị của AI Agent trong 01 ngày điều hành thực tế của Hiệu trưởng (từ Buổi 1 nối sang Buổi 2).',
          'Nắm vững cơ chế "Human-in-the-Loop": 03 điểm dừng bắt buộc để Hiệu trưởng kiểm soát và phê duyệt trước khi Agent đi tiếp.'
        ],
        inputs: [
          'Toàn bộ 18 tệp đầu vào trong gói DEMO_TONG_HOP.zip (thư mục 01_ đến 09_ của Trường THPT Minh Khai Xanh)'
        ],
        expectedOutputs: [
          '10_OUTPUT/00_NHAT_KY_DIEU_HANH_AGENT.md — Nhật ký xuyên suốt: trạng thái từng chặng, danh sách sản phẩm đã tạo, các giả định và các vấn đề còn mở chờ Hiệu trưởng.',
          '10_OUTPUT/01_Tong_Hop_Cong_Van_Va_Ra_Soat_Phap_Ly.md — Sản phẩm chặng sáng (Đọc văn bản + Bắt lỗi dự thảo).',
          '10_OUTPUT/02_Ke_Hoach_Va_Phan_Cong_Tinh_Gon.md — Sản phẩm chặng trưa (Kế hoạch + RACI).',
          '10_OUTPUT/03_Dashboard_Hieu_Truong.html — Sản phẩm chặng chiều (Dashboard tương tác offline).',
          '10_OUTPUT/04_Ho_So_Giao_Ban_Va_Ke_Hoach_30_Ngay.md — Sản phẩm chốt cuối ngày (Báo cáo 1 trang + Lộ trình 30 ngày).'
        ],
        beforeAfter: {
          before: 'Công việc bị cắt khúc qua nhiều nhóm chat, nhiều file rời rạc; cuối ngày Hiệu trưởng vẫn phải tự ghép số liệu, dễ bỏ sót lỗi pháp lý hoặc độ lệch báo cáo.',
          after: 'Toàn bộ 1 ngày điều hành chạy liền mạch trong 1 thư mục, có Nhật ký kiểm soát minh bạch, 3 chốt phê duyệt rõ ràng và 5 sản phẩm bàn giao sẵn sàng cho cuộc họp giao ban.'
        },
        sampleOutput: `KIẾN TRÚC 3 CHỐT KIỂM SOÁT CỦA HIỆU TRƯỞNG TRONG BÀI DEMO TỔNG HỢP:
- CHỐT 1 (Sau Prompt 02 – 09h00): Hiệu trưởng kiểm tra bảng tổng hợp 3 công văn & 6 lỗi pháp lý trước khi cho Agent lập kế hoạch.
- CHỐT 2 (Sau Prompt 03 – 13h30): Hiệu trưởng xác nhận các điểm nóng tiến độ (NV05 lệch 90% vs 62%, NV12 quá hạn 6 ngày) trước khi dựng Dashboard & hồ sơ họp.
- CHỐT 3 (Sau Prompt 04 – 16h30): Hiệu trưởng nghiệm thu toàn bộ 5 tệp trong 10_OUTPUT/ đối chiếu với 00_NHAT_KY_DIEU_HANH_AGENT.md.
- RANH GIỚI ĐỎ: Agent KHÔNG gửi email, KHÔNG ký số, KHÔNG đăng cổng thông tin, KHÔNG sửa file gốc trong 01_..09_.`,
        prompts: [
          {
            step: 'Prompt 01',
            name: 'Khởi động ngày làm việc & tạo Nhật ký Agent',
            text: 'Bạn là Trợ lý điều hành AI của Hiệu trưởng Trường THPT Minh Khai Xanh trong tình huống "Một ngày làm việc của Hiệu trưởng (16/03/2026)". Hãy quét toàn bộ thư mục 01_ đến 08_, lập bản đồ hồ sơ đang có và tạo ngay tệp 10_OUTPUT/00_NHAT_KY_DIEU_HANH_AGENT.md ghi nhận: (1) Danh sách nguồn đầu vào đã đọc, (2) 04 chặng công việc trong ngày, (3) Các quy tắc an toàn không được vượt qua. Sau đó DỪNG LẠI báo cáo Hiệu trưởng.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 02',
            name: 'Chặng Sáng: Xử lý công văn & Rà soát pháp lý (Chốt 1)',
            text: 'Thực hiện Chặng 1 (Buổi sáng): đọc 03 công văn đến (02_VAN_BAN_DEN/), đối chiếu 02 dự thảo (04_ và 05_) với Danh mục pháp lý 2026 (03_). Tạo tệp 10_OUTPUT/01_Tong_Hop_Cong_Van_Va_Ra_Soat_Phap_Ly.md (tóm tắt hạn chót + bắt toàn bộ lỗi pháp lý/mâu thuẫn). Cập nhật trạng thái vào 00_NHAT_KY_DIEU_HANH_AGENT.md và DỪNG LẠI TẠI CHỐT PHÊ DUYỆT 1 chờ Hiệu trưởng xác nhận.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 03',
            name: 'Chặng Trưa: Lập kế hoạch, tinh gọn quy trình & Soi tiến độ (Chốt 2)',
            text: 'Tôi duyệt Chặng 1. Tiếp tục Chặng 2: tạo tệp 10_OUTPUT/02_Ke_Hoach_Va_Phan_Cong_Tinh_Gon.md gồm: (a) Khung kế hoạch triển khai CV 245 (Tổ hợp lớp 10), (b) Quy trình 4 bước tinh gọn + Ma trận RACI thay thế quy trình 9 bước, (c) Kết quả kiểm tra chéo 18 nhiệm vụ với 03 báo cáo tổ (chỉ rõ độ lệch 90% vs 62% của Tổ Sử-Địa và quá hạn của Tổ Lý-CN). Cập nhật Nhật ký và DỪNG LẠI TẠI CHỐT PHÊ DUYỆT 2.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 04',
            name: 'Chặng Chiều: Dựng Dashboard HTML & Hồ sơ giao ban 30 ngày',
            text: 'Tôi duyệt Chặng 2. Tiếp tục Chặng 3: tạo 02 tệp: (1) 10_OUTPUT/03_Dashboard_Hieu_Truong.html (100% chạy offline, không CDN ngoài, có 6 KPI, 9 tổ, 18 nhiệm vụ kèm bộ lọc & khối cảnh báo đỏ); (2) 10_OUTPUT/04_Ho_So_Giao_Ban_Va_Ke_Hoach_30_Ngay.md (Báo cáo điều hành 1 trang, kịch bản họp BGH 60 phút, 4 quyết định cần chốt và lộ trình nước rút 30 ngày). Cập nhật đầy đủ vào Nhật ký.' + SAFE_FOOTER
          },
          {
            step: 'Prompt 05',
            name: 'Nghiệm thu tổng thể cuối ngày (Self-review & Bàn giao)',
            text: 'Thực hiện kiểm toán tổng thể toàn bộ 05 tệp trong 10_OUTPUT/: kiểm tra tính nhất quán số liệu xuyên suốt giữa văn bản – báo cáo – Dashboard, kiểm tra xác nhận 0 tệp gốc nào bị sửa, ghi rõ mục "Các vấn đề chưa giải quyết & Các giả định cần Hiệu trưởng kiểm chứng" vào cuối 10_OUTPUT/00_NHAT_KY_DIEU_HANH_AGENT.md để khép lại ngày làm việc.' + SAFE_FOOTER
          },
          {
            step: 'Nâng cao',
            name: 'Tạo bản tóm tắt bàn giao cho Phó Hiệu trưởng',
            text: 'Từ Nhật ký điều hành cuối ngày, soạn thêm tệp 10_OUTPUT/05_Thong_Diep_Chuyen_Giao_BGH.md gồm 02 phần chỉ đạo ngắn gọn gửi riêng Phó HT Trần Thị Lan Hương và Phó HT Lê Hoàng Nam để triển khai ngay sáng thứ Ba.' + SAFE_FOOTER
          }
        ],
        checklist: [
          'Thư mục 10_OUTPUT/ có đủ 5 sản phẩm chuẩn kèm 00_NHAT_KY_DIEU_HANH_AGENT.md.',
          'Agent dừng đúng 3 chốt kiểm soát để Hiệu trưởng phê duyệt, không tự chạy vượt rào.',
          'Số liệu giữa báo cáo Word/Markdown và Dashboard HTML khớp nhau 100%.',
          'Không có bất kỳ hành động ngoài phạm vi demo nào (không gửi email, không sửa file gốc).'
        ],
        commonErrors: [
          'Người học dán dồn tất cả yêu cầu vào 1 Prompt quá dài khiến Agent làm sơ sài và bỏ qua bước kiểm soát.',
          'Agent quên cập nhật tệp Nhật ký điều hành sau mỗi chặng.'
        ],
        fixPrompt: 'Kiểm tra lại 10_OUTPUT/00_NHAT_KY_DIEU_HANH_AGENT.md và bổ sung đủ 4 mục: (1) Danh sách tệp đã tạo kèm thời điểm, (2) Trạng thái 4 chặng, (3) Các giả định đã dùng, (4) Các quyết định còn chờ Hiệu trưởng phê duyệt.'
      }
    ]
  };
})();
