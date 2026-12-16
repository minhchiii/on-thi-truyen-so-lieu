import type { ChapterContent } from '../types/course';

export const chapter1: ChapterContent = {
  id: 'ch1',
  number: 1,
  title: 'Chương 1: Nhập môn cơ sở lý thuyết truyền tin',
  subtitle: 'Lịch sử môn học, Thông tin – Tin – Tín hiệu, Sơ đồ hệ thống thông tin và Chỉ tiêu chất lượng',
  overview:
    'Chương 1 thiết lập nền tảng khái niệm của môn **Cơ sở lý thuyết truyền tin** (tên thư mục học phần và bộ đề LMS Chương 1: *Kỹ thuật truyền số liệu*): lịch sử hình thành và 4 trụ cột nhiệm vụ, phân biệt Thông tin – Tin – Tín hiệu, mô hình hệ thống thông tin 5 khối, phân loại nhiễu, 4 chỉ tiêu chất lượng, sơ đồ khối hệ thống thông tin số 10 khối và xu hướng thiết bị đầu cuối.',
  sections: [
    {
      id: 'ch1-sec-1',
      code: '1.1',
      title: 'Lịch sử phát triển, vị trí và nhiệm vụ của môn học',
      summary:
        '**Lý thuyết thông tin** khởi nguồn từ R. Hartley (1928) về số đo lượng thông tin, tiếp nối bởi Geeb, Kachennhicov, Khinchin, Wiener và hoàn thiện bởi Claude Shannon. **Cơ sở lý thuyết truyền tin** là nhánh thực dụng của *Lý thuyết liên lạc điện*, giao thoa trực tiếp với *Lý thuyết thông tin toán học (xác suất)*.',
      keyPoints: [
        '**Mốc lịch sử (`Chương 1.pdf` tr.5; `C1 LTTT.docx` d.114–117):** R. Hartley (1928) lần đầu đưa ra khái niệm *"Số đo lượng thông tin"*, đặt nền móng cho Lý thuyết thông tin; tiếp theo là Geeb, V. A. Kachennhicov, A. Khinchin, N. Wiener và đặc biệt **C. Shannon** (chứng minh các định lý về khả năng thông qua của kênh có xét cấu trúc thống kê của tin).',
        '**Đặc điểm toán học:** Giống các lý thuyết toán học khác, môn học chỉ dựa vào *mô hình toán học* của việc truyền, nhận, biến đổi, xử lý tin (tách rời bản chất vật lý cụ thể của thiết bị) để đạt các mục tiêu truyền tin xác định.',
        '**Cây vị trí môn học (`Chương 1.pdf` tr.5):** Từ khái niệm trung tâm **Thông tin** chia thành 3 nhánh: (1) *Lý thuyết thông tin toán học* (gồm *LTTT.TH phi xác suất* và *LTTT.TH Xác suất*), (2) *Lý thuyết thông tin ngữ nghĩa*, và (3) *Ứng dụng của Lý thuyết thông tin* (gồm *Liên lạc điện* và *Liên lạc phi điện*). Kết hợp **LTTT.TH (Xác suất)** và **Liên lạc điện** tạo thành **Cơ sở lý thuyết truyền tin**.',
        '**4 trụ cột nhiệm vụ môn học (`Chương 1.pdf` tr.6):** (1) **Cơ sở lý thuyết tín hiệu** (*Lý thuyết phổ*, *Lý thuyết cấu trúc*, *Lý thuyết Wavelet*); (2) **Cơ sở lý thuyết thông tin** (*Mã hóa nguồn*: Ziv-Lempel, Huffman; *Mã hóa kênh*: Mã tuyến tính [Convolutional, Bloc: Hệ thống tuyến tính, Cyclic, Truy toán] và Mã phi tuyến; *Mật mã*: Cổ điển [Thay thế, Hoán vị, Xử lý bit] và Khóa công khai); (3) **Lý thuyết hệ thống**; (4) **Lý thuyết thế chống nhiễu**.'
      ],
      formulas: [],
      notes: [
        'Nguồn chuẩn: `Chương 1.pdf` tr.1–6 (Th.s Phạm Thị Thúy An, Khoa Điện tử - Viễn thông, HVKTMM). File `Kỹ thuật truyền số liệu chương 1.docx` chính là ngân hàng 40 câu trắc nghiệm LMS của Chương 1 môn học này.',
        'Lưu ý kỹ thuật: PDF `Chương 1.pdf` không đánh số trang ở footer; mọi trích dẫn `tr.X` đều tính theo số trang PDF 1-based (`tr.1`–`tr.23`).'
      ]
    },
    {
      id: 'ch1-sec-2',
      code: '1.2.1–1.2.3',
      title: 'Các khái niệm cơ bản: Thông tin, Tin và Tín hiệu',
      summary:
        'Truyền tin tách bạch 3 lớp khái niệm: **Thông tin** (nội dung trừu tượng cần truyền), **Tin** (dạng vật chất cụ thể biểu diễn thông tin) và **Tín hiệu** (tham số vật lý biến thiên phản ánh tin truyền trên kênh).',
      keyPoints: [
        '**Thông tin (`Chương 1.pdf` tr.9; `C1 LTTT.docx` d.119–122):** Là những tính chất xác định của vật chất được con người hay hệ thống thụ cảm cảm nhận được từ thế giới bên ngoài hoặc từ những quá trình xảy ra bên trong nó. Thông tin là **sự đa dạng** (cấu trúc, thuộc tính, trình độ tổ chức) — là **lõi**, **nội dung**, **điều cần biểu đạt**. (Trong trắc nghiệm `Đáp án lớp thầy Đoàn.pdf` Câu 2, thông tin còn được mô tả là *"sự hiểu biết về ... thông qua các hoạt động lao động, học tập, nghiên cứu"* — phân biệt với *lượng thông tin* là đại lượng đo bằng độ bất định giảm đi).',
        '**Tin (`Chương 1.pdf` tr.10; `C1 LTTT.docx` d.123–126):** Là dạng vật chất cụ thể để biểu diễn thông tin (bản nhạc, bảng số liệu, bài viết...) — là **vỏ**, **hình thức**, **điều (thứ) biểu đạt**. Phân loại: **Tin rời rạc** (tập tin hữu hạn) và **Tin liên tục** (tập tin vô hạn).',
        '**Tín hiệu (`Chương 1.pdf` tr.11; `C1 LTTT.docx` d.127–130):** Là các đại lượng vật lý biến thiên phản ánh tin được truyền đi (dòng điện, điện áp, ánh sáng, sóng điện từ, sóng âm...). Lưu ý cốt lõi: **không phải bản thân đại lượng vật lý là tín hiệu mà chính các tham số biến thiên của nó mới là tín hiệu**; tín hiệu là hàm xác định hoặc ngẫu nhiên của thời gian (hoặc không-thời gian).'
      ],
      formulas: [],
      notes: [
        'Cặp tương ứng hay hỏi thi (`dethimau.pdf` Câu 32; `Đáp án lớp thầy Đoàn.pdf` Câu 22): Tin là vỏ / hình thức / điều biểu đạt $\\leftrightarrow$ Thông tin là lõi / nội dung / điều cần biểu đạt. Phương án đảo ngược vai trò hai vế là đáp án SAI (không xác đáng).'
      ]
    },
    {
      id: 'ch1-sec-3',
      code: '1.2.4',
      title: 'Sơ đồ khối tổng quát hệ thống thông tin 5 khối và Nhiễu',
      summary:
        'Mọi hệ thống truyền tin đều quy về mô hình tổng quát 5 khối: **Nguồn tin $\\to$ Máy phát $\\to$ Đường truyền tin (chịu tác động Nhiễu) $\\to$ Máy thu $\\to$ Bộ nhận tin**. Đặc điểm chung nhất của các khâu là đóng vai trò bộ lọc, mã hóa và thỏa mãn tiêu chí chất lượng của hệ thống.',
      keyPoints: [
        '**1. Nguồn tin (`Chương 1.pdf` tr.13; `C1 LTTT.docx` d.37–44):** Nơi sản sinh thông tin. Phân loại: **Nguồn rời rạc** (sản sinh tập tin hữu hạn) và **Nguồn liên tục** (nguồn nguyên thủy chưa qua biến đổi, sản sinh tập tin vô hạn — lưu ý phân định dựa trên *tin* chứ không dựa trên *số thể hiện*). Hai tính chất thống kê: **Tính thống kê** (xác suất xuất hiện các tin khác nhau là khác nhau: $p(a) \\neq p(b)$) và **Tính hàm ý** (xác suất xuất hiện các tin giống nhau sau các tin khác nhau là khác nhau: $p(a/b) \\neq p(o/b)$ hay $W(u/s) \\neq W(u/t)$).',
        '**2. Máy phát (`Chương 1.pdf` tr.14):** Thiết bị biến đổi tập tin thành tập tín hiệu tương ứng để truyền đi xa. Thành phần chính: *Khối điều chế* và *Khối xử lý tín hiệu*. Điều kiện bắt buộc của phép biến đổi là **phép biến đổi đơn trị hai chiều** (song ánh) để máy thu khôi phục duy nhất được tin gốc.',
        '**3. Đường truyền tin / Kênh truyền (`Chương 1.pdf` tr.15):** Môi trường vật lý truyền tín hiệu từ máy phát đến máy thu (cáp đồng, cáp quang, không gian vô tuyến...). Khi truyền trên kênh luôn xảy ra **2 hậu quả chính**: **mất mát thông tin** (do nhiễu) và **tổn hao năng lượng** (suy hao theo khoảng cách).',
        '**4. Nhiễu & 5 cách phân loại (`Chương 1.pdf` tr.15; `Câu hỏi lý thuyết CSLTTT.docx` Câu 2; `Chương 4.pdf` tr.14):** Nhiễu là tín hiệu/tác động bên ngoài không mong muốn gây rối loạn quá trình trao đổi tin tức và làm giảm độ chính xác thu tin. **5 tiêu chí phân loại đầy đủ:** (1) *Theo bề rộng phổ*: nhiễu dải rộng (tạp âm trắng) vs nhiễu dải hẹp (tạp âm màu); (2) *Theo quy luật biến thiên thời gian*: nhiễu liên tục vs nhiễu rời rạc (nhiễu xung); (3) *Theo phương thức tác động lên tín hiệu*: nhiễu cộng ($u(t)=s(t)+n(t)$), nhiễu nhân ($u(t)=\\mu(t)s(t)$), nhiễu hỗn hợp; (4) *Theo cách bức xạ*: nhiễu tích cực (nguồn phát/đài lân cận/máy gây nhiễu đối phương) vs nhiễu thụ động (phản xạ từ địa vật, mục tiêu giả); (5) *Theo nguồn gốc phát sinh*: nhiễu công nghiệp, nhiễu khí quyển, nhiễu vũ trụ.',
        '**5. Máy thu (`Chương 1.pdf` tr.16):** Thiết bị thực hiện phép biến đổi ngược lại so với máy phát để khôi phục tin ban đầu từ tín hiệu nhận được; gồm *Khối giải điều chế* và *Khối xử lý tín hiệu*.',
        '**6. Bộ nhận tin (`Chương 1.pdf` tr.17; `C1 LTTT.docx` d.58–62):** Đảm nhận **3 chức năng cơ bản**: **Lưu giữ tin**, **Biểu thị (biểu hiện) tin** và **Xử lý tin**.'
      ],
      formulas: [
        {
          id: 'ch1-f-1',
          code: '1.2.4',
          label: 'Tính thống kê và tính hàm ý của nguồn tin',
          equation: 'p(a) \\neq p(b), \\qquad W(u/s) \\neq W(u/t) \\;\\big(\\text{hay } p(a/b) \\neq p(o/b)\\big)',
          description:
            'Tính thống kê biểu thị xác suất xuất hiện các tin khác nhau là khác nhau; tính hàm ý biểu thị xác suất có điều kiện xuất hiện một tin phụ thuộc vào tin đứng trước nó.',
          note: 'Nguồn: `Chương 1.pdf` tr.13; `C1 LTTT.docx` d.43–44; `dethimau.pdf` Câu 7.'
        }
      ],
      diagramId: 'httt-5-block',
      notes: [
        'Với con người, trong các kênh giác quan (khứu giác, thính giác, thị giác, xúc giác), kênh thị giác có khả năng thông qua lớn nhất (`giữa kì 2024 L06` Câu 8).'
      ]
    },
    {
      id: 'ch1-sec-4',
      code: '1.2.5',
      title: 'Chỉ tiêu chất lượng của hệ thống thông tin',
      summary:
        'Chất lượng một hệ thống truyền tin được đánh giá qua **4 chỉ tiêu cơ bản**: Tính hữu hiệu, Tính kinh tế, Độ tin cậy và Tính an toàn (`Chương 1.pdf` tr.18).',
      keyPoints: [
        '**Tính hữu hiệu:** Thể hiện ở tốc độ truyền tin cao, truyền đồng thời nhiều tin khác nhau và chi phí tài nguyên (băng thông, công suất) cho một bit thông tin thấp (`Chương 1.pdf` tr.18; `Đáp án lớp thầy Đoàn.pdf` Câu 23).',
        '**Độ tin cậy:** Đảm bảo độ chính xác thu nhận tin cao, đo trực tiếp qua xác suất thu sai / **tỷ lệ lỗi bit (BER)** thấp (`Chương 1.pdf` tr.18; `Câu hỏi lý thuyết CSLTTT.docx` Câu 6).',
        '**Tính kinh tế:** Đánh giá chi phí đầu tư, vận hành, khai thác cho mục đích thông tin (`Chương 1.pdf` tr.18; `C1 LTTT.docx` d.69).',
        '**Tính an toàn:** Trong giáo trình và đề thi xuất hiện hai cách liệt kê bổ sung cho nhau: (a) **Nhanh chóng, bí mật, xác thực, an toàn** (`C1 LTTT.docx` d.70; `đề cuối kì 2021-2022` Câu 22); (b) **Bí mật** (không khai thác trái phép), **Xác thực** (gắn trách nhiệm gửi–nhận, ví dụ chữ ký số), **Toàn vẹn** (không cắt xén, sửa đổi nội dung và hình thức) và **Khả dụng** (cung cấp đầy đủ cho người dùng hợp pháp), kèm chỉ tiêu **QoS** cho dịch vụ thời gian thực (`Câu hỏi lý thuyết CSLTTT.docx` Câu 6; `Đề 2.pdf` Câu 3).'
      ],
      formulas: []
    },
    {
      id: 'ch1-sec-5',
      code: '1.2.6',
      title: 'Sơ đồ khối hệ thống thông tin số (10 khối) và Các phương pháp biến đổi',
      summary:
        'Hệ thống thông tin số hiện đại triển khai chuỗi **10 khối xử lý đối xứng** ở phía phát và phía thu qua kênh truyền, được điều phối bởi **Hệ thống đồng bộ (Synchronizational)** (`Chương 1.pdf` tr.19–20).',
      keyPoints: [
        '**Luồng 10 khối phía phát (`Chương 1.pdf` tr.19):** `Nguồn tin` $\\to$ `Format (Định dạng)` $\\to$ `Source Encode (Mã nguồn)` $\\to$ `Encrypt (Mã bảo mật)` $\\to$ `Channel Encode (Mã kênh)` $\\to$ `Multiplex Access (Dồn kênh — nhận thêm từ các nguồn khác)` $\\to$ `Modulate (Điều chế)` $\\to$ `Frequency Spread (Trải phổ)` $\\to$ `Multiple (Đa truy cập)` $\\to$ `XMT (Máy phát)` $\\to$ `Antena`.',
        '**Luồng 10 khối phía thu (`Chương 1.pdf` tr.19):** `Antena` $\\to$ `RCV (Máy thu)` $\\to$ `Multiple (Đa truy cập)` $\\to$ `Frequency Despread (Giải/ép phổ)` $\\to$ `Demodulate (Giải điều chế)` $\\to$ `Demux (Phân kênh — tách đến các nơi nhận tin khác)` $\\to$ `Channel Decode (Giải mã kênh)` $\\to$ `Decrypt (Giải mã bảo mật)` $\\to$ `Source Decode (Giải mã nguồn)` $\\to$ `Format (Định dạng)` $\\to$ `Nhận tin`.',
        '**Định dạng & Mã hóa nguồn (`Chương 1.pdf` tr.20; `C1 LTTT.docx` d.72–79):** Định dạng khuôn (mã hóa ký tự, lấy mẫu, lượng tử hóa, PCM, điều chế Delta); Mã nguồn giúp nén tin, giảm độ dư (`Huffman`, `Ziv-Lempel`).',
        '**Mã bảo mật (Encrypt) & Mã kênh (`Chương 1.pdf` tr.20; `C1 LTTT.docx` d.86–88, 106–110):** Mã mật biến đổi tin để không đọc được nếu thiếu khóa (mã khối, mã dòng, mã cổ điển, khóa công khai); Mã kênh (mã khối, mã liên tục) bổ sung bit kiểm tra giúp phát hiện và sửa lỗi do nhiễu.',
        '**Điều chế (`Chương 1.pdf` tr.20; `giữa kì 2024 L06` Câu 23):** Thay đổi thông số sóng mang theo tin: biên độ **ASK** ($A(t)\\sin[2\\pi f_0 t + p_0]$), tần số **FSK** ($A_0\\sin[2\\pi f(t)t + p_0]$), pha **PSK / QPSK** ($A_0\\sin[2\\pi f_0 t + p(t)]$) hoặc hỗn hợp.',
        '**Trải phổ, Ghép kênh, Đa truy nhập & Đồng bộ (`Chương 1.pdf` tr.20; `C1 LTTT.docx` d.89–105):** Trải phổ gồm nhảy tần (**FH**), chuỗi trực tiếp (**DS**), nhảy thời gian (**TH**); Ghép kênh gồm **FDM** (tần số), **TDM** (thời gian), **WDM** (bước sóng); Đa truy nhập gồm **FDMA**, **TDMA**, **CDMA** (mã), **SDMA** (không gian), **PDMA**; **Đồng bộ** gồm đồng bộ sóng mang, đồng bộ đồng hồ/dấu (bit), đồng bộ ký tự/khung và đồng bộ mạng.'
      ],
      formulas: [
        {
          id: 'ch1-f-2',
          code: '1.2.6',
          label: 'Dạng sóng điều chế số cơ bản ASK, FSK, PSK',
          equation:
            's_{\\text{ASK}}(t) = A(t)\\sin(2\\pi f_0 t + \\varphi_0), \\quad s_{\\text{FSK}}(t) = A_0\\sin(2\\pi f(t) t + \\varphi_0), \\quad s_{\\text{PSK}}(t) = A_0\\sin(2\\pi f_0 t + \\varphi(t))',
          description:
            'Tín hiệu điều chế khóa dịch biên độ (ASK), tần số (FSK) và pha (PSK) thay đổi tương ứng biên độ $A(t)$, tần số $f(t)$ hoặc pha $\\varphi(t)$ của sóng mang theo dữ liệu số.',
          note: 'Nguồn: `Chương 1.pdf` tr.20; `giữa kì 2024 L06` Câu 23.'
        }
      ],
      notes: [
        'Giải thích thứ tự khối: Mã nguồn đứng trước Mã mật để loại bỏ độ dư thống kê trước khi mã hóa; Mã mật đứng trước Mã kênh để khối Giải mã kênh ở máy thu sửa sạch lỗi bit truyền dẫn trước khi đưa vào Giải mật (tránh lan truyền lỗi khối mật mã).'
      ]
    },
    {
      id: 'ch1-sec-6',
      code: '1.2.7–1.3',
      title: 'Một số hệ thống thông tin, Xu hướng đầu cuối và Tài liệu tham khảo',
      summary:
        'Slide tổng hợp 7 hệ thống thông tin tiêu biểu, **8 cặp xu hướng phát triển thiết bị đầu cuối** cùng 5 tài liệu tham khảo chính thức của học phần (`Chương 1.pdf` tr.21–23).',
      keyPoints: [
        '**7 hệ thống thông tin tiêu biểu (`Chương 1.pdf` tr.21):** Di động, Vệ tinh, Viba, Sóng ngắn (0,1–30 MHz, 100–1000 km), Mạng điện thoại công cộng, Mạng máy tính, Mạng truyền số liệu đa dịch vụ.',
        '**8 cặp xu hướng phát triển thiết bị đầu cuối (`Chương 1.pdf` tr.22):** (1) *Analog* $\\to$ **Digital**; (2) *Narrow band* $\\to$ **Broad band**; (3) *Simplex* $\\to$ **Duplex**; (4) *Off line* $\\to$ **On line**; (5) *Mono media* $\\to$ **Multi media**; (6) *Passive* $\\to$ **Active**; (7) *Mono access* $\\to$ **Multi access**; (8) *Mono channel* $\\to$ **Multi channel** (kèm đặc tính trong đề thi `Đề thi 22.jpg` & LMS Câu 27: **Security**, **Privacy** / mạng riêng, **Adaptive** / thích nghi).',
        '**5 tài liệu tham khảo (`1.3`, `Chương 1.pdf` tr.23):** [1] Bùi Minh Tiêu (NXB ĐH&THCN, 1979); [2] Nguyễn Bình, Trần Thông Quế (HVKTQS, 1985); [3] Đặng Văn Quyết, Nguyễn Tuấn Anh (NXB Giáo dục, 1998); [4] John G. Proakis, *Digital Communication* (McGraw-Hill, 1995); [5] Nguyễn Bình, *Giáo trình lý thuyết thông tin* (HVCNBCVT, 2006).'
      ],
      formulas: [],
      notes: [
        'Đính chính đánh số slide `Chương 1.pdf` tr.21–22 (lỗi trùng số mục `1.2.7`): Cả hai trang đều in tiêu đề mục `1.2.7` ("Một số hệ thống thông tin" ở tr.21 và "Xu hướng phát triển của thiết bị đầu cuối trong HTTT" ở tr.22, thực chất tương ứng `1.2.8`). Trang 22 còn có lỗi gõ "Narron band" (`Narrow band`) và "chanel" (`channel`).'
      ]
    }
  ],
  exercises: [
    {
      id: 'ch1-ex-1',
      title: 'Phân tích điều kiện biến đổi đơn trị hai chiều tại máy phát',
      topic: 'Máy phát và Phép biến đổi',
      difficulty: 'Cơ bản',
      prompt:
        'Trong mô hình hệ thống thông tin 5 khối (`Chương 1.pdf` tr.14), một kỹ sư đề xuất ánh xạ hai tin khác nhau $a_1 \\neq a_2$ vào cùng một dạng tín hiệu $s(t)$ ở máy phát để tiết kiệm số dạng sóng phát trên kênh. Đề xuất này vi phạm điều kiện bắt buộc nào của máy phát và dẫn đến hậu quả gì?',
      hint: 'Xem lại yêu cầu của phép biến đổi tin thành tín hiệu tại khối Máy phát (`Chương 1.pdf` tr.14) và nhiệm vụ khôi phục tin của Máy thu (tr.16).',
      checkPrompt: 'Tính chất bắt buộc của phép biến đổi tin $\\leftrightarrow$ tín hiệu tại máy phát là gì?',
      expectedShortAnswer: 'đơn trị hai chiều',
      acceptedAnswers: [
        'đơn trị hai chiều',
        'đơn trị 2 chiều',
        'don tri hai chieu',
        'don tri 2 chieu',
        'phép biến đổi đơn trị hai chiều'
      ],
      steps: [
        'Bước 1: Theo sơ đồ khối tổng quát (`Chương 1.pdf` tr.14), máy phát biến đổi tập tin $A = \\{a_i\\}$ thành tập tín hiệu $S = \\{s_i(t)\\}$ phù hợp để truyền qua kênh vật lý.',
        'Bước 2: Nếu $a_1 \\neq a_2$ cùng cho ra một tín hiệu $s(t)$, phép ánh xạ chỉ còn là một chiều (nhiều-vào-một) chứ không có ánh xạ ngược duy nhất.',
        'Bước 3: Khi máy thu nhận được $s(t)$ (kể cả trên kênh không nhiễu), máy thu không thể phân biệt nguồn đã phát $a_1$ hay $a_2$, nên không khôi phục chính xác được tin gốc.',
        'Bước 4: Vì vậy, phép biến đổi tại máy phát bắt buộc phải là **phép biến đổi đơn trị hai chiều** (tương ứng một–một giữa mỗi tin và mỗi tín hiệu).'
      ],
      finalAnswer:
        'Vi phạm điều kiện **phép biến đổi đơn trị hai chiều**, khiến máy thu không thể giải mã khôi phục chính xác tin gốc.',
      sourceRef: 'Chương 1.pdf tr.14 & 16; Kỹ thuật truyền số liệu chương 1.docx Câu 26 & 39'
    },
    {
      id: 'ch1-ex-2',
      title: 'Phân biệt Thông tin – Tin – Tín hiệu và tính thống kê vs tính hàm ý',
      topic: 'Thông tin, Tin, Tín hiệu & Nguồn tin',
      difficulty: 'Trung bình',
      prompt:
        'Một cảm biến khí tượng gửi giá trị độ ẩm $78\\%$ dưới dạng bản tin nhị phân ASCII 8 bit bằng cách thay đổi pha của sóng mang vô tuyến $2{,}4\\text{ GHz}$. (a) Hãy chỉ rõ đâu là **Thông tin**, **Tin**, và **Tín hiệu** (lưu ý bản chất vật lý của tín hiệu). (b) Nếu thống kê cho thấy trong tiếng Việt xác suất xuất hiện chữ cái `u` sau `q` khác hẳn sau `t`, tức là $W(u/q) \\neq W(u/t)$, còn xác suất riêng của `a` khác `x`, tức là $p(a) \\neq p(x)$, hãy gọi tên đúng 2 tính chất tương ứng của nguồn tin.',
      hint: 'Áp dụng cặp lõi/vỏ/tham số biến thiên (`Chương 1.pdf` tr.9–11) và phân biệt $p(a) \\neq p(b)$ với $W(u/s) \\neq W(u/t)$ (tr.13).',
      checkPrompt: 'Biểu thức $W(u/q) \\neq W(u/t)$ phản ánh tính chất nào của nguồn tin?',
      expectedShortAnswer: 'tính hàm ý',
      acceptedAnswers: ['tính hàm ý', 'hàm ý', 'tinh ham y', 'ham y'],
      steps: [
        '**(a) Phân biệt 3 khái niệm:**',
        '**Thông tin** (lõi, nội dung, điều cần biểu đạt): giá trị độ ẩm thực tế $78\\%$ mà cảm biến đo được.',
        '**Tin** (vỏ, hình thức, điều biểu đạt): chuỗi ký tự / byte nhị phân ASCII biểu diễn con số $78\\%$.',
        '**Tín hiệu:** tham số **pha biến thiên theo thời gian** của sóng mang vô tuyến $2{,}4\\text{ GHz}$ phản ánh chuỗi bit truyền đi (lưu ý: không phải bản thân sóng điện từ mà chính *tham số biến thiên* của nó mới là tín hiệu).',
        '**(b) Hai tính chất nguồn tin:** $p(a) \\neq p(x)$ là **Tính thống kê** (các tin khác nhau có xác suất xuất hiện khác nhau); $W(u/q) \\neq W(u/t)$ là **Tính hàm ý** (xác suất xuất hiện một tin phụ thuộc vào tin đứng trước).'
      ],
      finalAnswer:
        'Thông tin: độ ẩm 78%; Tin: chuỗi byte ASCII; Tín hiệu: pha biến thiên của sóng mang; $p(a) \\neq p(x)$ là **tính thống kê** và $W(u/q) \\neq W(u/t)$ là **tính hàm ý**.',
      sourceRef: 'Chương 1.pdf tr.9–13; C1 LTTT.docx d.43–44 & 119–130; dethimau.pdf Câu 7 & 32'
    },
    {
      id: 'ch1-ex-3',
      title: 'Hậu quả trên đường truyền tin và 3 chức năng Bộ nhận tin',
      topic: 'Đường truyền tin & Bộ nhận tin',
      difficulty: 'Cơ bản',
      prompt:
        'Trên tuyến truyền dẫn cáp đồng dài 15 km, biên độ xung điện giảm xuống còn 1/4 mức phát và một số bit bị đảo do nhiễu xung công nghiệp. Ở đầu cuối thu, hệ thống ghi dữ liệu vào ổ đĩa, hiển thị biểu đồ thời gian thực trên màn hình và chạy thuật toán phát hiện bất thường. Hãy xác định 2 hậu quả chính do đường truyền gây ra và ánh xạ 3 tác vụ của đầu cuối thu vào 3 chức năng của **Bộ nhận tin**.',
      hint: 'Đối chiếu `Chương 1.pdf` tr.15 (Kênh truyền tin) và tr.17 (Bộ nhận tin).',
      checkPrompt: 'Hai hậu quả chính trên đường truyền gồm tổn hao năng lượng và cụm từ 4 tiếng nào?',
      expectedShortAnswer: 'mất mát thông tin',
      acceptedAnswers: ['mất mát thông tin', 'mat mat thong tin'],
      steps: [
        '**1. Hai hậu quả trên đường truyền (`Chương 1.pdf` tr.15):**',
        'Biên độ xung giảm còn 1/4 phản ánh **tổn hao năng lượng** do suy hao môi trường vật lý.',
        'Bit bị đảo bởi nhiễu gây **mất mát thông tin** (sai lệch tin thu so với tin phát).',
        '**2. Ánh xạ 3 chức năng của Bộ nhận tin (`Chương 1.pdf` tr.17):**',
        'Ghi dữ liệu vào ổ đĩa $\\leftrightarrow$ **Lưu giữ tin**.',
        'Hiển thị biểu đồ lên màn hình $\\leftrightarrow$ **Biểu thị (biểu hiện) tin**.',
        'Chạy thuật toán phát hiện bất thường $\\leftrightarrow$ **Xử lý tin**.'
      ],
      finalAnswer:
        '2 hậu quả: **tổn hao năng lượng** và **mất mát thông tin**; 3 chức năng bộ nhận tin: **lưu giữ tin**, **biểu thị tin**, **xử lý tin**.',
      sourceRef: 'Chương 1.pdf tr.15 & 17; C1 LTTT.docx d.49–62; Kỹ thuật truyền số liệu chương 1.docx Câu 28 & 40'
    },
    {
      id: 'ch1-ex-4',
      title: 'Phân loại nhiễu đầy đủ theo 5 tiêu chí của học phần',
      topic: 'Nhiễu trong truyền tin',
      difficulty: 'Trung bình',
      prompt:
        'Một tuyến liên lạc sóng ngắn (HF) chịu đồng thời 4 tác nhân nhiễu: (1) Tạp âm nhiệt có mật độ phổ công suất trải đều trên toàn băng tần; (2) Tia sét khí quyển phát sinh xung điện ngắn rời rạc cộng vào tín hiệu thu; (3) Sóng phản xạ từ tầng điện ly và dãy núi làm suy giảm đa đường nhân với tín hiệu $u(t) = \\mu(t)s(t) + n(t)$; (4) Đài phát gây nhiễu có chủ đích của đối phương. Hãy phân loại 4 tác nhân này theo đầy đủ **5 cách phân loại nhiễu** trong giáo trình.',
      hint: '5 tiêu chí gồm: bề rộng phổ, quy luật biến thiên thời gian, phương thức tác động, cách bức xạ và nguồn gốc phát sinh (`Câu hỏi lý thuyết CSLTTT.docx` Câu 2; `Chương 4.pdf` tr.14).',
      steps: [
        '**Tiêu chí 1 — Theo bề rộng phổ:** (1) là **nhiễu dải rộng (tạp âm trắng)**; nhiễu chỉ chiếm băng hẹp quanh sóng mang gọi là **nhiễu dải hẹp (tạp âm màu)**.',
        '**Tiêu chí 2 — Theo quy luật biến thiên thời gian:** (1) tồn tại thường xuyên là **nhiễu liên tục**; (2) xuất hiện thành từng xung rời rạc là **nhiễu rời rạc (nhiễu xung)**.',
        '**Tiêu chí 3 — Theo phương thức tác động lên tín hiệu:** (2) tác động cộng $n(t)$ là **nhiễu cộng**; (3) hệ số truyền đạt biến thiên $\\mu(t)$ làm méo biên độ là **nhiễu nhân**; khi có cả hai như $u(t) = \\mu(t)s(t) + n(t)$ là **nhiễu hỗn hợp**.',
        '**Tiêu chí 4 — Theo cách bức xạ:** (4) do nguồn bức xạ năng lượng hướng vào hệ thống là **nhiễu tích cực**; (3) tia phản xạ từ địa vật/mục tiêu giả dội lại là **nhiễu thụ động**.',
        '**Tiêu chí 5 — Theo nguồn gốc phát sinh:** (2) là **nhiễu khí quyển** (cùng nhóm với *nhiễu công nghiệp* từ máy móc/động cơ và *nhiễu vũ trụ* từ mặt trời/các vì sao).'
      ],
      finalAnswer:
        'Đã phân loại đầy đủ theo cả 5 tiêu chí: bề rộng phổ, thời gian tồn tại, phương thức tác động, cách bức xạ và nguồn gốc.',
      sourceRef: 'Chương 1.pdf tr.15; Chương 4.pdf tr.14; Câu hỏi lý thuyết CSLTTT.docx Câu 2; dethimau.pdf Câu 8'
    },
    {
      id: 'ch1-ex-5',
      title: 'Đánh giá 4 chỉ tiêu chất lượng và thuộc tính an toàn HTTT',
      topic: 'Chỉ tiêu chất lượng HTTT',
      difficulty: 'Trung bình',
      prompt:
        'Một mạng truyền số liệu phục vụ hội nghị truyền hình nội bộ có băng thông lớn cho phép truyền đồng thời 40 luồng HD với chi phí thuê kênh rẻ. Tuy nhiên, gói tin không được mã mật nên bị nghe lén, đôi lúc bị chèn gói giả mạo và tỷ lệ lỗi bit tăng lên $\\text{BER} = 10^{-2}$ gây vỡ hình. Hãy phân tích xem hệ thống đạt và vi phạm những chỉ tiêu chất lượng nào (`Chương 1.pdf` tr.18) và chỉ rõ từng thuộc tính của **Tính an toàn** bị ảnh hưởng.',
      hint: 'Đối chiếu 4 chỉ tiêu: Hữu hiệu, Kinh tế, Độ tin cậy, Tính an toàn (Bí mật, Xác thực, Toàn vẹn, Khả dụng/Nhanh chóng & QoS).',
      steps: [
        '**1. Chỉ tiêu đạt được — Tính hữu hiệu:** truyền tốc độ cao và đồng thời nhiều luồng tin (40 luồng HD).',
        '**Tính kinh tế:** chi phí đầu tư, thuê kênh hợp lý.',
        '**2. Chỉ tiêu vi phạm — Độ tin cậy:** tỷ lệ lỗi bit $\\text{BER} = 10^{-2}$ quá cao làm sai lệch dữ liệu thu.',
        '**Tính an toàn:** vi phạm thuộc tính **Bí mật** (bị nghe lén do thiếu mã mật), **Xác thực & Toàn vẹn** (bị chèn gói giả mạo làm biến dạng nội dung/nguồn gốc bản tin). Với dịch vụ thời gian thực (hội nghị hình ảnh), vỡ hình/trễ còn ảnh hưởng tới **QoS** và tính **Nhanh chóng**.'
      ],
      finalAnswer:
        'Đạt **Tính hữu hiệu** & **Tính kinh tế**; vi phạm **Độ tin cậy** (BER cao) và **Tính an toàn** (Bí mật, Xác thực, Toàn vẹn).',
      sourceRef: 'Chương 1.pdf tr.18; C1 LTTT.docx d.66–70; Câu hỏi lý thuyết CSLTTT.docx Câu 6; Đề 2.pdf Câu 3'
    },
    {
      id: 'ch1-ex-6',
      title: 'Thiết kế luồng 10 khối trong Hệ thống thông tin số',
      topic: 'Sơ đồ khối HTTT số',
      difficulty: 'Vận dụng',
      prompt:
        'Một tuyến thông tin vệ tinh số cần thực hiện 5 công đoạn ở phía phát: (1) Lượng tử hóa và định dạng khung dữ liệu (`Format`); (2) Nén dữ liệu theo thuật toán Huffman (`Source Encode`); (3) Mã hóa bảo mật bằng khóa bí mật (`Encrypt`); (4) Thêm bit kiểm tra Cyclic (`Channel Encode`); (5) Điều chế QPSK và trải phổ chuỗi trực tiếp DS (`Modulate + Spread`). Hãy sắp xếp đúng thứ tự theo sơ đồ 10 khối (`Chương 1.pdf` tr.19) và giải thích vai trò phối hợp của khối **Đồng bộ** cùng lý do thứ tự `Source Encode` $\\to$ `Encrypt` $\\to$ `Channel Encode`.',
      hint: 'Kiểm tra thứ tự từ trái sang phải trên hàng phát của sơ đồ `Chương 1.pdf` tr.19.',
      checkPrompt: 'Viết chuỗi 5 chữ số thứ tự đúng từ trái sang phải ở phía phát (ví dụ: `54321`):',
      expectedShortAnswer: '12345',
      acceptedAnswers: ['12345', '1-2-3-4-5', '1 2 3 4 5'],
      steps: [
        '**1. Thứ tự chuẩn phía phát:** **(1) Định dạng $\\to$ (2) Mã nguồn $\\to$ (3) Mã bảo mật $\\to$ (4) Mã kênh $\\to$ (5) Điều chế & Trải phổ** (sau đó qua Đa truy nhập $\\to$ Máy phát XMT $\\to$ Antena).',
        '**2. Lý do `Mã nguồn` đứng trước `Mã bảo mật`:** Nén dữ liệu trước giúp giảm kích thước luồng bit cần mã mật và loại bỏ cấu trúc lặp thống kê dễ bị thám mã.',
        '**3. Lý do `Mã bảo mật` đứng trước `Mã kênh`:** Ở phía thu, **Giải mã kênh** phải sửa hết lỗi bit do kênh nhiễu gây ra *trước khi* đưa vào **Giải mã bảo mật**, tránh hiện tượng sai 1 bit làm hỏng toàn bộ khối giải mật.',
        '**4. Vai trò khối Đồng bộ (`Synchronizational`):** Điều phối đồng bộ sóng mang, đồng bộ đồng hồ (bit) và đồng bộ khung/ký tự để phía thu giải điều chế, tách kênh và giải mã đúng ranh giới.'
      ],
      finalAnswer:
        'Thứ tự chuẩn phía phát là **1 $\\to$ 2 $\\to$ 3 $\\to$ 4 $\\to$ 5**, được điều phối xuyên suốt bởi hệ thống Đồng bộ.',
      sourceRef: 'Chương 1.pdf tr.19–20; C1 LTTT.docx d.71–110; Kỹ thuật truyền số liệu chương 1.docx Câu 13, 30, 36, 38'
    },
    {
      id: 'ch1-ex-7',
      title: 'Đối chiếu 8 cặp xu hướng phát triển thiết bị đầu cuối',
      topic: 'Xu hướng thiết bị đầu cuối',
      difficulty: 'Cơ bản',
      prompt:
        'Trạm điện báo/thoại cố định thế hệ cũ chỉ truyền tín hiệu tương tự một chiều tại một thời điểm trên một kênh đơn, băng hẹp, ngoại tuyến và không thích nghi. Hãy chuyển đổi toàn bộ các đặc tính của thiết bị cũ sang 8 đặc tính thiết bị mới theo bảng xu hướng phát triển thiết bị đầu cuối (`Chương 1.pdf` tr.22) và bổ sung các đặc tính xuất hiện trong đề thi (`Đề thi 22.jpg`, LMS Câu 27).',
      hint: 'Nhớ 8 cặp đối ngẫu trên `Chương 1.pdf` tr.22 (`Analog/Digital`, `Narrowband/Broadband`, `Simplex/Duplex`...).',
      steps: [
        '1. **Analog $\\to$ Digital:** xử lý và truyền dẫn ở miền số.',
        '2. **Narrow band $\\to$ Broad band:** mở rộng dải thông phục vụ truyền tốc độ cao.',
        '3. **Simplex $\\to$ Duplex:** từ đơn công một chiều sang song công hai chiều đồng thời.',
        '4. **Off line $\\to$ On line:** kết nối trực tuyến liên tục.',
        '5. **Mono media $\\to$ Multi media:** đa phương tiện (thoại, văn bản, ảnh, video).',
        '6. **Passive $\\to$ Active:** từ thụ động sang chủ động tương tác và **thích nghi (Adaptive)**.',
        '7. **Mono access $\\to$ Multi access:** đa truy nhập nhiều người dùng/mạng.',
        '8. **Mono channel $\\to$ Multi channel:** truyền đa kênh đồng thời; đồng thời đề thi nhấn mạnh thêm **Security** (bảo mật) và **Privacy** (mạng riêng).'
      ],
      finalAnswer:
        'Thiết bị mới dịch chuyển sang Digital, Broadband, Duplex, Online, Multi-media, Active/Adaptive, Multi-access, Multi-channel, Security & Privacy.',
      sourceRef: 'Chương 1.pdf tr.22; Đề thi 22.jpg Câu 22; Kỹ thuật truyền số liệu chương 1.docx Câu 27 & 29'
    },
    {
      id: 'ch1-ex-8',
      title: 'Nhận diện dạng sóng điều chế số ASK, FSK, PSK và kỹ thuật ghép kênh/đa truy nhập',
      topic: 'Kỹ thuật biến đổi trong HTTT số',
      difficulty: 'Trung bình',
      prompt:
        'Trong một hệ thống thông tin số (`Chương 1.pdf` tr.20), xét 3 dạng sóng điều chế: (i) $s_1(t) = A(t)\\sin(2\\pi f_0 t + \\varphi_0)$; (ii) $s_2(t) = A_0\\sin(2\\pi f(t) t + \\varphi_0)$; (iii) $s_3(t) = A_0\\sin(2\\pi f_0 t + \\varphi(t))$. Hãy gọi tên từng phương pháp điều chế tương ứng và cho biết các cặp `FDM/FDMA`, `TDM/TDMA`, `CDMA`, `SDMA` phân chia tài nguyên theo tiêu chí nào?',
      hint: 'Quan sát đại lượng nào phụ thuộc thời gian $t$ ($A(t)$, $f(t)$ hay $\\varphi(t)$) và đối chiếu mục 1.2.6 (`Chương 1.pdf` tr.20).',
      checkPrompt:
        'Dạng sóng $s_2(t) = A_0\\sin(2\\pi f(t) t + \\varphi_0)$ thuộc phương pháp điều chế viết tắt 3 chữ cái nào?',
      expectedShortAnswer: 'FSK',
      acceptedAnswers: ['fsk', 'FSK'],
      steps: [
        '**1. Nhận diện dạng sóng điều chế:**',
        '$s_1(t)$ biến đổi biên độ $A(t)$ $\\implies$ **ASK** (Amplitude Shift Keying — điều biên khóa dịch).',
        '$s_2(t)$ biến đổi tần số $f(t)$ $\\implies$ **FSK** (Frequency Shift Keying — điều tần khóa dịch / manip tần số).',
        '$s_3(t)$ biến đổi pha $\\varphi(t)$ $\\implies$ **PSK** (Phase Shift Keying — điều pha khóa dịch).',
        '**2. Tiêu chí phân chia tài nguyên ghép kênh & đa truy nhập:** **FDM / FDMA** theo dải **tần số** (Frequency); **TDM / TDMA** theo khe **thời gian** (Time); **WDM** theo **bước sóng** quang (Wavelength); **CDMA** theo **mã** trực giao/giả ngẫu nhiên (Code); **SDMA** theo **không gian** / búp sóng định hướng (Space).'
      ],
      finalAnswer:
        '$s_1(t)$ là **ASK**, $s_2(t)$ là **FSK**, $s_3(t)$ là **PSK**; ghép kênh/đa truy nhập chia theo tần số, thời gian, bước sóng, mã và không gian.',
      sourceRef: 'Chương 1.pdf tr.20; giữa kì 2024 L06 Câu 23; Kỹ thuật truyền số liệu chương 1.docx Câu 1, 17, 21, 31'
    }
  ],
  quizzes: [
    {
      id: 'ch1-q-1',
      type: 'mcq',
      topic: 'Nguồn tin',
      prompt:
        'Cho biểu thức xác suất có điều kiện $W(u/s) \\neq W(u/t)$ (xác suất xuất hiện tin $u$ sau tin $s$ khác sau tin $t$). Biểu thức này mô tả tính chất nào của nguồn tin?',
      options: [
        'Tính thống kê của nguồn tin',
        'Tính hàm ý của nguồn tin',
        'Tính ngẫu nhiên của đường truyền',
        'Tính đơn trị hai chiều của máy phát'
      ],
      correctIndex: 1,
      explanation:
        'Theo `Chương 1.pdf` tr.13, `C1 LTTT.docx` d.44 và `dethimau.pdf` Câu 7, tính hàm ý của nguồn tin thể hiện ở việc xác suất xuất hiện các tin giống nhau sau các tin khác nhau là khác nhau: $W(u/s) \\neq W(u/t)$.',
      sourceRef: 'Chương 1.pdf tr.13; dethimau.pdf Câu 7'
    },
    {
      id: 'ch1-q-2',
      type: 'short-answer',
      topic: 'Đường truyền tin',
      prompt:
        'Khi tín hiệu đi qua đường truyền tin (kênh vật lý), có hai hậu quả chính luôn xảy ra là tổn hao năng lượng và cụm từ 4 tiếng nào?',
      acceptedAnswers: ['mất mát thông tin', 'mat mat thong tin'],
      explanation:
        'Theo `Chương 1.pdf` tr.15 và `C1 LTTT.docx` d.52–54, truyền tin qua môi trường vật lý gây ra hai hậu quả chính: tổn hao năng lượng và mất mát thông tin.',
      sourceRef: 'Chương 1.pdf tr.15; C1 LTTT.docx d.52–54'
    },
    {
      id: 'ch1-q-3',
      type: 'mcq',
      topic: 'Lịch sử và vị trí môn học',
      prompt:
        'Nhà khoa học nào lần đầu đưa ra khái niệm "Số đo lượng thông tin" vào năm 1928, đặt nền móng cho Lý thuyết thông tin?',
      options: ['Claude Shannon', 'R. Hartley', 'V. A. Kachennhicov', 'Norbert Wiener'],
      correctIndex: 1,
      explanation:
        'Theo `Chương 1.pdf` tr.5 và `C1 LTTT.docx` d.114, Hartley là người đầu tiên đưa ra khái niệm "Số đo lượng thông tin" vào năm 1928; sau đó Geeb, Kachennhicov, Khinchin, Wiener và Shannon tiếp tục hoàn thiện.',
      sourceRef: 'Chương 1.pdf tr.5; C1 LTTT.docx d.114'
    },
    {
      id: 'ch1-q-4',
      type: 'mcq',
      topic: 'Vị trí và nhiệm vụ môn học',
      prompt:
        'Theo cây phân nhánh trong `Chương 1.pdf` tr.5, môn **Cơ sở lý thuyết truyền tin** được hình thành từ sự kết hợp trực tiếp của hai nhánh nào?',
      options: [
        'Lý thuyết thông tin ngữ nghĩa và Liên lạc phi điện',
        'LTTT toán học (phi xác suất) và Liên lạc phi điện',
        'LTTT toán học (xác suất) và Liên lạc điện',
        'Lý thuyết thông tin ngữ nghĩa và Liên lạc điện'
      ],
      correctIndex: 2,
      explanation:
        'Theo sơ đồ cây ở `Chương 1.pdf` tr.5, hai mũi tên hợp thành "Cơ sở lý thuyết truyền tin" xuất phát từ "LTTT.TH (Xác suất)" và "Liên lạc điện".',
      sourceRef: 'Chương 1.pdf tr.5'
    },
    {
      id: 'ch1-q-5',
      type: 'mcq',
      topic: 'Thông tin và Lượng thông tin',
      prompt:
        'Theo bài kiểm tra chính thức (`Đáp án lớp thầy Đoàn.pdf` Câu 2), phát biểu nào sau đây trả lời đúng câu hỏi "Thông tin là gì?"?',
      options: [
        'Được xác định bằng độ bất định trước khi nhận tin trừ độ bất định sau khi nhận tin',
        'Được xác định theo biểu thức $I(x) = k\\ln p(x)$',
        'Sự hiểu biết về sự vật, hiện tượng thông qua các hoạt động lao động, học tập, nghiên cứu',
        'Cả 3 phương án trên'
      ],
      correctIndex: 2,
      explanation:
        'Hai phương án đầu định nghĩa "lượng thông tin" (số đo), còn "thông tin" là sự hiểu biết thu nhận được từ thế giới vật chất qua lao động, học tập, nghiên cứu (được chấm đáp án đúng trong `Đáp án lớp thầy Đoàn.pdf` tr.1 và `giữa kì 2024 l02` Câu 4).',
      sourceRef: 'Đáp án lớp thầy Đoàn.pdf tr.1 Câu 2; giữa kì 2024 l02 Câu 4'
    },
    {
      id: 'ch1-q-6',
      type: 'mcq',
      topic: 'Thông tin và Tin',
      prompt:
        'Trong các mô tả mối quan hệ giữa **Thông tin** và **Tin** dưới đây, mối quan hệ nào được xem là **KHÔNG xác đáng**?',
      options: [
        'Tin là hình thức, Thông tin là nội dung',
        'Tin là vỏ của vấn đề, Thông tin là lõi của vấn đề',
        'Tin là điều cần biểu đạt, Thông tin là điều biểu đạt',
        'Cả ba phương án trên'
      ],
      correctIndex: 2,
      explanation:
        'Theo `C1 LTTT.docx` d.126, `Đáp án lớp thầy Đoàn.pdf` tr.10 Câu 22 và `Đề thi K17` Câu 35, Tin là thứ biểu đạt (hình thức, vỏ) còn Thông tin là thứ cần biểu đạt (nội dung, lõi). Phương án đảo ngược "Tin là điều cần biểu đạt, Thông tin là điều biểu đạt" là không xác đáng.',
      sourceRef: 'Đáp án lớp thầy Đoàn.pdf tr.10 Câu 22; Đề thi K17 Câu 35'
    },
    {
      id: 'ch1-q-7',
      type: 'mcq',
      topic: 'Thông tin và Tin',
      prompt:
        'Trong các mô tả mối quan hệ giữa **Thông tin** và **Tin** dưới đây, mối quan hệ nào được xem là xác đáng?',
      options: [
        'Tin là hình thức, thông tin là nội dung',
        'Tin là vỏ của vấn đề, thông tin là lõi của vấn đề',
        'Tin là điều biểu đạt, thông tin là điều cần biểu đạt',
        'Cả ba phương án trên'
      ],
      correctIndex: 3,
      explanation:
        'Theo `Chương 1.pdf` tr.9–10, `C1 LTTT.docx` d.126 và `dethimau.pdf` Câu 32, cả ba cách diễn đạt đều mô tả đúng quan hệ giữa Tin (vỏ/hình thức/điều biểu đạt) và Thông tin (lõi/nội dung/điều cần biểu đạt).',
      sourceRef: 'dethimau.pdf Câu 32; Đề thi K17 Câu 29'
    },
    {
      id: 'ch1-q-8',
      type: 'mcq',
      topic: 'Nguồn tin liên tục',
      prompt: 'Nguồn tin liên tục là những nguồn tin nào dưới đây?',
      options: [
        'Nguồn sinh ra vô hạn các tin',
        'Nguồn sinh ra các tin liên tục',
        'Nguồn tin nguyên thủy (nguồn chưa qua phép biến đổi nào)',
        'Cả ba phương án trên'
      ],
      correctIndex: 3,
      explanation:
        'Theo `dethimau.pdf` Câu 30 và `C1 LTTT.docx` d.39–40, nguồn tin liên tục sản sinh tập tin vô hạn các tin liên tục và là nguồn tin nguyên thủy chưa qua rời rạc hóa.',
      sourceRef: 'dethimau.pdf Câu 30; C1 LTTT.docx d.39–40'
    },
    {
      id: 'ch1-q-9',
      type: 'mcq',
      topic: 'Phân định nguồn tin',
      prompt:
        'Việc phân định **nguồn liên tục** và **nguồn rời rạc** KHÔNG dựa vào kết luận nào sau đây?',
      options: [
        'Nguồn liên tục là nguồn sản ra vô hạn các thể hiện',
        'Nguồn liên tục là nguồn sản ra vô hạn các tin',
        'Nguồn rời rạc là nguồn sản ra hữu hạn các tin',
        'Nguồn rời rạc là nguồn sản ra hữu hạn các thể hiện'
      ],
      correctIndex: 3,
      explanation:
        'Theo `C1 LTTT.docx` d.39–42 và `Đề thi` Câu 2, tiêu chí phân định nguồn là số lượng tin (rời rạc: tập tin hữu hạn; liên tục: tập tin vô hạn). Một nguồn rời rạc với tập tin hữu hạn (ví dụ bit 0/1) vẫn có thể sinh ra vô hạn các thể hiện (chuỗi tin), nên kết luận "nguồn rời rạc sản ra hữu hạn các thể hiện" là sai.',
      sourceRef: 'Đề thi 2.jpg Câu 2; C1 LTTT.docx d.39–42'
    },
    {
      id: 'ch1-q-10',
      type: 'mcq',
      topic: 'Tín hiệu',
      prompt:
        'Trong hệ thống truyền tin, tại sao thông tin không thể truyền trực tiếp mà phải thông qua **tín hiệu**?',
      options: [
        'Vì thông tin không thể tồn tại ngoài vật thể',
        'Vì thông tin luôn ở dạng số nên cần mã hóa',
        'Vì thông tin cần được biến đổi thành dạng năng lượng phù hợp với môi trường truyền dẫn',
        'Vì thông tin cần được bảo mật bằng tín hiệu'
      ],
      correctIndex: 2,
      explanation:
        'Theo `Chương 1.pdf` tr.11, `Câu hỏi lý thuyết CSLTTT.docx` Câu 1 và LMS Câu 7, thông tin phải được gắn lên vật mang năng lượng (điện, điện từ, ánh sáng, âm thanh) dưới dạng các tham số biến thiên gọi là tín hiệu để truyền qua môi trường vật lý.',
      sourceRef: 'Chương 1.pdf tr.11; LMS Ch.1 Câu 7'
    },
    {
      id: 'ch1-q-11',
      type: 'mcq',
      topic: 'Nguồn tin',
      prompt: 'Bản chất **thống kê** của nguồn tin thể hiện dưới hình thức nào sau đây?',
      options: [
        'Các tin mà nguồn sinh ra là rời rạc',
        'Xác suất xuất hiện các tin giống nhau sau các tin khác nhau là khác nhau',
        'Các tin mà nguồn sinh ra là liên tục',
        'Các tin khác nhau xuất hiện với xác suất khác nhau'
      ],
      correctIndex: 3,
      explanation:
        'Theo `Chương 1.pdf` tr.13, `C1 LTTT.docx` d.43 và `Đáp án lớp thầy Đoàn.pdf` Câu 14 (chấm đúng), bản chất thống kê là $p(a) \\neq p(b)$ — các tin khác nhau có xác suất xuất hiện khác nhau. Phương án B mô tả tính hàm ý.',
      sourceRef: 'Chương 1.pdf tr.13; Đáp án lớp thầy Đoàn.pdf Câu 14'
    },
    {
      id: 'ch1-q-12',
      type: 'mcq',
      topic: 'Máy phát',
      prompt:
        'Phép biến đổi của **máy phát** trong hệ thống thông tin phải là phép biến đổi đơn trị hai chiều để đảm bảo điều gì?',
      options: [
        'Máy thu không cần giải mã',
        'Tín hiệu không bị suy hao khi truyền',
        'Tín hiệu truyền đi có biên độ cố định',
        'Có thể khôi phục lại chính xác tin gốc từ tín hiệu nhận được'
      ],
      correctIndex: 3,
      explanation:
        'Theo `Chương 1.pdf` tr.14 & 16 và LMS Câu 26 & 39, tính đơn trị hai chiều đảm bảo mỗi tin ứng với duy nhất một tín hiệu và ngược lại, giúp máy thu giải ngược chính xác tin gốc.',
      sourceRef: 'Chương 1.pdf tr.14; LMS Ch.1 Câu 26 & 39'
    },
    {
      id: 'ch1-q-13',
      type: 'mcq',
      topic: 'Phân loại nhiễu',
      prompt:
        'Nếu phân loại nhiễu theo **quy luật biến thiên thời gian** của nhiễu thì có những loại nhiễu nào sau đây?',
      options: [
        'Nhiễu tạp âm trắng, nhiễu tạp âm màu',
        'Nhiễu cộng, nhiễu nhân',
        'Nhiễu dải rộng, nhiễu dải hẹp',
        'Nhiễu liên tục, nhiễu rời rạc'
      ],
      correctIndex: 3,
      explanation:
        'Theo `dethimau.pdf` Câu 8 và `Câu hỏi lý thuyết CSLTTT.docx` Câu 2, theo quy luật biến thiên thời gian gồm nhiễu liên tục và nhiễu rời rạc (nhiễu xung). Tạp âm trắng/màu và dải rộng/hẹp là theo bề rộng phổ; cộng/nhân là theo phương thức tác động.',
      sourceRef: 'dethimau.pdf Câu 8; Câu hỏi lý thuyết CSLTTT.docx Câu 2'
    },
    {
      id: 'ch1-q-14',
      type: 'mcq',
      topic: 'Phân loại nhiễu',
      prompt: 'Theo cách phân loại nhiễu theo bề rộng phổ, **nhiễu dải rộng** được gọi là gì?',
      options: [
        'Nhiễu tạp âm trắng',
        'Nhiễu tạp âm màu',
        'Nhiễu xung',
        'Cả tạp âm màu và nhiễu xung'
      ],
      correctIndex: 0,
      explanation:
        'Theo `Câu hỏi lý thuyết CSLTTT.docx` Câu 2 và `Đề thi` Câu 4, nhiễu dải rộng (phổ trải đều như ánh sáng trắng) gọi là tạp âm trắng; nhiễu dải hẹp gọi là tạp âm màu.',
      sourceRef: 'Đề thi 4.jpg Câu 4; Câu hỏi lý thuyết CSLTTT.docx Câu 2'
    },
    {
      id: 'ch1-q-15',
      type: 'mcq',
      topic: 'Bộ nhận tin',
      prompt: 'Trong hệ thống thông tin, khối **Nhận tin** (bộ nhận tin) thực hiện những chức năng nào sau đây?',
      options: ['Lưu giữ tin', 'Biểu thị (biểu hiện) tin', 'Xử lý tin', 'Cả ba phương án trên'],
      correctIndex: 3,
      explanation:
        'Theo `Chương 1.pdf` tr.17, `C1 LTTT.docx` d.58–62 và `Đáp án lớp thầy Đoàn.pdf` Câu 24 (chấm đúng), bộ nhận tin thực hiện cả 3 chức năng: lưu giữ tin, biểu thị tin và xử lý tin.',
      sourceRef: 'Chương 1.pdf tr.17; Đáp án lớp thầy Đoàn.pdf Câu 24'
    },
    {
      id: 'ch1-q-16',
      type: 'mcq',
      topic: 'Hệ thống thông tin',
      prompt: 'Đặc điểm chung nhất của các khâu (các khối) trong hệ thống truyền tin là gì?',
      options: [
        'Bộ lọc',
        'Mã hóa',
        'Thỏa mãn tiêu chí chất lượng nào đó của hệ thống truyền tin',
        'Cả 3 phương án trên'
      ],
      correctIndex: 3,
      explanation:
        'Theo `Đáp án lớp thầy Đoàn.pdf` tr.13 Câu 29 (chấm đúng), các khâu trong hệ thống truyền tin mang đặc điểm chung của bộ lọc, phép mã hóa (biến đổi) và cùng hướng tới thỏa mãn các tiêu chí chất lượng của hệ thống.',
      sourceRef: 'Đáp án lớp thầy Đoàn.pdf tr.13 Câu 29; giữa kì 2024 L06 Câu 7'
    },
    {
      id: 'ch1-q-17',
      type: 'mcq',
      topic: 'Chỉ tiêu chất lượng',
      prompt: 'Chỉ tiêu kỹ thuật nào sau đây được sử dụng để đánh giá chất lượng của một hệ thống truyền tin?',
      options: ['Tính kinh tế', 'Tính hữu hiệu', 'Độ tin cậy', 'Cả ba phương án trên'],
      correctIndex: 3,
      explanation:
        'Theo `Chương 1.pdf` tr.18 và `Đề thi K17` Câu 11, chất lượng hệ thống thông tin được đánh giá bởi 4 chỉ tiêu cơ bản: Tính hữu hiệu, Tính kinh tế, Độ tin cậy (BER) và Tính an toàn.',
      sourceRef: 'Chương 1.pdf tr.18; Đề thi K17 Câu 11'
    },
    {
      id: 'ch1-q-18',
      type: 'mcq',
      topic: 'Chỉ tiêu chất lượng',
      prompt: 'Tính **hữu hiệu** của một hệ thống truyền tin thể hiện chủ yếu ở khía cạnh nào?',
      options: [
        'Có tính bí mật cao và xác thực',
        'Có độ chính xác cao và quyền truy cập',
        'Có tốc độ truyền tin cao và truyền được đồng thời nhiều tin',
        'Cả 3 phương án trên'
      ],
      correctIndex: 2,
      explanation:
        'Theo `C1 LTTT.docx` d.67, `Đáp án lớp thầy Đoàn.pdf` Câu 23 (chấm đúng) và `giữa kì 2024 l02` Câu 1 (chấm đúng), tính hữu hiệu thể hiện ở tốc độ truyền tin cao và khả năng truyền đồng thời nhiều tin.',
      sourceRef: 'Đáp án lớp thầy Đoàn.pdf Câu 23; giữa kì 2024 l02 Câu 1'
    },
    {
      id: 'ch1-q-19',
      type: 'mcq',
      topic: 'Chỉ tiêu an toàn',
      prompt:
        'Theo giáo trình và ngân hàng đề thi, chỉ tiêu **tính an toàn** của một hệ thống truyền tin thể hiện dưới các tiêu chí nào sau đây?',
      options: [
        'Nhanh chóng, bí mật, xác thực, an toàn (gồm toàn vẹn và khả dụng)',
        'Chỉ cần độ tin cậy và tốc độ truyền cao',
        'Chỉ cần chi phí đầu tư thấp',
        'Chỉ cần tính đồng bộ khung'
      ],
      correctIndex: 0,
      explanation:
        'Theo `C1 LTTT.docx` d.70 và `đề cuối kì 2021-2022` Câu 22, tính an toàn gồm nhanh chóng, bí mật, xác thực, an toàn; trong `Câu hỏi lý thuyết CSLTTT.docx` Câu 6 và `Đề 2` Câu 3 còn cụ thể hóa thành bí mật, xác thực, toàn vẹn và khả dụng.',
      sourceRef: 'C1 LTTT.docx d.70; đề cuối kì 2021-2022 Câu 22; Đề 2.pdf Câu 3'
    },
    {
      id: 'ch1-q-20',
      type: 'mcq',
      topic: 'HTTT số — Điều chế',
      prompt: 'Hãy chỉ ra dạng sóng của tín hiệu **điều tần manip (FSK)** trong các biểu thức dưới đây:',
      options: [
        '$s(t) = A(t)\\sin[2\\pi f_0 t + p_0]$',
        '$s(t) = A_0\\sin[2\\pi f_0 t + p(t)]$',
        '$s(t) = A_0\\sin[2\\pi f(t) t + p_0]$',
        '$s(t) = A_0\\sin[2\\pi f_0 t + p_0]$'
      ],
      correctIndex: 2,
      explanation:
        'Trong điều chế FSK (Frequency Shift Keying), tần số sóng mang $f(t)$ thay đổi theo tin trong khi biên độ $A_0$ và pha $p_0$ giữ nguyên. Hai phương án đầu là ASK ($A(t)$) và PSK ($p(t)$); phương án cuối là sóng mang chưa điều chế.',
      sourceRef: 'Chương 1.pdf tr.20; giữa kì 2024 L06 Câu 23; LMS Ch.1 Câu 31'
    },
    {
      id: 'ch1-q-21',
      type: 'mcq',
      topic: 'HTTT số — Trải phổ & Đa truy nhập',
      prompt:
        'Các kỹ thuật nhảy tần (`FH`) và dãy trực tiếp (`DS`) thuộc khối chức năng nào trong sơ đồ hệ thống thông tin số?',
      options: [
        'Đồng bộ (Synchronization)',
        'Trải phổ (Frequency Spread)',
        'Mã hóa nguồn (Source Encode)',
        'Định dạng (Format)'
      ],
      correctIndex: 1,
      explanation:
        'Theo `Chương 1.pdf` tr.19–20, `C1 LTTT.docx` d.95–97 và LMS Câu 17, FH (Frequency Hopping) và DS (Direct Sequence) là hai phương pháp trải phổ (Frequency Spread).',
      sourceRef: 'Chương 1.pdf tr.20; LMS Ch.1 Câu 17'
    },
    {
      id: 'ch1-q-22',
      type: 'mcq',
      topic: 'HTTT số — Mã hóa & Đồng bộ',
      prompt:
        'Trong sơ đồ hệ thống thông tin số 10 khối (`Chương 1.pdf` tr.19), vai trò của **Mã hóa kênh** (`Channel Encode`) là gì?',
      options: [
        'Nén dữ liệu để loại bỏ độ dư thống kê',
        'Che giấu nội dung bản tin nếu không có khóa mật mã',
        'Bổ sung thông tin kiểm tra có cấu trúc để phát hiện và sửa lỗi do nhiễu',
        'Ghép nhiều nguồn tin lên cùng kênh theo thời gian'
      ],
      correctIndex: 2,
      explanation:
        'Mã hóa nguồn dùng để nén tin; mã bảo mật dùng để giữ bí mật; ghép kênh dùng chia sẻ kênh; còn mã hóa kênh bổ sung dấu kiểm tra giúp phát hiện và sửa sai (LMS Câu 13).',
      sourceRef: 'Chương 1.pdf tr.19–20; LMS Ch.1 Câu 13'
    },
    {
      id: 'ch1-q-23',
      type: 'mcq',
      topic: 'Xu hướng thiết bị đầu cuối',
      prompt:
        'Một số tính năng tiêu biểu trong xu hướng phát triển của thiết bị đầu cuối (`Chương 1.pdf` tr.22 và `Đề thi 22.jpg`) là gì?',
      options: [
        'Duplex, Security, Active, Public',
        'Duplex, Security, Active, Privacy',
        'Simplex, Security, Active, Privacy',
        'Duplex, Clear, Active, Privacy'
      ],
      correctIndex: 1,
      explanation:
        'Theo `Chương 1.pdf` tr.22, `Đề thi 22.jpg` Câu 22 và LMS Câu 27, thiết bị đầu cuối mới chuyển từ Simplex sang Duplex, từ Passive sang Active/Adaptive, đảm bảo Security và truy cập mạng riêng (Privacy).',
      sourceRef: 'Chương 1.pdf tr.22; Đề thi 22.jpg Câu 22; LMS Ch.1 Câu 27'
    },
    {
      id: 'ch1-q-24',
      type: 'short-answer',
      topic: 'Kênh giác quan & Khái niệm cơ bản',
      prompt:
        'Trong các giác quan của con người (thính giác, thị giác, khứu giác, xúc giác), kênh nào có khả năng thông qua thông tin lớn nhất (điền tên 3 tiếng tiếng Việt)?',
      acceptedAnswers: ['kênh thị giác', 'thị giác', 'kenh thi giac', 'thi giac'],
      explanation:
        'Theo đề kiểm tra điều kiện `giữa kì 2024 L06` Câu 8, đối với con người, kênh thị giác có tốc độ tiếp nhận và khả năng thông qua thông tin lớn nhất.',
      sourceRef: 'giữa kì 2024 L06 Câu 8'
    }
  ]
};
