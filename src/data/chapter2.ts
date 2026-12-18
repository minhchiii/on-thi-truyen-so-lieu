import type { ChapterContent } from '../types/course';
import { mergeQuizBank } from './examMeta';
import { chapter2ExistingMeta, chapter2ExamQuizzes } from './exams_ch2';

export const chapter2: ChapterContent = {
  id: 'ch2',
  number: 2,
  title: 'Chương 2: Cơ sở lý thuyết thông tin thống kê',
  subtitle: 'Lượng thông tin, Entropie, kênh rời rạc đối xứng (BSC), định lý Shannon và kênh Gausse',
  overview:
    'Chương 2 bao phủ toàn bộ hệ thống công thức `(2.1)–(2.30)` của giáo trình: số đo lượng thông tin với 3 đơn vị **[Bit]**, **[Nat]**, **[Hart]** và hệ số quy đổi; Entropie nguồn rời rạc một chiều, nhiều chiều và trường đồng thời; Entropie có điều kiện, lượng tin tương hỗ & biểu đồ Venn kênh truyền; quy trình 6 bước giải kênh nhị phân đối xứng (BSC), hệ số nén tin $\\mu$, độ dư $D_n$, định lý Shannon thứ 2; Entropie vi phân $h(s)$ và khả năng thông qua kênh Gausse.',
  sections: [
    {
      id: 'ch2-sec-1',
      code: '2.1',
      title: 'Lượng thông tin, 3 tiên đề và các đơn vị đo [Bit], [Nat], [Hart]',
      summary:
        'Thông tin là mức độ thủ tiêu của độ bất định: lượng thông tin về một sự kiện $x$ được xác định bằng độ bất định tiên nghiệm trừ độ bất định hậu nghiệm. Xác suất xuất hiện $p(x)$ càng nhỏ thì độ bất định trước khi nhận tin càng lớn và lượng thông tin thu được càng nhiều.',
      keyPoints: [
        '**Mối quan hệ Thông tin – Xác suất:** $I(x_i) = f[p(x_i)]$; xác suất càng nhỏ thì lượng thông tin càng lớn.',
        '**3 tiên đề về thông tin:** (1) Không âm: $I(x_i) \\ge 0$; (2) Biến cố chắc chắn không mang thông tin: $\\left.I(x_i)\\right|_{p(x_i)=1} = 0$; (3) Cộng tính với các biến cố độc lập thống kê: $I(x_i x_j) = I(x_i) + I(x_j)$.',
        '**Hệ số chuyển đổi đơn vị đo:** Đề thi thường trộn **[Bit]** ($\\log_2$), **[Nat]** ($\\ln$) và **[Hart]** ($\\log_{10}$). Quan hệ quy đổi: $1\\text{ [Nat]} = \\log_2 e = \\frac{1}{\\ln 2} \\approx 1.4427\\text{ [Bit]}$; $1\\text{ [Hart]} = \\log_2 10 \\approx 3.3219\\text{ [Bit]}$; ngược lại $1\\text{ [Bit]} = \\ln 2 \\approx 0.6931\\text{ [Nat]} = \\log_{10} 2 \\approx 0.30103\\text{ [Hart]}$.',
        '**Lượng thông tin tương hỗ giữa 2 tin $a, b$:** $I(ab) = I(a) - I(a/b)$ với $I(a/b) = -\\log p(a/b)$ là lượng thông tin tổn hao (độ bất định hậu nghiệm còn lại về $a$ khi biết $b$).'
      ],
      formulas: [
        {
          id: 'ch2-f-1',
          code: '(2.1)',
          label: 'Dạng tổng quát của số đo lượng thông tin',
          equation: 'I(x) = k \\cdot \\ln[p(x)], \\qquad k < 0',
          description: 'Hệ số âm $k$ quyết định đơn vị đo của lượng thông tin.'
        },
        {
          id: 'ch2-f-2',
          code: '(2.2)–(2.4)',
          label: 'Ba đơn vị đo [Nat], [Bit], [Hart]',
          equation: 'I(x) = -\\ln p(x)\\;[\\text{Nat}] = -\\log_2 p(x)\\;[\\text{Bit}] = -\\log_{10} p(x)\\;[\\text{Hart}]',
          unit: 'Nat / Bit / Hart',
          description:
            'Tương ứng với $k = -1$ (Nat), $k = -1/\\ln 2$ (Bit, chuẩn thường dùng) và $k = -1/\\ln 10$ (Hart, slide ký hiệu $\\log$ hoặc $\\lg$).'
        },
        {
          id: 'ch2-f-3',
          code: '(2.5)–(2.6)',
          label: 'Lượng thông tin tương hỗ giữa hai tin a và b',
          equation:
            'I(ab) = I(a) - I(a/b) = -\\log_2 \\frac{p(a)}{p(a/b)} = \\log_2 \\frac{p(a/b)}{p(a)} = \\log_2 \\frac{p(b/a)}{p(b)}',
          unit: 'Bit (hoặc Nat/Hart)',
          description: 'Khi đề yêu cầu [Nat] hoặc [Hart], thay $\\log_2$ bằng $\\ln$ hoặc $\\log_{10}$.'
        }
      ]
    },
    {
      id: 'ch2-sec-2',
      code: '2.2',
      title: 'Entropie của nguồn rời rạc và trường sự kiện đồng thời',
      summary:
        'Nguồn rời rạc $A = \\{a_i, p(a_i);\\; i = 1 \\div s\\}$ có $\\sum_{i=1}^s p(a_i) = 1$. Entropie $H_1(A)$ là kỳ vọng toán học (trung bình thống kê) của lượng thông tin riêng, phản ánh độ bất định trung bình tiên nghiệm của nguồn.',
      keyPoints: [
        '**Phân biệt $H_1(A)$ và $I(A)$ (hay hỏi thi):** Công thức tính giống nhau nhưng $H_1(A)$ là **hiểu biết (độ bất định) tiên nghiệm** trung bình trước khi nhận tin, còn $I(A)$ là **hiểu biết hậu nghiệm** trung bình sau khi nhận tin (độ bất định đã bị thủ tiêu).',
        '**Định nghĩa Bit:** $1\\text{ Bit}$ là Entropie của một hệ vật lý có 2 trạng thái độc lập đồng xác suất ($p = 1/2$).',
        '**Nguồn rời rạc nhị phân:** $A = \\{a_1, a_2\\}$ với $p(a_1) = p, p(a_2) = 1-p$ có $H_1(A) = -p\\log_2 p - (1-p)\\log_2(1-p)$, đạt cực đại $1\\text{ Bit}$ tại $p = 1/2$ và bằng $0$ tại $p=0$ hoặc $p=1$.',
        '**Trường sự kiện đồng thời:** Với $C = A \\cdot B = \\{a_i b_j, p(a_i b_j)\\}$, nếu $A$ và $B$ độc lập thống kê ($p(a_i b_j) = p(a_i)p(b_j)$) thì Entropie có tính cộng.'
      ],
      formulas: [
        {
          id: 'ch2-f-4',
          code: '(2.7)',
          label: 'Entropie một chiều của nguồn rời rạc',
          equation: 'H_1(A) = M\\{I(a_i)\\} = -\\sum_{i=1}^{s} p(a_i) \\log_2 [p(a_i)]',
          unit: 'Bit/tin',
          description:
            'Với $I(a_i) = -\\log_2 p(a_i)$; đổi sang [Nat] dùng $\\ln$, sang [Hart] dùng $\\log_{10}$.'
        },
        {
          id: 'ch2-f-5',
          code: '(2.8)–(2.10)',
          label: 'Các thuộc tính giới nội của Entropie',
          equation: '0 \\le H_1(A) \\le \\log_2 s',
          unit: 'Bit/tin',
          description:
            '$H_1(A) \\ge 0$ `(2.8)`; đạt cực đại $\\log_2 s$ `(2.9)` khi $s$ tin đồng xác suất $p(a_i) = 1/s$.'
        },
        {
          id: 'ch2-f-6',
          code: '(2.11)–(2.12)',
          label: 'Entropie trường đồng thời và N nguồn độc lập thống kê',
          equation: 'H(C) = H(AB) = H(A) + H(B), \\qquad H(X) = \\sum_{k=1}^{N} H(X_k)',
          unit: 'Bit',
          description: 'Áp dụng khi các trường tin $A, B$ hay $X_1 \\dots X_N$ độc lập thống kê.'
        }
      ],
      notes: [
        'Đính chính slide `Chương 2.pdf` tr.16: Slide in nhầm chỉ số chạy thành $\\sum_{i=1}^t p(b_j) = 1$; chuẩn xác phải là $\\sum_{j=1}^t p(b_j) = 1$.'
      ]
    },
    {
      id: 'ch2-sec-3',
      code: '2.3',
      title: 'Entropie có điều kiện và Entropie nhiều chiều của nguồn',
      summary:
        'Entropie có điều kiện $H(A/B)$ đo lượng thông tin tổn hao trung bình do nhiễu (độ bất định còn lại của trường phát $A$ khi biết trường thu $B$). Entropie $n$ chiều $H_n(A)$ xét sự phụ thuộc thống kê giữa các tin liên tiếp (tính hàm ý).',
      keyPoints: [
        '**Entropie có điều kiện từng phần $H(A/b_j)$:** Khi đầu thu nhận được một tin xác định $b_j$, tổn hao trung bình về phía phát là $H(A/b_j) = -\\sum_{i=1}^s p(a_i/b_j)\\log_2 p(a_i/b_j)$.',
        '**Hai trạng thái đặc biệt của kênh truyền:** (1) Kênh **không có nhiễu** $\\implies H(A/B) = 0$ (không tổn hao); (2) **Đứt kênh** (đầu thu độc lập hoàn toàn đầu phát) $\\implies H(A/B) = H(A)$ (tổn hao toàn bộ).',
        '**Entropie 2 chiều và $n$ chiều:** Khi $B \\equiv A$, $H_2(A) = H(A/A)$ phản ánh độ bất định của tin khi biết 1 tin đứng trước; mở rộng $n$ chiều cho $H_n(A) = H(A/A\\dots A)$ (ví dụ Tiếng Việt: $H_1 = 4.517\\text{ bit}$, $H_2 = 3.22\\text{ bit}$).'
      ],
      formulas: [
        {
          id: 'ch2-f-7',
          code: '(2.13)',
          label: 'Entropie có điều kiện của A khi biết B',
          equation:
            'H(A/B) = -\\sum_{i=1}^{s}\\sum_{j=1}^{t} p(a_i b_j) \\log_2 [p(a_i/b_j)] = \\sum_{j=1}^{t} p(b_j) H(A/b_j)',
          unit: 'Bit/tin',
          description:
            'Tương tự, $H(B/A) = -\\sum_{i=1}^s \\sum_{j=1}^t p(a_i b_j)\\log_2 p(b_j/a_i)$ là lượng thông tin hồi phục (do nhiễu tạo thêm ở đầu thu).'
        },
        {
          id: 'ch2-f-8',
          code: '(2.14)–(2.16)',
          label: 'Ba thuộc tính của Entropie có điều kiện',
          equation:
            'H(A\\cdot B) = H(A) + H(B/A) = H(B) + H(A/B) \\le H(A) + H(B), \\qquad 0 \\le H(A/B) \\le H(A)',
          unit: 'Bit/tin',
          description: 'Dấu bằng $H(A\\cdot B) = H(A)+H(B)$ và $H(A/B)=H(A)$ xảy ra khi $A, B$ độc lập thống kê.'
        },
        {
          id: 'ch2-f-9',
          code: '(2.17)–(2.18)',
          label: 'Entropie hai chiều và n chiều của nguồn rời rạc',
          equation:
            'H_2(A) = -\\sum_{i=1}^{s}\\sum_{j=1}^{s} p(a_i a_j)\\log_2 p(a_i/a_j), \\qquad H_n(A) = H(A/A\\dots A)',
          unit: 'Bit/tin',
          description: 'Biểu diễn sự phụ thuộc theo cặp 2 tin hoặc bộ $n$ tin liên tiếp.'
        }
      ],
      notes: [
        'Đính chính slide `Chương 2.pdf` tr.24 `(2.17)`: Slide viết cận tổng thứ hai là $\\sum_{j=1}^t$, nhưng vì $B \\equiv A$ (cùng nguồn $s$ tin) nên cận trên đúng phải là $s$ ($\\sum_{j=1}^s$).'
      ]
    },
    {
      id: 'ch2-sec-4',
      code: '2.4',
      title: 'Lượng thông tin tương hỗ và Mô hình kênh truyền tin',
      summary:
        'Lượng thông tin tương hỗ trung bình $I(AB)$ là lượng thông tin thực sự truyền qua được từ nguồn $A$ đến đầu thu $B$, bằng hiệu giữa Entropie đầu vào và phần tổn hao do nhiễu.',
      keyPoints: [
        '**Ý nghĩa trên biểu đồ Venn:** Vòng tròn $H(A)$ gồm phần chung $I(AB)$ và phần mất mát $H(A/B)$; vòng tròn $H(B)$ gồm phần chung $I(AB)$ và phần hồi phục $H(B/A)$. Toàn bộ hợp hai vòng tròn là $H(A\\cdot B)$.',
        '**Trường hợp $A \\cap B = \\emptyset$ (Đứt kênh):** $H(A/B) = H(A) \\implies I(AB) = 0$.',
        '**Trường hợp $A \\cap B \\neq \\emptyset$:** $I(AB) = H(A) - H(A/B) = H(B) - H(B/A) = H(A) + H(B) - H(AB)$.',
        '**Thuộc tính:** $0 \\le I(AB) \\le H(A)$ (và $I(AB) \\le H(B)$); đạt cực đại $I(AB) = H(A)$ khi kênh không nhiễu ($H(A/B) = 0$).'
      ],
      formulas: [
        {
          id: 'ch2-f-10',
          code: '(2.19)',
          label: 'Lượng thông tin tương hỗ giữa tập tin A và B',
          equation:
            'I(AB) = M\\{I(a_i b_j)\\} = -\\sum_{i=1}^{s}\\sum_{j=1}^{t} p(a_i, b_j)\\log_2 \\frac{p(a_i)}{p(a_i/b_j)} = H(A) - H(A/B) = H(B) - H(B/A)',
          unit: 'Bit/tin',
          description: 'Thỏa mãn tính chất đối xứng $I(AB) = I(BA) \\ge 0$ và $I(AB) \\le H(A)$.'
        }
      ],
      diagramId: 'channel-venn'
    },
    {
      id: 'ch2-sec-5',
      code: '2.5',
      title: 'Tham số nguồn và kênh rời rạc, Kênh BSC & Định lý Shannon 2',
      summary:
        'Hệ thống hóa các tham số động học của nguồn ($V_n, H\'(A), \\mu, D_n$) và kênh rời rạc ($V_k, I\'(AB), C\'$), quy trình phân tích kênh nhị phân đối xứng (BSC) và định lý mã hóa kênh thứ 2 của Shannon.',
      keyPoints: [
        '**Phân loại kênh rời rạc (3 tham số $A, B, V_k, p(b_j/a_i)$):** *Đồng nhất* ($p(b_j/a_i)$ không đổi theo thời gian); *Không nhớ* ($p(b_j/a_i)$ không phụ thuộc các dấu đã phát trước đó); *Đối xứng* ($p(b_i/a_i) = p_d = q = \\text{const}$ và $p(b_j/a_i) = p_s = \\text{const}\\;\\forall i \\neq j$).',
        '**Kênh nén tin vs Kênh giãn tin:** Khi $T_k < T_n$ (tức $V_k > V_n$) ta có **kênh nén tin**; khi $T_k > T_n$ ($V_k < V_n$) ta có **kênh giãn tin**.',
        '**Bộ công thức giải nhanh kênh BSC ($s=2$, thu đúng $q$, sai $p_s = 1-q$):** $p(b_1)=p(a_1)q+p(a_2)p_s$, $p(a_i/b_j)=\\frac{p(a_i)p(b_j/a_i)}{p(b_j)}$, $H(B/A) = -q\\log_2 q - (1-q)\\log_2(1-q)$ không phụ thuộc $p(a_i)$, suy ra $C = 1 - H(B/A)$ [Bit/dấu] (đạt tại $p(a_1)=p(a_2)=1/2$) và $C\' = V_k \\cdot C$.',
        '**Định lý mã hóa thứ 2 của Shannon:** Nếu $H\'(A) < C\'$ luôn tồn tại phép mã hóa và giải mã cho tốc độ truyền gần $C\'$ với xác suất lỗi nhỏ tùy ý; nếu $H\'(A) > C\'$ thì không tồn tại.'
      ],
      formulas: [
        {
          id: 'ch2-f-11',
          code: '(2.20a)–(2.20b)',
          label: 'Tốc độ phát tin V_n và Khả năng phát tin H\'(A)',
          equation:
            'V_n = \\frac{1}{T_n}\\;[\\text{Baud}], \\qquad H\'(A) = V_n \\cdot H(A) = \\frac{1}{T_n} H(A)\\;[\\text{bít/giây}]',
          unit: 'Baud / bít/s',
          description: '$T_n$ là độ rộng một xung/dấu của nguồn ($1\\text{ Baud} = 1\\text{ dấu hiệu/giây}$).'
        },
        {
          id: 'ch2-f-12',
          code: '(2.21)',
          label: 'Hệ số nén tin và Độ dư của nguồn rời rạc',
          equation:
            'D_n = \\frac{H(A)_{\\max} - H(A)}{H(A)_{\\max}} = 1 - \\mu, \\qquad \\mu = \\frac{H(A)}{H(A)_{\\max}} = \\frac{H(A)}{\\log_2 s}',
          description: '$\\mu$ là hệ số nén tin (thường ghi số thập phân hoặc %); $D_n$ phản ánh hiệu suất thống kê của nguồn.'
        },
        {
          id: 'ch2-f-13',
          code: '(2.22)–(2.23)',
          label: 'Tốc độ truyền tin I\'(AB) và Thông lượng kênh C\'',
          equation:
            'I\'(AB) = \\frac{1}{T_k} I(AB) = V_k \\cdot I(AB), \\qquad C\' = \\max_{p(a)} I\'(AB) = V_k \\cdot C',
          unit: 'bít/giây',
          description:
            'Tính chất: $0 \\le C\' \\le V_k \\log_2 s$. Với BSC: $C = 1 + q\\log_2 q + (1-q)\\log_2(1-q) = 1 - H(B/A)$ [Bit/dấu].'
        }
      ],
      notes: [
        'Đính chính slide `Chương 2.pdf` tr.29–30: Slide đánh trùng số hiệu `(2.20)` cho cả công thức $V_n$ và $H\'(A)$; tài liệu tách thành `(2.20a)` và `(2.20b)` để tra cứu chính xác.'
      ]
    },
    {
      id: 'ch2-sec-6',
      code: '2.6',
      title: 'Truyền tin từ nguồn liên tục và Khả năng thông qua kênh Gausse',
      summary:
        'Khi lượng tử hóa nguồn liên tục với bước $\\Delta s \\to 0$, Entropie tuyệt đối $H(s)$ phân kỳ theo $\\log_2(1/\\Delta s)$, nên sử dụng Entropie vi phân $h(s)$ để đặc trưng thống kê. Kênh liên tục chịu nhiễu cộng chuẩn Gausse được đánh giá bằng công thức Shannon `(2.29)` và `(2.30)`.',
      keyPoints: [
        '**Thuộc tính của Entropie vi phân $h(s)$:** Có giá trị hữu hạn nhưng **có thể âm, dương hoặc bằng $0$** (khác $H(A) \\ge 0$), và **phụ thuộc thang tỷ lệ**: nếu $s\' = a \\cdot s$ ($a > 0$) thì $w(s\') = \\frac{1}{a} w(s)$ và $h(s\') = h(s) + \\log_2 a$.',
        '**Ba công thức $h(s)$ kinh điển (cực đại khi ràng buộc):** Phân bố đều trên $[a, b]$: $h(s) = \\log_2(b - a)$; Phân bố chuẩn $\\mathcal{N}(m, \\sigma^2)$ (cực đại khi cố định phương sai $\\sigma^2$): $h(s) = \\frac{1}{2}\\log_2(2\\pi e \\sigma^2)$; Phân bố mũ $w(s) = \\lambda e^{-\\lambda s}$ ($s>0$, kỳ vọng $m_x = 1/\\lambda$, cực đại khi cố định $m_x$ trên $(0, \\infty)$): $h(s) = \\log_2(e \\cdot m_x)$.',
        '**Mô hình kênh liên tục & Kênh Gausse:** $u(t) = \\mu(t)\\cdot s(t) + n(t)$ ($n(t)$ nhiễu cộng, $\\mu(t)$ nhiễu nhân / hệ số truyền đạt). Khi $n(t)$ chuẩn Gausse (mật độ phổ tạp âm nhiệt $N_0 = kT$, $k = 1.38\\times 10^{-23}\\text{ J/K}$) ta có **kênh Gausse** (không đổi nếu $\\mu = \\text{const}$). Luôn có $C\'_{\\text{liên tục}} \\ge C\'_{\\text{rời rạc chứa kênh LT}}$.'
      ],
      formulas: [
        {
          id: 'ch2-f-14',
          code: '(2.24)–(2.26)',
          label: 'Lượng tử hóa tuyến tính và Entropie vi phân h(s)',
          equation:
            'H(S\') = -\\sum_{i=1}^{n} w_1(s_i)\\Delta s \\log_2[w_1(s_i)\\Delta s] \\xrightarrow{\\Delta s \\to 0} h(s) + \\lim_{\\Delta s \\to 0}\\log_2\\frac{1}{\\Delta s}, \\qquad h(s) = -\\int_{-\\infty}^{\\infty} w_1(s)\\log_2 w_1(s)\\,ds',
          unit: 'Bit/mẫu',
          description:
            'Số hạng $h(s)$ phản ánh đặc trưng thống kê nguồn liên tục; $\\lim_{\\Delta s\\to 0}\\log_2(1/\\Delta s)$ phản ánh độ chính xác lượng tử hóa.'
        },
        {
          id: 'ch2-f-15',
          code: '(2.27)–(2.28)',
          label: 'Lượng thông tin truyền qua kênh liên tục',
          equation:
            'I(s, u) = \\lim_{\\Delta s, \\Delta u \\to 0} I(S\', U\') = \\int_{-\\infty}^{\\infty}\\int_{-\\infty}^{\\infty} w(su)\\log_2 \\frac{w(su)}{w(s)w(u)}\\,ds\\,du = h(S) - h(S/U) = h(U) - h(U/S) \\ge 0',
          unit: 'Bit',
          description: 'Không phụ thuộc phép biến đổi tỷ lệ tuyến tính; $I(SU) = 0$ khi đứt kênh.'
        },
        {
          id: 'ch2-f-16',
          code: '(2.29)',
          label: 'Khả năng thông qua kênh Gausse thời gian liên tục (Shannon)',
          equation:
            'C\' = F \\cdot \\log_2\\left(1 + \\frac{p_s}{F \\cdot N_0}\\right), \\qquad \\lim_{F \\to \\infty} C\' = \\frac{1}{\\ln 2}\\frac{p_s}{N_0} \\approx 1.443\\frac{p_s}{N_0}',
          unit: 'bít/giây',
          description:
            '$F$ là bề rộng dải tần [Hz], $p_s$ là công suất tín hiệu, $N_0$ là mật độ phổ công suất nhiễu trắng chuẩn.'
        },
        {
          id: 'ch2-f-17',
          code: '(2.30)',
          label: 'Khả năng thông qua kênh Gausse đối số thời gian rời rạc',
          equation: 'C\' = \\frac{1}{2} V_k \\log_2\\left(1 + \\frac{p_s}{p_N}\\right)',
          unit: 'bít/giây',
          description: '$V_k$ là tốc độ truyền dấu [dấu/s], $p_s/p_N$ là tỷ số công suất tín hiệu trên công suất nhiễu.'
        }
      ],
      notes: [
        'Đính chính slide `Chương 2.pdf` tr.41: Công thức `(2.24)` in nhầm dấu ngoặc thành $\\log_2[w_1(s_i)].\\Delta s)$ (đúng là $\\log_2[w_1(s_i)\\Delta s]$); công thức `(2.25)` in thiếu $\\log_2$ trước $\\frac{1}{\\Delta s}$ (đúng là $\\lim_{\\Delta s \\to 0}\\log_2\\frac{1}{\\Delta s}$).'
      ]
    }
  ],
  exercises: [
    {
      id: 'ch2-ex-1',
      title: 'Tính lượng thông tin riêng và đổi đơn vị [Bit] – [Nat] – [Hart]',
      topic: 'Đơn vị đo thông tin',
      difficulty: 'Cơ bản',
      prompt:
        'Một bộ tú lơ khơ gồm 52 quân bài, rút ngẫu nhiên hoàn toàn 1 quân bài (biến cố $A$ rút được quân Ách, có 4 quân Ách). (a) Tính lượng thông tin $I(A)$ theo cả 3 đơn vị **[Bit]**, **[Nat]** và **[Hart]**. (b) Mở rộng: khi gieo xúc xắc 6 mặt đồng chất được mặt "TỨ" và khi rút ngẫu nhiên 1 thẻ từ bộ 40 thẻ giống nhau, lượng thông tin theo **[Hart]** lần lượt là bao nhiêu?',
      hint: 'Dùng $p(A)=4/52=1/13$, $p(\\text{TỨ})=1/6$, $p(\\text{thẻ})=1/40$ và áp dụng `(2.2)–(2.4)`.',
      checkPrompt: 'Nhập giá trị $I(A)$ khi rút quân Ách theo đơn vị **[Hart]** (làm tròn 3 chữ số thập phân):',
      expectedShortAnswer: '1.114',
      acceptedAnswers: ['1.114', '1,114'],
      numericTolerance: 0.002,
      steps: [
        'Xác suất rút quân Ách: $p(A) = \\frac{4}{52} = \\frac{1}{13}$.',
        'Theo **[Bit]**: $I(A) = -\\log_2(1/13) = \\log_2 13$ $\\approx 3.70044\\text{ [Bit]}$.',
        'Theo **[Nat]**: $I(A) = -\\ln(1/13) = \\ln 13$ $\\approx 2.56495\\text{ [Nat]}$ ($= 3.70044 \\times \\ln 2$).',
        'Theo **[Hart]**: $I(A) = -\\log_{10}(1/13) = \\log_{10} 13$ $\\approx 1.11394 \\approx 1.114\\text{ [Hart]}$.',
        'Mở rộng: Gieo xúc xắc được mặt "TỨ" ($p=1/6$): $I = \\log_{10} 6 \\approx 0.77815\\text{ [Hart]}$ ($2.58496\\text{ [Bit]}$); Rút 1 trong 40 thẻ ($p=1/40$): $I = \\log_{10} 40 \\approx 1.60206\\text{ [Hart]}$.'
      ],
      finalAnswer:
        'Quân Ách: $3.70044\\text{ [Bit]}$, $\\approx 2.56495\\text{ [Nat]}$, $\\approx 1.114\\text{ [Hart]}$; mặt TỨ: $\\log_{10} 6\\text{ [Hart]}$; 40 thẻ: $1.602\\text{ [Hart]}$.',
      sourceRef: 'dethimau.pdf Câu 35; Đáp án lớp thầy Đoàn.pdf Câu 26; giữa kì 2024 l02 Câu 5'
    },
    {
      id: 'ch2-ex-2',
      title: 'Tính Entropie nguồn rời rạc, Hệ số nén tin và Độ dư',
      topic: 'Entropie & Độ dư nguồn',
      difficulty: 'Cơ bản',
      prompt:
        'Cho hai nguồn rời rạc: (a) Nguồn $A_1$ gồm $s = 4$ tin với phân bố $p = \\{1/2,\\; 1/4,\\; 1/8,\\; 1/8\\}$; (b) Nguồn $A_2$ gồm $s = 7$ tin với phân bố {$1/4$, $1/4$, $1/4$, $1/8$, $1/16$, $1/32$, $1/32$}. Tính $H(A)$, hệ số nén tin $\\mu$ và độ dư $D_n$ cho từng nguồn.',
      hint: 'Tính $H(A) = -\\sum p_i\\log_2 p_i$, chia cho $H(A)_{\\max} = \\log_2 s$ để được $\\mu$, rồi lấy $D_n = 1 - \\mu$.',
      checkPrompt: 'Nhập hệ số nén tin $\\mu$ của nguồn $A_1$ (dạng số thập phân):',
      expectedShortAnswer: '0.875',
      acceptedAnswers: ['0.875', '0,875'],
      numericTolerance: 0.001,
      steps: [
        '**Câu (a):** $H(A_1) = -\\left(\\frac{1}{2}\\log_2\\frac{1}{2} + \\frac{1}{4}\\log_2\\frac{1}{4} + 2\\cdot\\frac{1}{8}\\log_2\\frac{1}{8}\\right) = 0.5 + 0.5 + 0.75 = 1.75\\text{ [Bit/tin]}$.',
        'Với $s = 4$: $H(A_1)_{\\max} = \\log_2 4 = 2\\text{ [Bit/tin]} \\implies \\mu = \\frac{1.75}{2} = 0.875$ ($87.5\\%$), $D_n = 1 - 0.875 = 0.125$ ($12.5\\%$).',
        '**Câu (b):** $H(A_2) = 3\\cdot\\frac{1}{4}\\cdot 2 + \\frac{1}{8}\\cdot 3 + \\frac{1}{16}\\cdot 4 + 2\\cdot\\frac{1}{32}\\cdot 5 = 1.5 + 0.375 + 0.25 + 0.3125 = 2.4375\\text{ [Bit/tin]}$.',
        'Với $s = 7$: $H(A_2)_{\\max} = \\log_2 7 \\approx 2.807355\\text{ [Bit/tin]} \\implies \\mu_1 = \\frac{2.4375}{2.807355} \\approx 0.868255$ ($86.83\\%$), $D_n \\approx 13.17\\%$.'
      ],
      finalAnswer:
        '(a) $H = 1.75\\text{ Bit/tin}$, $\\mu = 0.875$, $D_n = 0.125$; (b) $H = 2.4375\\text{ Bit/tin}$, $\\mu_1 \\approx 86.83\\%$, $D_n \\approx 13.17\\%$.',
      sourceRef: 'Đề cương K16 — Đề 2.pdf Câu 15; dethimau.pdf Câu 18'
    },
    {
      id: 'ch2-ex-3',
      title: 'Bài toán xác suất đầy đủ và Bayes (IC hỏng từ 3 nhà cung cấp)',
      topic: 'Xác suất đầy đủ & Bayes',
      difficulty: 'Trung bình',
      prompt:
        'Một hộp linh kiện chứa các vi mạch (IC) cùng loại gồm 50% do Trung Quốc (TQ), 20% do Nhật Bản (NB) và 30% do Mỹ sản xuất. Biết tỷ lệ IC hỏng của TQ là 4%, của NB là 5%, của Mỹ là 2%. Lấy ngẫu nhiên 1 IC. (a) Tính lượng thông tin chứa trong biến cố $H$ lấy phải IC hỏng theo đơn vị **[Nat]**. (b) Nếu đã lấy phải IC hỏng, tính xác suất Bayes để IC đó do TQ, NB hoặc Mỹ sản xuất.',
      hint: 'Tính $P(H) = \\sum P(N_k)P(H/N_k)$, lấy $-\\ln P(H)$, rồi dùng $P(N_k/H) = \\frac{P(N_k)P(H/N_k)}{P(H)}$.',
      checkPrompt: 'Nhập lượng thông tin $I(H)$ theo đơn vị **[Nat]** (làm tròn 4 chữ số thập phân):',
      expectedShortAnswer: '3.3242',
      acceptedAnswers: ['3.3242', '3,3242'],
      numericTolerance: 0.001,
      steps: [
        'Áp dụng công thức xác suất đầy đủ: $P(H) = 0.5\\times 0.04 + 0.2\\times 0.05 + 0.3\\times 0.02 = 0.02 + 0.01 + 0.006 = 0.036$.',
        'Lượng thông tin biến cố lấy phải IC hỏng theo **[Nat]**: $I(H) = -\\ln(0.036) \\approx 3.32424 \\approx 3.3242\\text{ [Nat]}$ (tương đương $4.79586\\text{ [Bit]}$ hoặc $1.44370\\text{ [Hart]}$).',
        'Áp dụng công thức Bayes: $P(\\text{TQ}/H) = \\frac{0.02}{0.036} = \\frac{5}{9} \\approx 0.5556$; $P(\\text{NB}/H) = \\frac{0.01}{0.036} = \\frac{5}{18} \\approx 0.2778$; $P(\\text{Mỹ}/H) = \\frac{0.006}{0.036} = \\frac{1}{6} \\approx 0.1667$.'
      ],
      finalAnswer:
        '$I(H) \\approx 3.3242\\text{ [Nat]}$; $P(\\text{TQ}/H) \\approx 0.5556$, $P(\\text{NB}/H) \\approx 0.2778$, $P(\\text{Mỹ}/H) \\approx 0.1667$.',
      sourceRef: 'dethimau.pdf Câu 25; Đề 2.pdf Câu 17; giữa kì 2024 l02 Câu 11'
    },
    {
      id: 'ch2-ex-4',
      title: 'Tìm khối hỏng tối ưu bằng phép đo nhị phân (8 khối)',
      topic: 'Ứng dụng Entropie',
      difficulty: 'Trung bình',
      prompt:
        'Một thiết bị vô tuyến điện gồm $N = 8$ khối có độ tin cậy như nhau mắc nối tiếp. Để tìm khối bị hỏng, ta đo tín hiệu đầu ra bằng thiết bị báo nhị phân ("hỏng" hoặc "không hỏng"). Tính số lần đo trung bình tối thiểu $n_{\\min}$ và trình bày thuật toán đo tối ưu.',
      hint: 'Số lần đo tối thiểu đạt được khi mỗi phép đo chia đôi tập nghi ngờ để thu tối đa $H(X)_{\\max} = 1\\text{ [Bit/lần đo]}$.',
      checkPrompt: 'Nhập số lần đo trung bình tối thiểu $n_{\\min}$:',
      expectedShortAnswer: '3',
      acceptedAnswers: ['3', '3.0', '3,0'],
      numericTolerance: 0.001,
      steps: [
        '8 khối có xác suất hỏng như nhau $p(A) = \\frac{1}{8}$, lượng thông tin cần xác định là $I(A) = -\\log_2\\left(\\frac{1}{8}\\right) = 3\\text{ [Bit]}$.',
        'Mỗi phép đo cho 2 kết quả nên lượng tin thu được mỗi lần đo $H(X) \\le H(X)_{\\max} = 1\\text{ [Bit/lần đo]}$, đạt cực đại $1\\text{ Bit}$ khi $P(\\text{hỏng}) = P(\\text{không hỏng}) = 1/2$.',
        'Số lần đo trung bình tối thiểu: $n_{\\min} = \\frac{I(A)}{H(X)_{\\max}} = \\frac{3}{1} = 3\\text{ lần đo}$.',
        '**Thuật toán chia đôi:** Lần 1 đo ở đầu ra khối 4 (loại 4 khối); Lần 2 đo giữa nửa nghi hỏng (còn 2 khối); Lần 3 đo đầu ra khối đầu tiên trong cặp còn lại để xác định chính xác khối hỏng.'
      ],
      finalAnswer: '$n_{\\min} = 3$ lần đo theo thuật toán chia đôi (tìm kiếm nhị phân).',
      sourceRef: 'C1 LTTT.docx Bài tập 2 (dòng 378–400)'
    },
    {
      id: 'ch2-ex-5',
      title: 'Bài toán ngược: Tìm xác suất các tin còn lại để mã hóa tối ưu nhất',
      topic: 'Tối ưu nguồn rời rạc',
      difficulty: 'Trung bình',
      prompt:
        'Khi truyền tin trên kênh không nhiễu bằng mã hóa thống kê tối ưu cho nguồn 9 tin $A = \\{a_i, p(a_i);\\; i = 1 \\div 9\\}$, biết $p(a_1) = 0.25$, $p(a_2) = p(a_3) = p(a_4) = 0.125$, $p(a_5) = 0.0625$, $p(a_6) = 0.03125$, $p(a_7) = 0.015625$. Hãy tìm xác suất $p(a_8)$ và $p(a_9)$ để bộ mã đạt tính kinh tế cao nhất.',
      hint: 'Tổng các xác suất phải bằng $1$ và để đạt cận dưới Shannon $L = H(A)$ thì mọi $p(a_i)$ đều có dạng lũy thừa $2^{-n_i}$.',
      checkPrompt: 'Nhập tổng xác suất còn lại $p(a_8) + p(a_9)$ (số thập phân):',
      expectedShortAnswer: '0.265625',
      acceptedAnswers: ['0.265625', '0,265625'],
      numericTolerance: 0.0001,
      steps: [
        'Tính tổng xác suất của 7 tin đã biết: $\\sum_{i=1}^{7} p(a_i) = 0.25 + 3\\times 0.125 + 0.0625 + 0.03125 + 0.015625 = \\frac{16+24+4+2+1}{64} = \\frac{47}{64} = 0.734375$.',
        'Vì $\\sum_{i=1}^{9} p(a_i) = 1$, tổng xác suất 2 tin còn lại là: $p(a_8) + p(a_9) = 1 - 0.734375 = \\frac{17}{64} = 0.265625$.',
        'Để phép mã hóa nhị phân thống kê tối ưu đạt giới hạn kinh tế cao nhất ($L = H(A)$), mọi xác suất phải có dạng $p(a_i) = 2^{-n_i}$ với $n_i \\in \\mathbb{N}^*$.',
        'Phân tích $\\frac{17}{64} = \\frac{16}{64} + \\frac{1}{64} = \\frac{1}{4} + \\frac{1}{64} = 2^{-2} + 2^{-6}$, suy ra duy nhất cặp $p(a_8) = 0.25$ và $p(a_9) = 0.015625$.'
      ],
      finalAnswer: '$p(a_8) = 0.25$ và $p(a_9) = 0.015625$.',
      sourceRef: 'dethimau.pdf Câu 28; Đáp án lớp thầy Đoàn.pdf Câu 5'
    },
    {
      id: 'ch2-ex-6',
      title: 'BSC #1: Giải đầy đủ 6 bước kênh BSC theo [Bit] và tính C\'',
      topic: 'Kênh BSC (Trọng tâm thi)',
      difficulty: 'Vận dụng',
      prompt:
        'Cho kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu (BSC) với $p(a_1) = 0.25$, xác suất thu đúng mỗi tin là $q = 0.75$ và tốc độ truyền qua kênh $V_k = 2.048\\text{ Mbps}$ ($2048\\text{ Kbps}$). Tính đầy đủ theo đơn vị **[Bit]**: (a) $p(b_1), p(b_2)$ và các xác suất hậu nghiệm $p(a_i/b_j)$; (b) $I(a_i/b_j)$ và $I(a_i b_j)$; (c) $H(A/b_1), H(A/b_2)$; (d) $H(A/B), H(B/A), I(AB)$; (e) $C$ [Bit/dấu] và thông lượng kênh $C\'$ [Kbps].',
      hint: 'Đi theo 6 bước: $p(b_j) \\to p(a_i/b_j) \\to I(a_i/b_j), I(a_i b_j) \\to H(A/b_j) \\to H(A/B), H(B/A) \\to I(AB), C, C\'$.',
      checkPrompt: 'Nhập lượng thông tin tương hỗ $I(AB)$ [Bit/tin] (làm tròn 4 chữ số thập phân):',
      expectedShortAnswer: '0.1432',
      acceptedAnswers: ['0.1432', '0,1432', '0.1431', '0,1431'],
      numericTolerance: 0.001,
      steps: [
        '**Bước 1 ($p(b_j)$):** $p(a_2) = 0.75$, xác suất sai $p_s = 1 - q = 0.25$. Ta có $p(b_1) = \\frac{1}{4}\\cdot\\frac{3}{4} + \\frac{3}{4}\\cdot\\frac{1}{4} = \\frac{3}{8} = 0.375$; $p(b_2) = 1 - 0.375 = \\frac{5}{8} = 0.625$.',
        '**Bước 2 ($p(a_i/b_j)$):** $p(a_1/b_1) = \\frac{3/16}{3/8} = \\frac{1}{2} = 0.5 \\implies p(a_2/b_1) = 0.5$; $p(a_1/b_2) = \\frac{1/16}{5/8} = \\frac{1}{10} = 0.1 \\implies p(a_2/b_2) = \\frac{9}{10} = 0.9$.',
        '**Bước 3 ($I(a_i/b_j)$ và $I(a_i b_j)$ theo [Bit]):** $I(a_1/b_1) = I(a_2/b_1) = -\\log_2(0.5) = 1\\text{ [Bit]}$; $I(a_1/b_2) = -\\log_2(0.1) \\approx 3.32193\\text{ [Bit]}$; $I(a_2/b_2) = -\\log_2(0.9) \\approx 0.15200\\text{ [Bit]}$. Tương hỗ từng cặp: $I(a_1 b_1) = \\log_2 2 = 1$, $I(a_2 b_1) = \\log_2\\frac{2}{3} \\approx -0.58496$, $I(a_1 b_2) = \\log_2\\frac{2}{5} \\approx -1.32193$, $I(a_2 b_2) = \\log_2\\frac{6}{5} \\approx 0.26303\\text{ [Bit]}$.',
        '**Bước 4 ($H(A/b_j)$):** $H(A/b_1) = -(0.5\\log_2 0.5 + 0.5\\log_2 0.5) = 1\\text{ [Bit]}$; $H(A/b_2) = -(0.1\\log_2 0.1 + 0.9\\log_2 0.9) \\approx 0.46900\\text{ [Bit]}$.',
        '**Bước 5 ($H(A/B)$ và $H(B/A)$):** $H(A/B) = 0.375(1) + 0.625(0.46900) \\approx 0.66812\\text{ [Bit/tin]}$. Còn $H(B/A) = -(0.75\\log_2 0.75 + 0.25\\log_2 0.25) \\approx 0.81128\\text{ [Bit/dấu]}$.',
        '**Bước 6 ($I(AB), C, C\'$):** $H(A) = 0.81128\\text{ [Bit/tin]} \\implies I(AB) = H(A) - H(A/B) = 0.81128 - 0.66812 \\approx 0.14316 \\approx 0.1432\\text{ [Bit/tin]}$. Thông lượng kênh: $C = 1 - H(B/A) \\approx 0.18872\\text{ [Bit/dấu]}$ và $C\' = 2048 \\times 0.188722 \\approx 386.50\\text{ Kbps}$ *(lưu ý: đáp án lớp thầy Đoàn lấy $H(B/A)=0.81128$ nên ra $386.498\\text{ Kbps}$)*. '
      ],
      finalAnswer:
        '$p(b_1)=0.375$; $H(A/B)\\approx 0.6681$; $H(B/A)\\approx 0.8113$; $I(AB)\\approx 0.1432\\text{ Bit/tin}$; $C\\approx 0.1887\\text{ Bit/dấu}$; $C\'\\approx 386.50\\text{ Kbps}$.',
      sourceRef: 'CÂU HỎI ÔN TẬP 2023,2024.docx Bài 1; Đáp án lớp thầy Đoàn.pdf Câu 1, 7, 9, 13'
    },
    {
      id: 'ch2-ex-7',
      title: 'BSC #2: Giải đầy đủ kênh BSC theo đơn vị [Nat]',
      topic: 'Kênh BSC & Đơn vị Nat',
      difficulty: 'Vận dụng',
      prompt:
        'Cho kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với $p(a_1) = 5/8$ và xác suất thu đúng mỗi tin là $q = 7/8$. Tính theo đơn vị **[Nat]**: (a) $p(b_1), p(b_2)$ và các xác suất $p(a_i/b_j)$; (b) $I(a_1/b_1), I(a_2/b_2)$ và $I(a_1 b_1), I(a_2 b_2)$; (c) $H(A/b_1), H(A/b_2)$; (d) $H(A/B), H(B/A), I(AB)$ và $C$ [Nat/dấu].',
      hint: 'Mọi logarit đều lấy theo cơ số $e$ ($\\ln$); với $C$ tính theo [Nat/dấu], dùng $\\ln 2 - H_{\\text{Nat}}(B/A)$.',
      checkPrompt: 'Nhập lượng thông tin tương hỗ $I(a_1 b_1)$ theo **[Nat]** (làm tròn 4 chữ số thập phân):',
      expectedShortAnswer: '0.3878',
      acceptedAnswers: ['0.3878', '0,3878'],
      numericTolerance: 0.001,
      steps: [
        '**Bước 1 ($p(b_j)$):** $p(a_2) = 3/8$, $p_s = 1/8$. Suy ra $p(b_1) = \\frac{5}{8}\\cdot\\frac{7}{8} + \\frac{3}{8}\\cdot\\frac{1}{8} = \\frac{38}{64} = \\frac{19}{32}$; $p(b_2) = \\frac{13}{32}$.',
        '**Bước 2 ($p(a_i/b_j)$):** $p(a_1/b_1) = \\frac{35}{38}$, $p(a_2/b_1) = \\frac{3}{38}$; $p(a_1/b_2) = \\frac{5}{26}$, $p(a_2/b_2) = \\frac{21}{26}$.',
        '**Bước 3 ($I(a_i/b_j)$ và $I(a_i b_j)$ theo [Nat]):** $I(a_1/b_1) = -\\ln\\frac{35}{38} \\approx 0.08224\\text{ [Nat]}$, $I(a_2/b_2) = -\\ln\\frac{21}{26} \\approx 0.21357\\text{ [Nat]}$. Tương hỗ cặp: $I(a_1 b_1) = \\ln\\frac{35/38}{5/8} = \\ln\\frac{28}{19} \\approx 0.38777 \\approx 0.3878\\text{ [Nat]}$; $I(a_2 b_2) = \\ln\\frac{21/26}{3/8} = \\ln\\frac{28}{13} \\approx 0.76726\\text{ [Nat]}$.',
        '**Bước 4 ($H(A/b_j)$):** $H(A/b_1) = -\\left(\\frac{35}{38}\\ln\\frac{35}{38} + \\frac{3}{38}\\ln\\frac{3}{38}\\right) \\approx 0.27619\\text{ [Nat]}$; $H(A/b_2) = -\\left(\\frac{5}{26}\\ln\\frac{5}{26} + \\frac{21}{26}\\ln\\frac{21}{26}\\right) \\approx 0.48955\\text{ [Nat]}$.',
        '**Bước 5 ($H(A/B), H(B/A)$):** $H(A/B) = \\frac{19}{32}(0.27619) + \\frac{13}{32}(0.48955) \\approx 0.36287\\text{ [Nat/tin]}$; $H(B/A) = -\\left(\\frac{7}{8}\\ln\\frac{7}{8} + \\frac{1}{8}\\ln\\frac{1}{8}\\right) \\approx 0.37677\\text{ [Nat/dấu]}$.',
        '**Bước 6 ($I(AB), C$):** $H(A) = -\\left(\\frac{5}{8}\\ln\\frac{5}{8} + \\frac{3}{8}\\ln\\frac{3}{8}\\right) \\approx 0.66156\\text{ [Nat/tin]} \\implies I(AB) = 0.66156 - 0.36287 \\approx 0.29869\\text{ [Nat/tin]}$; $C = \\ln 2 - 0.37677 \\approx 0.31638\\text{ [Nat/dấu]}$.'
      ],
      finalAnswer:
        '$I(a_1 b_1) \\approx 0.3878\\text{ [Nat]}$, $I(a_2 b_2) \\approx 0.7673\\text{ [Nat]}$, $H(A/B) \\approx 0.3629\\text{ [Nat]}$, $I(AB) \\approx 0.2987\\text{ [Nat]}$, $C \\approx 0.3164\\text{ [Nat/dấu]}$.',
      sourceRef: 'dethimau.pdf Câu 16; giữa kì 2024 l02 Câu 10'
    },
    {
      id: 'ch2-ex-8',
      title: 'BSC #3: Giải đầy đủ kênh BSC theo [Hart] và tính thông lượng C\' [Kbps]',
      topic: 'Kênh BSC & Đơn vị Hart',
      difficulty: 'Vận dụng',
      prompt:
        'Cho kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với $p(a_1) = 1/4$ và xác suất thu đúng mỗi tin là $q = 7/8$. (a) Tính đầy đủ theo **[Hart]**: $p(b_j)$, $p(a_i/b_j)$, $I(a_2/b_2)$, $I(a_2 b_2)$, $H(A/b_j)$, $H(A/B)$, $H(B/A)$, $I(AB)$, $C$. (b) Nếu tốc độ truyền qua kênh là $V_k = 2.048\\text{ Mbps}$, hãy tính thông lượng $C\'$ theo đơn vị `Kbps`.',
      hint: 'Ở câu (a) thay mọi $\\log_2$ bằng $\\log_{10}$; ở câu (b) đổi $2.048\\text{ Mbps} = 2048\\text{ Kbps}$ rồi tính $C\' = V_k \\cdot (1 - H_{\\text{Bit}}(B/A))$.',
      checkPrompt: 'Nhập thông lượng $C\'$ theo đơn vị `Kbps` (làm tròn 2 chữ số thập phân):',
      expectedShortAnswer: '934.78',
      acceptedAnswers: ['934.78', '934,78'],
      numericTolerance: 0.5,
      steps: [
        '**Bước 1 ($p(b_j)$):** $p(a_2) = 3/4, p_s = 1/8 \\implies p(b_1) = \\frac{1}{4}\\cdot\\frac{7}{8} + \\frac{3}{4}\\cdot\\frac{1}{8} = \\frac{10}{32} = \\frac{5}{16}$, $p(b_2) = \\frac{11}{16}$.',
        '**Bước 2 ($p(a_i/b_j)$):** $p(a_1/b_1) = \\frac{7}{10}, p(a_2/b_1) = \\frac{3}{10}$; $p(a_1/b_2) = \\frac{1}{22}, p(a_2/b_2) = \\frac{21}{22}$.',
        '**Bước 3 ($I(a_i/b_j), I(a_i b_j)$ theo [Hart]):** $I(a_2/b_2) = -\\log_{10}\\frac{21}{22} \\approx 0.020203\\text{ [Hart]}$; $I(a_2 b_2) = \\log_{10}\\frac{21/22}{3/4} = \\log_{10}\\frac{14}{11} \\approx 0.104735\\text{ [Hart]}$.',
        '**Bước 4 ($H(A/b_j)$ theo [Hart]):** $H(A/b_1) \\approx 0.265295\\text{ [Hart]}$; $H(A/b_2) \\approx 0.080304\\text{ [Hart]}$.',
        '**Bước 5 ($H(A/B), H(B/A), I(AB), C$ theo [Hart]):** $H(A/B) \\approx 0.138114\\text{ [Hart]}$; $H(B/A) = -\\left(\\frac{7}{8}\\log_{10}\\frac{7}{8} + \\frac{1}{8}\\log_{10}\\frac{1}{8}\\right) \\approx 0.163629\\text{ [Hart]}$; $H(A) \\approx 0.244219\\text{ [Hart]} \\implies I(AB) \\approx 0.106105\\text{ [Hart/tin]}$; $C = \\log_{10} 2 - 0.163629 \\approx 0.137401\\text{ [Hart/dấu]}$.',
        '**Bước 6 (Thông lượng $C\'$ theo `Kbps`):** Đổi sang Bit: $H_{\\text{Bit}}(B/A) = -\\left(\\frac{7}{8}\\log_2\\frac{7}{8} + \\frac{1}{8}\\log_2\\frac{1}{8}\\right) \\approx 0.543564\\text{ [Bit/dấu]} \\implies C = 1 - 0.543564 = 0.456436\\text{ [Bit/dấu]}$. Với $V_k = 2048\\text{ Kbps}$, $C\' = 2048 \\times 0.456436 \\approx 934.78\\text{ Kbps}$.'
      ],
      finalAnswer:
        '$I(a_2 b_2) \\approx 0.104735\\text{ [Hart]}$, $H(A/B) \\approx 0.138114\\text{ [Hart]}$, $I(AB) \\approx 0.106105\\text{ [Hart]}$; thông lượng $C\' \\approx 934.78\\text{ Kbps}$.',
      sourceRef: 'dethimau.pdf Câu 2; Đề thi K17 Câu 7'
    },
    {
      id: 'ch2-ex-9',
      title: 'BSC #4: Hoàn chỉnh bài tập kênh BSC p(a1) = 2/5, q = 7/8',
      topic: 'Kênh BSC (Bài tập giáo trình)',
      difficulty: 'Vận dụng',
      prompt:
        'Cho kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với $p(a_1) = 2/5$ và xác suất thu đúng mỗi tin là $q = 7/8$. Tính theo đơn vị **[Bit]**: (a) $p(b_1), p(b_2)$ và $p(a_i/b_j)$; (b) $I(a_1 b_1)$ và $I(a_2 b_2)$; (c) $H(A/b_1), H(A/b_2)$ và $H(A/B)$; (d) $I(AB)$ và khả năng thông qua $C$ [Bit/dấu].',
      hint: 'Tính $p(b_1) = \\frac{2}{5}\\cdot\\frac{7}{8} + \\frac{3}{5}\\cdot\\frac{1}{8} = \\frac{17}{40}$, rồi hoàn tất chuỗi 6 bước và kiểm chứng $H(A)-H(A/B) = H(B)-H(B/A)$.',
      checkPrompt: 'Nhập lượng thông tin truyền qua kênh $I(AB)$ [Bit/tin] (làm tròn 4 chữ số thập phân):',
      expectedShortAnswer: '0.4401',
      acceptedAnswers: ['0.4401', '0,4401'],
      numericTolerance: 0.001,
      steps: [
        '**Bước 1 ($p(b_j)$):** $p(a_2) = 3/5, p_s = 1/8 \\implies p(b_1) = \\frac{2}{5}\\cdot\\frac{7}{8} + \\frac{3}{5}\\cdot\\frac{1}{8} = \\frac{17}{40} = 0.425$, $p(b_2) = \\frac{23}{40} = 0.575$.',
        '**Bước 2 ($p(a_i/b_j)$):** $p(a_1/b_1) = \\frac{14}{17}, p(a_2/b_1) = \\frac{3}{17}$; $p(a_1/b_2) = \\frac{2}{23}, p(a_2/b_2) = \\frac{21}{23}$.',
        '**Bước 3 ($I(a_1 b_1)$ và $I(a_2 b_2)$):** $I(a_1 b_1) = \\log_2\\frac{14/17}{2/5} = \\log_2\\frac{35}{17} \\approx 1.04182\\text{ [Bit]}$; $I(a_2 b_2) = \\log_2\\frac{21/23}{3/5} = \\log_2\\frac{35}{23} \\approx 0.60572\\text{ [Bit]}$.',
        '**Bước 4 ($H(A/b_j)$):** $H(A/b_1) = -\\left(\\frac{14}{17}\\log_2\\frac{14}{17} + \\frac{3}{17}\\log_2\\frac{3}{17}\\right) \\approx 0.67230\\text{ [Bit]}$; $H(A/b_2) = -\\left(\\frac{2}{23}\\log_2\\frac{2}{23} + \\frac{21}{23}\\log_2\\frac{21}{23}\\right) \\approx 0.42623\\text{ [Bit]}$.',
        '**Bước 5 ($H(A/B)$):** $H(A/B) = 0.425(0.67230) + 0.575(0.42623) \\approx 0.53081\\text{ [Bit/tin]}$.',
        '**Bước 6 ($I(AB), C$):** $H(A) = -\\left(\\frac{2}{5}\\log_2\\frac{2}{5}+\\frac{3}{5}\\log_2\\frac{3}{5}\\right) \\approx 0.97095\\text{ [Bit/tin]} \\implies I(AB) = 0.97095 - 0.53081 \\approx 0.44014\\text{ [Bit/tin]}$ (kiểm tra chéo: $H(B) - H(B/A) = 0.98371 - 0.54356 = 0.44015$); $C = 1 - 0.54356 = 0.45644\\text{ [Bit/dấu]}$.'
      ],
      finalAnswer:
        '$p(b_1)=0.425$; $I(a_1 b_1)\\approx 1.0418\\text{ Bit}$; $H(A/B)\\approx 0.5308\\text{ Bit/tin}$; $I(AB)\\approx 0.4401\\text{ Bit/tin}$; $C\\approx 0.4564\\text{ Bit/dấu}$.',
      sourceRef: 'C1 LTTT.docx Bài tập 3 (dòng 401–427)'
    },
    {
      id: 'ch2-ex-10',
      title: 'Khả năng phát tin nguồn H\'(A), kênh nén/giãn tin và Định lý Shannon 2',
      topic: 'Tham số nguồn & Shannon 2',
      difficulty: 'Trung bình',
      prompt:
        'Một nguồn rời rạc có $H(A) = 1.6\\text{ Bit/tin}$ phát tin với độ rộng xung nguồn $T_n = 0.5\\text{ ms}$. Kênh truyền rời rạc có tốc độ $V_k = 4000\\text{ Baud}$ và khả năng thông qua mỗi dấu $C = 0.9\\text{ Bit/dấu}$. Hãy tính $V_n$, $H\'(A)$, phân loại kênh nén/giãn tin và kiểm tra điều kiện Định lý mã hóa thứ 2 của Shannon.',
      hint: 'Tính $V_n = 1/T_n$, $H\'(A) = V_n H(A)$, so sánh $T_k = 1/V_k$ với $T_n$ và so sánh $H\'(A)$ với $C\' = V_k C$.',
      checkPrompt: 'Nhập khả năng phát tin $H\'(A)$ của nguồn theo đơn vị `bps`:',
      expectedShortAnswer: '3200',
      acceptedAnswers: ['3200'],
      numericTolerance: 1,
      steps: [
        'Tốc độ phát tin của nguồn: $V_n = \\frac{1}{T_n} = \\frac{1}{0.5\\times 10^{-3}} = 2000\\text{ [Baud]}$.',
        'Khả năng phát tin của nguồn: $H\'(A) = V_n \\cdot H(A) = 2000 \\times 1.6 = 3200\\text{ [bít/giây]}$.',
        'Chu kỳ dấu trên kênh: $T_k = \\frac{1}{V_k} = \\frac{1}{4000} = 0.25\\text{ ms} < T_n = 0.5\\text{ ms} \\implies$ đây là **kênh nén tin**.',
        'Thông lượng kênh: $C\' = V_k \\cdot C = 4000 \\times 0.9 = 3600\\text{ [bít/giây]}$. Vì $H\'(A) = 3200 < C\' = 3600$, theo Định lý Shannon thứ 2 luôn tồn tại phép mã hóa/giải mã truyền tin tin cậy với xác suất lỗi nhỏ tùy ý.'
      ],
      finalAnswer:
        '$V_n = 2000\\text{ Baud}$, $H\'(A) = 3200\\text{ bit/s} < C\' = 3600\\text{ bit/s}$ (kênh nén tin, truyền tin cậy được).',
      sourceRef: 'Chương 2.pdf tr.29–37'
    },
    {
      id: 'ch2-ex-11',
      title: 'Entropie vi phân của phân bố đều, chuẩn, mũ và tính chất thang tỷ lệ',
      topic: 'Nguồn liên tục',
      difficulty: 'Trung bình',
      prompt:
        '(a) Cho tín hiệu $s$ phân bố đều trên $[2, 6]$ ($w_1(s) = 1/4$ trên $[2, 6]$). Tính $h(s)$ [Bit], sau đó tính $h(s\')$ khi khuếch đại với hệ số $a = 0.25$ và $a = 0.125$. (b) Tính $h(s)$ [Bit] cho tín hiệu phân bố chuẩn $\\mathcal{N}(0, \\sigma^2)$ với $\\sigma = 2$, và tín hiệu phân bố mũ $w(s) = 0.5 e^{-0.5 s}$ ($s > 0$, kỳ vọng $m_x = 2$).',
      hint: 'Phân bố đều: $\\log_2(b-a)$; đổi tỷ lệ: $h(as) = h(s) + \\log_2 a$; chuẩn: $\\frac{1}{2}\\log_2(2\\pi e \\sigma^2)$; mũ: $\\log_2(e \\cdot m_x)$.',
      checkPrompt: 'Nhập giá trị $h(s\')$ [Bit] của phân bố đều ở câu (a) khi $a = 0.125$:',
      expectedShortAnswer: '-1',
      acceptedAnswers: ['-1', '-1.0', '-1,0'],
      numericTolerance: 0.001,
      steps: [
        '**Câu (a):** $h(s) = -\\int_2^6 \\frac{1}{4}\\log_2\\left(\\frac{1}{4}\\right)\\,ds = \\log_2(6 - 2) = \\log_2 4 = 2\\text{ [Bit]}$.',
        'Khi $s\' = 0.25\\,s$: $h(s\') = 2 + \\log_2(0.25) = 2 - 2 = 0\\text{ [Bit]}$. Khi $s\'\' = 0.125\\,s$: $h(s\'\') = 2 + \\log_2(0.125) = 2 - 3 = -1\\text{ [Bit]} < 0$. Điều này chứng minh $h(s)$ phụ thuộc thang tỷ lệ và có thể nhận giá trị âm, $0$ hoặc dương.',
        '**Câu (b) — Phân bố chuẩn $\\mathcal{N}(0, 4)$:** $h_{\\text{chuẩn}} = \\frac{1}{2}\\log_2(2\\pi e \\cdot 2^2) = \\frac{1}{2}\\log_2(8\\pi e) \\approx 3.0471\\text{ [Bit]}$.',
        '**Câu (b) — Phân bố mũ ($m_x = 1/0.5 = 2$):** $h_{\\text{mũ}} = \\log_2(e \\cdot 2) = \\log_2 2 + \\log_2 e = 1 + 1.4427 = 2.4427\\text{ [Bit]}$.'
      ],
      finalAnswer:
        '$h_{\\text{đều}} = 2\\text{ Bit}$ ($0$ khi $a=0.25$, $-1$ khi $a=0.125$); $h_{\\text{chuẩn}} \\approx 3.0471\\text{ Bit}$; $h_{\\text{mũ}} \\approx 2.4427\\text{ Bit}$.',
      sourceRef: 'Chương 2.pdf tr.41–42; C1 LTTT.docx dòng 451–535; hust_bt_lttt.pdf Bài 9–10'
    },
    {
      id: 'ch2-ex-12',
      title: 'Khả năng thông qua kênh Gausse phổ hạn chế và phổ vô hạn',
      topic: 'Kênh Gausse (Shannon)',
      difficulty: 'Vận dụng',
      prompt:
        'Một kênh truyền liên tục chịu nhiễu cộng trắng chuẩn Gausse có băng thông hạn chế $F = 3000\\text{ Hz}$, công suất tín hiệu thu $p_s = 0.063\\text{ W}$ và mật độ phổ công suất nhiễu $N_0 = 3\\times 10^{-6}\\text{ W/Hz}$. (a) Tính khả năng thông qua $C\'$ của kênh. (b) Khi mở rộng dải tần $F \\to \\infty$, giới hạn trên của $C\'$ bằng bao nhiêu? (c) Tính mật độ phổ tạp âm nhiệt $N_0 = kT$ tại $T = 300\\text{ K}$ ($k = 1.38\\times 10^{-23}\\text{ J/K}$).',
      hint: 'Áp dụng `(2.29)`: $C\' = F\\log_2\\left(1 + \\frac{p_s}{F N_0}\\right)$ và giới hạn $1.443 \\frac{p_s}{N_0}$.',
      checkPrompt: 'Nhập khả năng thông qua $C\'$ ở câu (a) theo đơn vị `bps`:',
      expectedShortAnswer: '9000',
      acceptedAnswers: ['9000'],
      numericTolerance: 1,
      steps: [
        'Công suất nhiễu trong băng thông $F$: $F\\cdot N_0 = 3000 \\times 3\\times 10^{-6} = 0.009\\text{ W}$.',
        'Tỷ số tín hiệu trên nhiễu: $\\frac{p_s}{F\\cdot N_0} = \\frac{0.063}{0.009} = 7$.',
        'Theo công thức `(2.29)`: $C\' = 3000 \\cdot \\log_2(1 + 7) = 3000 \\times 3 = 9000\\text{ [bít/giây]}$.',
        'Khi $F \\to \\infty$: $C\'_{\\max} = \\frac{1}{\\ln 2}\\frac{p_s}{N_0} \\approx 1.443 \\times \\frac{0.063}{3\\times 10^{-6}} = 1.443 \\times 21000 = 30303\\text{ [bít/giây]}$ (giá trị chính xác $\\frac{21000}{\\ln 2} \\approx 30296.60\\text{ bps}$).',
        'Mật độ phổ tạp âm nhiệt tại $T=300\\text{ K}$: $N_0 = 1.38\\times 10^{-23} \\times 300 = 4.14\\times 10^{-21}\\text{ W/Hz}$.'
      ],
      finalAnswer:
        '(a) $C\' = 9000\\text{ bit/s}$; (b) $C\'_{\\max} \\approx 30303\\text{ bit/s}$; (c) $N_0 = 4.14\\times 10^{-21}\\text{ W/Hz}$.',
      sourceRef: 'Chương 2.pdf tr.49; C1 LTTT.docx dòng 562–582'
    },
    {
      id: 'ch2-ex-13',
      title: 'Khả năng thông qua kênh Gausse đối số thời gian rời rạc',
      topic: 'Kênh Gausse rời rạc',
      difficulty: 'Cơ bản',
      prompt:
        'Một kênh truyền tin Gausse không đổi với đối số thời gian rời rạc có tốc độ truyền dấu $V_k = 1000\\text{ dấu/giây}$ và tỷ số công suất tín hiệu trên nhiễu $\\frac{p_s}{p_N} = 15$. Hãy tính khả năng thông qua $C\'$ của kênh. Nếu tăng $V_k$ lên $4000\\text{ dấu/s}$ với $\\frac{p_s}{p_N} = 3$ thì $C\'$ bằng bao nhiêu?',
      hint: 'Áp dụng `(2.30)`: $C\' = \\frac{1}{2} V_k \\log_2\\left(1 + \\frac{p_s}{p_N}\\right)$.',
      checkPrompt: 'Nhập $C\'$ ban đầu ($V_k = 1000$, $p_s/p_N = 15$) theo đơn vị `bps`:',
      expectedShortAnswer: '2000',
      acceptedAnswers: ['2000'],
      numericTolerance: 1,
      steps: [
        'Áp dụng công thức `(2.30)`: $C\' = \\frac{1}{2} V_k \\log_2\\left(1 + \\frac{p_s}{p_N}\\right)$.',
        'Trường hợp 1 ($V_k = 1000, p_s/p_N = 15$): $C\' = \\frac{1}{2}\\times 1000\\times \\log_2(1 + 15) = 500\\times 4 = 2000\\text{ [bít/giây]}$.',
        'Trường hợp 2 ($V_k = 4000, p_s/p_N = 3$): $C\' = \\frac{1}{2}\\times 4000\\times \\log_2(1 + 3) = 2000\\times 2 = 4000\\text{ [bít/giây]}$.'
      ],
      finalAnswer: 'Trường hợp 1: $C\' = 2000\\text{ bit/s}$; Trường hợp 2: $C\' = 4000\\text{ bit/s}$.',
      sourceRef: 'Chương 2.pdf tr.50'
    },
    {
      id: 'ch2-ex-14',
      title: 'So sánh độ bất định của hai hộp bút theo Entropie',
      topic: 'So sánh Entropie',
      difficulty: 'Trung bình',
      prompt:
        'Có 2 hộp đựng bút: Hộp $A$ đựng 8 bút xanh, 9 bút đỏ, 10 bút đen (tổng 27 bút). Hộp $B$ đựng 7 bút xanh, 7 bút đỏ, 8 bút đen (tổng 22 bút). Rút ngẫu nhiên từ mỗi hộp ra một chiếc bút, hỏi phép rút ở hộp nào cho độ bất định trung bình lớn hơn?',
      hint: 'Tính Entropie $H(A)$ và $H(B)$ theo [Bit] rồi so sánh; phân bố càng gần đồng xác suất $\\{1/3, 1/3, 1/3\\}$ thì Entropie càng tiến sát $\\log_2 3 \\approx 1.58496\\text{ Bit}$.',
      checkPrompt: 'Nhập giá trị Entropie của hộp B theo **[Bit]** (làm tròn 4 chữ số thập phân):',
      expectedShortAnswer: '1.5820',
      acceptedAnswers: ['1.5820', '1.582', '1,5820', '1,582'],
      numericTolerance: 0.001,
      steps: [
        'Xác suất rút từng màu ở hộp $A$ (27 bút): $p_1 = \\frac{8}{27}$, $p_2 = \\frac{9}{27} = \\frac{1}{3}$, $p_3 = \\frac{10}{27}$.',
        'Entropie hộp $A$: $H(A) = -\\left(\\frac{8}{27}\\log_2\\frac{8}{27} + \\frac{9}{27}\\log_2\\frac{9}{27} + \\frac{10}{27}\\log_2\\frac{10}{27}\\right) \\approx 1.5790\\text{ [Bit]}$.',
        'Xác suất rút từng màu ở hộp $B$ (22 bút): $q_1 = \\frac{7}{22}$, $q_2 = \\frac{7}{22}$, $q_3 = \\frac{8}{22}$.',
        'Entropie hộp $B$: $H(B) = -\\left(2\\cdot\\frac{7}{22}\\log_2\\frac{7}{22} + \\frac{8}{22}\\log_2\\frac{8}{22}\\right) \\approx 1.5820\\text{ [Bit]}$.',
        'Vì $H(B) = 1.5820 > H(A) = 1.5790$ (tỷ lệ ở hộp $B$ đồng đều hơn), phép rút ở **hộp $B$** có độ bất định trung bình lớn hơn.'
      ],
      finalAnswer: '$H(A) \\approx 1.5790\\text{ Bit} < H(B) \\approx 1.5820\\text{ Bit} \\implies$ hộp $B$ có độ bất định lớn hơn.',
      sourceRef: 'ÔN TẬP MÔN CSLLTT.pdf Ví dụ 1'
    }
  ],
  quizzes: mergeQuizBank([
    {
      id: 'ch2-q-1',
      type: 'mcq',
      topic: 'Đơn vị đo thông tin',
      prompt: 'Công thức $I(x) = -\\ln p(x)$ tương ứng với đơn vị đo lượng thông tin nào?',
      options: ['Bit', 'Nat', 'Hart', 'Baud'],
      correctIndex: 1,
      explanation:
        'Theo `(2.2)–(2.4)` trong `Chương 2.pdf` tr.9: $\\log_2$ cho đơn vị Bit, $\\ln$ cho đơn vị Nat, và $\\log_{10}$ cho đơn vị Hart.',
      sourceRef: 'Chương 2.pdf tr.9'
    },
    {
      id: 'ch2-q-2',
      type: 'short-answer',
      topic: 'Hệ số nén tin',
      prompt:
        'Nguồn $A$ gồm 4 tin có phân bố xác suất $\\{1/2,\\; 1/4,\\; 1/8,\\; 1/8\\}$. Tính hệ số nén tin $\\mu$ (nhập số thập phân, ví dụ `0.750`):',
      acceptedAnswers: ['0.875', '0,875'],
      numericTolerance: 0.001,
      explanation:
        '$H(A) = 1.75$ Bit/tin và $H(A)_{\\max} = \\log_2 4 = 2$ Bit/tin $\\implies \\mu = 1.75 / 2 = 0.875$.',
      sourceRef: 'Đề 2.pdf Câu 15'
    },
    {
      id: 'ch2-q-3',
      type: 'mcq',
      topic: 'Lượng thông tin & Độ bất định',
      prompt: 'Thông tin và độ bất định có mối quan hệ nào sau đây?',
      options: [
        'Thông tin càng lớn khi độ bất định càng nhỏ',
        'Thông tin càng lớn khi độ bất định trước khi nhận tin càng lớn',
        'Thông tin càng lớn khi độ bất định sau khi nhận tin càng lớn',
        'Thông tin không liên quan đến độ bất định'
      ],
      correctIndex: 1,
      explanation:
        'Theo `dethimau.pdf` Câu 34 và `Chương 2.pdf` tr.4–5, thông tin là sự thủ tiêu của độ bất định: lượng thông tin bằng độ bất định tiên nghiệm trừ độ bất định hậu nghiệm, nên độ bất định trước khi nhận tin càng lớn thì thông tin mang lại càng lớn.',
      sourceRef: 'dethimau.pdf Câu 34; Chương 2.pdf tr.5'
    },
    {
      id: 'ch2-q-4',
      type: 'mcq',
      topic: 'Kênh BSC — Đơn vị Hart',
      prompt:
        'Cho kênh BSC có $p(a_1) = 1/4$, xác suất thu đúng mỗi tin là $7/8$. Tính lượng thông tin tương hỗ $I(a_2 b_2)$ theo **[Hart]**:',
      options: ['0,107645 [Hart]', '0,137542 [Hart]', '0,140735 [Hart]', '0,104735 [Hart]'],
      correctIndex: 3,
      explanation:
        '$p(a_2)=3/4$, $p(b_2)=\\frac{1}{4}\\cdot\\frac{1}{8}+\\frac{3}{4}\\cdot\\frac{7}{8}=\\frac{11}{16} \\implies I(a_2 b_2)=\\log_{10}\\frac{7/8}{11/16}=\\log_{10}\\frac{14}{11} \\approx 0,104735\\text{ [Hart]}$.',
      sourceRef: 'dethimau.pdf Câu 2'
    },
    {
      id: 'ch2-q-5',
      type: 'mcq',
      topic: 'Kênh BSC — Đơn vị Nat',
      prompt:
        'Cho kênh BSC có $p(a_2) = 5/8$, xác suất thu đúng mỗi tin là $12/13$. Tìm $H(B/A)$ theo **[Nat]**:',
      options: ['0,22721 [Nat]', '0,27612 [Nat]', '0,27232 [Nat]', '0,27119 [Nat]'],
      correctIndex: 3,
      explanation:
        'Với kênh BSC: $H(B/A) = -\\left(\\frac{12}{13}\\ln\\frac{12}{13} + \\frac{1}{13}\\ln\\frac{1}{13}\\right) \\approx 0,27119\\text{ [Nat]}$ *(ghi chú: bản in `dethimau.pdf` ghi nhầm chữ số cuối là `0,27112`)*.',
      sourceRef: 'dethimau.pdf Câu 5'
    },
    {
      id: 'ch2-q-6',
      type: 'mcq',
      topic: 'Lượng thông tin tương hỗ',
      prompt: 'Với biểu thức $I(ab) = I(a) - I(a/b)$, đại lượng $I(a/b)$ biểu thị điều gì?',
      options: [
        'Lượng thông tin hậu nghiệm về $b$ khi biết $a$',
        'Bằng $1$ khi kênh không nhiễu',
        'Bằng $0$ khi kênh đứt',
        'Lượng thông tin tổn hao do nhiễu (độ bất định còn lại về $a$ khi biết $b$)'
      ],
      correctIndex: 3,
      explanation:
        'Theo `dethimau.pdf` Câu 12: $I(a/b)$ là lượng thông tin tổn hao do nhiễu (khi không nhiễu thì $I(a/b)=0$; khi kênh đứt thì $I(a/b)=I(a)$).',
      sourceRef: 'dethimau.pdf Câu 12'
    },
    {
      id: 'ch2-q-7',
      type: 'mcq',
      topic: 'Entropie — Đơn vị Hart',
      prompt:
        'Cho nguồn $A$ gồm 8 tin với xác suất $\\{\\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{16}, \\frac{1}{32}, \\frac{1}{64}, \\frac{1}{64}\\}$. Tính $H(A)$ theo **[Hart]**:',
      options: ['0,7432 [Hart]', '0,7332 [Hart]', '0,4763 [Hart]', '0,7422 [Hart]'],
      correctIndex: 0,
      explanation:
        'Tính theo Bit được $H(A) = 3\\cdot\\frac{2}{4} + \\frac{3}{8} + \\frac{4}{16} + \\frac{5}{32} + 2\\cdot\\frac{6}{64} = 2.46875\\text{ Bit}$. Đổi sang Hart: $2.46875 \\times \\log_{10} 2 \\approx 0,74317 \\approx 0,7432\\text{ [Hart]}$.',
      sourceRef: 'dethimau.pdf Câu 13'
    },
    {
      id: 'ch2-q-8',
      type: 'mcq',
      topic: 'Kênh rời rạc không nhớ',
      prompt: 'Kênh truyền tin rời rạc không nhớ được định nghĩa như thế nào?',
      options: [
        'Xác suất chuyển phụ thuộc dấu đứng trước',
        'Xác suất chuyển phụ thuộc thời gian',
        'Xác suất chuyển $p(b_j/a_i)$ không phụ thuộc vào dấu đứng trước',
        'Xác suất chuyển luôn bằng $1/2$'
      ],
      correctIndex: 2,
      explanation:
        'Theo `Chương 2.pdf` tr.33 và `dethimau.pdf` Câu 15, kênh không nhớ có xác suất chuyển $p(b_j/a_i)$ không phụ thuộc các dấu đã phát trước đó.',
      sourceRef: 'dethimau.pdf Câu 15'
    },
    {
      id: 'ch2-q-9',
      type: 'mcq',
      topic: 'Kênh BSC — Đơn vị Nat',
      prompt:
        'Cho kênh BSC với $p(a_1) = 5/8$ và xác suất thu đúng $7/8$. Tính $I(a_1 b_1)$ theo **[Nat]**:',
      options: ['0,3578 [Nat]', '0,3788 [Nat]', '0,3868 [Nat]', '0,3878 [Nat]'],
      correctIndex: 3,
      explanation:
        '$p(b_1) = \\frac{5}{8}\\cdot\\frac{7}{8} + \\frac{3}{8}\\cdot\\frac{1}{8} = \\frac{38}{64} = \\frac{19}{32} \\implies I(a_1 b_1) = \\ln\\frac{7/8}{19/32} = \\ln\\frac{28}{19} \\approx 0,38777 \\approx 0,3878\\text{ [Nat]}$.',
      sourceRef: 'dethimau.pdf Câu 16'
    },
    {
      id: 'ch2-q-10',
      type: 'mcq',
      topic: 'Hệ số nén tin',
      prompt:
        'Cho nguồn $A$ gồm 7 tin có xác suất $\\{\\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{16}, \\frac{1}{32}, \\frac{1}{32}\\}$. Tìm hệ số nén tin $\\mu_1$:',
      options: ['83,07%', '88,61%', '86,83%', '86,03%'],
      correctIndex: 2,
      explanation:
        '$H(A) = 2.4375\\text{ Bit/tin}$; $H(A)_{\\max} = \\log_2 7 \\approx 2.807355\\text{ Bit/tin} \\implies \\mu_1 = 2.4375 / 2.807355 \\approx 86,83\\%$.',
      sourceRef: 'dethimau.pdf Câu 18'
    },
    {
      id: 'ch2-q-11',
      type: 'mcq',
      topic: 'Kênh BSC — I(a1/b1)',
      prompt:
        'Cho kênh BSC có $p(a_1) = 7/15$, xác suất thu đúng $q = 11/12$. Tìm $I(a_1/b_1)$ theo **[Nat]**:',
      options: ['0,0978 [Nat]', '0,0988 [Nat]', '0,1788 [Nat]', '0,0898 [Nat]'],
      correctIndex: 1,
      explanation:
        '$p(b_1) = \\frac{7}{15}\\cdot\\frac{11}{12} + \\frac{8}{15}\\cdot\\frac{1}{12} = \\frac{85}{180}$; $p(a_1/b_1) = \\frac{77}{85} \\implies I(a_1/b_1) = -\\ln\\frac{77}{85} \\approx 0,09885 \\approx 0,0988\\text{ [Nat]}$.',
      sourceRef: 'dethimau.pdf Câu 19'
    },
    {
      id: 'ch2-q-12',
      type: 'mcq',
      topic: 'Kênh BSC — I(a1/b2)',
      prompt:
        'Cho kênh BSC có $p(a_1) = 1/4$, xác suất thu đúng $q = 11/12$. Tính $I(a_1/b_2)$ theo **[Nat]**:',
      options: ['3,5234 [Nat]', '3,5264 [Nat]', '3,5424 [Nat]', '3,6254 [Nat]'],
      correctIndex: 1,
      explanation:
        '$p(b_2) = \\frac{1}{4}\\cdot\\frac{1}{12} + \\frac{3}{4}\\cdot\\frac{11}{12} = \\frac{34}{48}$; $p(a_1/b_2) = \\frac{1}{34} \\implies I(a_1/b_2) = \\ln 34 \\approx 3,52636 \\approx 3,5264\\text{ [Nat]}$.',
      sourceRef: 'dethimau.pdf Câu 21'
    },
    {
      id: 'ch2-q-13',
      type: 'mcq',
      topic: 'Kênh BSC — H(A/b1)',
      prompt:
        'Cho kênh BSC có $p(a_1) = 1/3$, xác suất thu đúng $q = 5/6$. Tìm $H(A/b_1)$ theo **[Bit]**:',
      options: ['0,8473 [Bit]', '0,8564 [Bit]', '0,8631 [Bit]', '0,8325 [Bit]'],
      correctIndex: 2,
      explanation:
        '$p(b_1) = \\frac{1}{3}\\cdot\\frac{5}{6} + \\frac{2}{3}\\cdot\\frac{1}{6} = \\frac{7}{18}$; $p(a_1/b_1) = 5/7$, $p(a_2/b_1) = 2/7 \\implies H(A/b_1) = -(5/7\\log_2(5/7) + 2/7\\log_2(2/7)) \\approx 0,86312 \\approx 0,8631\\text{ [Bit]}$.',
      sourceRef: 'dethimau.pdf Câu 23'
    },
    {
      id: 'ch2-q-14',
      type: 'mcq',
      topic: 'Xác suất đầy đủ — IC hỏng',
      prompt:
        'Hộp IC gồm 50% TQ (hỏng 4%), 20% Nhật (hỏng 5%), 30% Mỹ (hỏng 2%). Lấy ngẫu nhiên 1 IC, lượng thông tin biến cố IC hỏng bằng:',
      options: ['3,4326 [Nat]', '3,3232 [Nat]', '3,3242 [Nat]', '3,2343 [Nat]'],
      correctIndex: 2,
      explanation:
        '$P(\\text{hỏng}) = 0.5(0.04) + 0.2(0.05) + 0.3(0.02) = 0.036 \\implies I = -\\ln(0.036) \\approx 3,32424 \\approx 3,3242\\text{ [Nat]}$.',
      sourceRef: 'dethimau.pdf Câu 25'
    },
    {
      id: 'ch2-q-15',
      type: 'mcq',
      topic: 'Kênh BSC — I(a2/b1)',
      prompt:
        'Cho kênh BSC có $p(a_1) = 8/15$, xác suất thu đúng $q = 5/6$. Tính $I(a_2/b_1)$ theo **[Nat]**:',
      options: ['1,90424 [Nat]', '1,92204 [Nat]', '1,92042 [Nat]', '1,94024 [Nat]'],
      correctIndex: 0,
      explanation:
        '$p(a_2)=7/15$; $p(b_1)=\\frac{8}{15}\\cdot\\frac{5}{6}+\\frac{7}{15}\\cdot\\frac{1}{6}=\\frac{47}{90}$; $p(a_2/b_1)=\\frac{7}{47} \\implies I(a_2/b_1) = \\ln\\frac{47}{7} \\approx 1,90424\\text{ [Nat]}$.',
      sourceRef: 'dethimau.pdf Câu 26'
    },
    {
      id: 'ch2-q-16',
      type: 'mcq',
      topic: 'Phân biệt H(X) và I(X)',
      prompt: 'Lượng thông tin riêng trung bình $I(X)$ khác với Entropie $H(X)$ ở điểm nào?',
      options: [
        'Biểu thức tính khác nhau hoàn toàn',
        '$I(X)$ cho hiểu biết tiên nghiệm, $H(X)$ cho hiểu biết hậu nghiệm',
        '$I(X)$ cho hiểu biết hậu nghiệm trung bình, $H(X)$ cho hiểu biết tiên nghiệm trung bình',
        'Hai đại lượng hoàn toàn đồng nhất về ý nghĩa'
      ],
      correctIndex: 2,
      explanation:
        'Theo `Chương 2.pdf` tr.13, `Đáp án lớp thầy Đoàn.pdf` Câu 25 và `Đề thi K17` Câu 3, $H(X)$ là độ bất định (hiểu biết) *tiên nghiệm* trung bình trước khi nhận tin, còn $I(X)$ là hiểu biết *hậu nghiệm* trung bình sau khi nhận tin.',
      sourceRef: 'Chương 2.pdf tr.13; Đáp án lớp thầy Đoàn.pdf Câu 25; Đề thi K17 Câu 3'
    },
    {
      id: 'ch2-q-17',
      type: 'mcq',
      topic: 'Rút quân bài',
      prompt: 'Rút ngẫu nhiên 1 quân bài từ bộ 52 lá. Lượng thông tin biến cố rút được quân Ách là:',
      options: ['1,114 [Hart]', '1,443 [Hart]', '1,134 [Hart]', '1,434 [Hart]'],
      correctIndex: 0,
      explanation:
        '$p = 4/52 = 1/13 \\implies I = -\\log_{10}(1/13) = \\log_{10} 13 \\approx 1,11394 \\approx 1,114\\text{ [Hart]}$.',
      sourceRef: 'dethimau.pdf Câu 35'
    },
    {
      id: 'ch2-q-18',
      type: 'mcq',
      topic: 'Trạng thái đặc biệt của kênh',
      prompt: 'Khi kênh truyền bị đứt hoàn toàn ($A$ và $B$ độc lập thống kê), phát biểu nào đúng?',
      options: [
        '$H(A/B) = 0$ và $I(AB) = H(A)$',
        '$H(A/B) = H(A)$ và $I(AB) = 0$',
        '$H(AB) = 0$',
        '$I(AB) = H(A) + H(B)$'
      ],
      correctIndex: 1,
      explanation:
        'Theo `Chương 2.pdf` tr.23 & 27, khi đứt kênh, việc thu $B$ không cung cấp thông tin gì về $A$ nên $H(A/B) = H(A)$ và $I(AB) = H(A) - H(A/B) = 0$.',
      sourceRef: 'Chương 2.pdf tr.23, 27'
    },
    {
      id: 'ch2-q-19',
      type: 'mcq',
      topic: 'Kênh BSC — I(a2b2) Bit',
      prompt:
        'Cho kênh BSC có $p(a_2) = 2/7$, xác suất thu đúng $q = 13/15$. Tính $I(a_2 b_2)$ theo **[Bit]**:',
      options: ['1,33787 [Bit]', '1,5462 [Bit]', '1,5 [Bit]', '1,38624 [Bit]'],
      correctIndex: 0,
      explanation:
        '$p(a_1) = 5/7$, $p(b_2) = \\frac{5}{7}\\cdot\\frac{2}{15}+\\frac{2}{7}\\cdot\\frac{13}{15}=\\frac{36}{105}=\\frac{12}{35} \\implies I(a_2 b_2) = \\log_2\\frac{13/15}{12/35}=\\log_2\\frac{91}{36} \\approx 1,33787\\text{ [Bit]}$.',
      sourceRef: 'Đề 2.pdf Câu 1'
    },
    {
      id: 'ch2-q-20',
      type: 'mcq',
      topic: 'Kênh BSC — I(a2b2) Nat',
      prompt:
        'Cho kênh BSC có $p(a_1) = 5/8$, xác suất thu đúng $q = 7/8$. Tính $I(a_2 b_2)$ theo **[Nat]**:',
      options: ['0,6684 [Nat]', '0,7672 [Nat]', '0,3574 [Nat]', '0,3216 [Nat]'],
      correctIndex: 1,
      explanation:
        '$p(a_2) = 3/8$, $p(b_2) = \\frac{5}{8}\\cdot\\frac{1}{8}+\\frac{3}{8}\\cdot\\frac{7}{8}=\\frac{26}{64}=\\frac{13}{32} \\implies I(a_2 b_2) = \\ln\\frac{7/8}{13/32} = \\ln\\frac{28}{13} \\approx 0,767255\\text{ [Nat]}$ (đề gốc cắt cụt thành `0,7672 [Nat]`).',
      sourceRef: 'giữa kì 2024 l02 Câu 10'
    },
    {
      id: 'ch2-q-21',
      type: 'mcq',
      topic: 'Kênh BSC — I(a1/b1) Bit',
      prompt:
        'Cho kênh BSC có $p(a_1) = 1/5$, xác suất thu đúng $q = 6/7$. Tính $I(a_1/b_1)$ theo **[Bit]**:',
      options: ['0,85 [Bit]', '0,736965 [Bit]', '0,75 [Bit]', '0,742843 [Bit]'],
      correctIndex: 1,
      explanation:
        '$p(b_1)=\\frac{1}{5}\\cdot\\frac{6}{7}+\\frac{4}{5}\\cdot\\frac{1}{7}=\\frac{10}{35}=\\frac{2}{7}$; $p(a_1/b_1)=\\frac{6/35}{10/35}=\\frac{3}{5} \\implies I(a_1/b_1) = -\\log_2(0.6) \\approx 0,736966\\text{ [Bit]}$ (đề gốc cắt cụt thành `0,736965 [Bit]`).',
      sourceRef: 'Đề 2.pdf Câu 12'
    },
    {
      id: 'ch2-q-22',
      type: 'mcq',
      topic: 'Định lý Shannon thứ 2',
      prompt:
        'Theo Định lý mã hóa thứ 2 của Shannon, điều kiện để tồn tại phép mã hóa/giải mã với xác suất lỗi nhỏ tùy ý là gì?',
      options: ['$H\'(A) > C\'$', '$H\'(A) < C\'$', '$V_n > V_k$', '$D_n = 1$'],
      correctIndex: 1,
      explanation:
        'Theo `Chương 2.pdf` tr.37, nếu khả năng phát tin của nguồn $H\'(A)$ nhỏ hơn thông lượng kênh $C\'$ ($H\'(A) < C\'$) thì luôn tìm được phép mã hóa/giải mã tin cậy.',
      sourceRef: 'Chương 2.pdf tr.37'
    },
    {
      id: 'ch2-q-23',
      type: 'mcq',
      topic: 'Entropie vi phân',
      prompt: 'Phát biểu nào sau đây ĐÚNG về Entropie vi phân $h(s)$ của nguồn liên tục?',
      options: [
        'Luôn không âm như $H(A)$',
        'Không đổi khi nhân tín hiệu với hệ số tỷ lệ $a \\neq 1$',
        'Có thể âm, bằng $0$ hoặc dương và phụ thuộc thang tỷ lệ ($h(as) = h(s) + \\log_2 a$)',
        'Luôn tiến ra dương vô cùng'
      ],
      correctIndex: 2,
      explanation:
        'Theo `Chương 2.pdf` tr.42, Entropie vi phân $h(s)$ hữu hạn, có thể âm/dương/0 và thay đổi khi đổi thang đo tỷ lệ.',
      sourceRef: 'Chương 2.pdf tr.42'
    },
    {
      id: 'ch2-q-24',
      type: 'mcq',
      topic: 'Kênh Gausse phổ vô hạn',
      prompt: 'Với kênh Gausse liên tục khi băng thông $F \\to \\infty$, khả năng thông qua $C\'$ bị chặn trên bởi:',
      options: [
        '$F\\log_2(p_s/N_0)$',
        '$1.443 \\cdot \\frac{p_s}{N_0}$',
        '$\\frac{1}{2}V_k\\log_2(1+p_s/p_N)$',
        '$\\frac{N_0}{p_s}$'
      ],
      correctIndex: 1,
      explanation:
        'Theo `Chương 2.pdf` tr.49, $\\lim_{F\\to\\infty} F\\log_2\\left(1 + \\frac{p_s}{F N_0}\\right) = \\frac{1}{\\ln 2}\\frac{p_s}{N_0} \\approx 1.443\\frac{p_s}{N_0}$.',
      sourceRef: 'Chương 2.pdf tr.49'
    },
    {
      id: 'ch2-q-25',
      type: 'short-answer',
      topic: 'Kênh Gausse liên tục',
      prompt: 'Kênh Gausse liên tục có $F = 2000\\text{ Hz}$ và $\\frac{p_s}{F N_0} = 7$. Tính $C\'$ theo `bps` (chỉ nhập số):',
      acceptedAnswers: ['6000'],
      numericTolerance: 1,
      explanation:
        'Áp dụng `(2.29)`: $C\' = 2000 \\cdot \\log_2(1 + 7) = 2000 \\times 3 = 6000\\text{ bps}$.',
      sourceRef: 'Chương 2.pdf tr.49'
    },
    {
      id: 'ch2-q-26',
      type: 'short-answer',
      topic: 'Kênh Gausse rời rạc',
      prompt: 'Kênh Gausse thời gian rời rạc có $V_k = 4000\\text{ dấu/s}$ và $p_s/p_N = 3$. Tính $C\'$ theo `bps` (chỉ nhập số):',
      acceptedAnswers: ['4000'],
      numericTolerance: 1,
      explanation:
        'Áp dụng `(2.30)`: $C\' = \\frac{1}{2} \\cdot 4000 \\cdot \\log_2(1 + 3) = 2000 \\times 2 = 4000\\text{ bps}$.',
      sourceRef: 'Chương 2.pdf tr.50'
    },
    {
      id: 'ch2-q-27',
      type: 'short-answer',
      topic: 'Thông lượng BSC C\'',
      prompt:
        'Kênh BSC có $V_k = 2.048\\text{ Mbps}$ ($2048\\text{ Kbps}$) và $q = 7/8$. Tính thông lượng $C\'$ theo `Kbps` (làm tròn 2 chữ số thập phân):',
      acceptedAnswers: ['934.78', '934,78'],
      numericTolerance: 0.5,
      explanation:
        '$H(B/A) = -\\left(\\frac{7}{8}\\log_2\\frac{7}{8} + \\frac{1}{8}\\log_2\\frac{1}{8}\\right) \\approx 0.543564\\text{ [Bit/dấu]} \\implies C\' = 2048 \\times (1 - 0.543564) \\approx 934.78\\text{ Kbps}$.',
      sourceRef: 'Đề thi K17 Câu 7'
    },
    {
      id: 'ch2-q-28',
      type: 'short-answer',
      topic: 'Lượng thông tin riêng (Hart)',
      prompt:
        'Cho tin $x$ có xác suất $p(x) = 1/256$. Tính lượng thông tin riêng $I(x)$ theo **[Hart]** (làm tròn 5 chữ số thập phân):',
      acceptedAnswers: ['2.40824', '2,40824'],
      numericTolerance: 0.001,
      explanation: '$I(x) = -\\log_{10}(1/256) = \\log_{10} 256 \\approx 2.40824\\text{ [Hart]}$.',
      sourceRef: 'Đề 2.pdf Câu 17'
    },
    {
      id: 'ch2-q-29',
      type: 'short-answer',
      topic: 'Entropie nguồn 9 tin',
      prompt:
        'Nguồn 9 tin có phân bố $\\{1/2, 1/4, 1/16, 1/16, 1/16, 1/64, 1/64, 1/64, 1/64\\}$. Tính $H(A)$ theo **[Bit/tin]** (làm tròn 3 chữ số thập phân):',
      acceptedAnswers: ['2.125', '2,125'],
      numericTolerance: 0.001,
      explanation:
        '$H(A) = \\frac{1}{2}(1) + \\frac{1}{4}(2) + 3\\cdot\\frac{1}{16}(4) + 4\\cdot\\frac{1}{64}(6) = 0.5 + 0.5 + 0.75 + 0.375 = 2.125\\text{ [Bit/tin]}$.',
      sourceRef: 'Đáp án lớp thầy Đoàn.pdf Câu 10'
    },
    {
      id: 'ch2-q-30',
      type: 'short-answer',
      topic: 'Hệ số nén tin (%)',
      prompt:
        'Nguồn 7 tin $\\{1/2, 1/8, 1/8, 1/16, 1/16, 1/16, 1/16\\}$. Tính hệ số nén tin $\\mu_1$ theo đơn vị `%` (làm tròn 2 chữ số thập phân, chỉ nhập số, ví dụ `75.50`):',
      acceptedAnswers: ['80.15', '80,15'],
      numericTolerance: 0.05,
      explanation:
        '$H(A) = \\frac{1}{2}(1) + 2\\cdot\\frac{1}{8}(3) + 4\\cdot\\frac{1}{16}(4) = 0.5 + 0.75 + 1.0 = 2.25\\text{ [Bit/tin]}$; $H(A)_{\\max} = \\log_2 7 \\approx 2.807355 \\implies \\mu_1 = \\frac{2.25}{2.807355}\\times 100\\% \\approx 80.15\\%$.',
      sourceRef: 'Đề thi K17 Câu 15'
    },
    {
      id: 'ch2-q-31',
      type: 'short-answer',
      topic: 'Kênh BSC — I(a1/b2) Nat',
      prompt:
        'Cho kênh BSC có $p(a_1) = 3/10$, xác suất thu đúng $q = 8/9$. Tính $I(a_1/b_2)$ theo **[Nat]** (làm tròn 4 chữ số thập phân):',
      acceptedAnswers: ['2.9789', '2,9789'],
      numericTolerance: 0.001,
      explanation:
        '$p(a_2) = 7/10$, $p(b_2) = \\frac{3}{10}\\cdot\\frac{1}{9} + \\frac{7}{10}\\cdot\\frac{8}{9} = \\frac{59}{90}$, $p(a_1/b_2) = \\frac{3/90}{59/90} = \\frac{3}{59} \\implies I(a_1/b_2) = \\ln\\frac{59}{3} \\approx 2.97893 \\approx 2.9789\\text{ [Nat]}$.',
      sourceRef: 'Đề thi K17 Câu 26'
    },
    {
      id: 'ch2-q-32',
      type: 'mcq',
      topic: 'Tham số quan trọng bậc nhất & Kênh nén tin',
      prompt:
        'Trong truyền tin rời rạc, khi $T_k < T_n$ ta có loại kênh nào, và tham số nào quan trọng bậc nhất của nguồn tin?',
      options: [
        'Kênh giãn tin; Tốc độ phát tin',
        'Kênh nén tin; Entropie của nguồn',
        'Kênh nén tin; Độ dư của nguồn',
        'Kênh giãn tin; Entropie của nguồn'
      ],
      correctIndex: 1,
      explanation:
        'Theo `Chương 2.pdf` tr.35, $T_k < T_n$ là kênh nén tin; theo `Đáp án lớp thầy Đoàn.pdf` Câu 19, tham số quan trọng bậc nhất của nguồn tin là Entropie của nguồn.',
      sourceRef: 'Chương 2.pdf tr.35; Đáp án lớp thầy Đoàn.pdf Câu 19'
    }
  ], chapter2ExistingMeta, chapter2ExamQuizzes)
};
