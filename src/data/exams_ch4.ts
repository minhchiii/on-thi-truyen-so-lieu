import type { QuizQuestion } from '../types/course';
import type { ExamQuizMetaMap } from './examMeta';

export const chapter4ExistingMeta: ExamQuizMetaMap = {
  "ch4-q-1": {
    "sourceRef": "Chương 4.pdf tr.43",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.43 ta có: $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2f_c T P} = \\sqrt{2BP}$."
  },
  "ch4-q-2": {
    "sourceRef": "Chương 4.pdf tr.38",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Kachennhicov: $\\Delta t_{\\max} = \\frac{1}{2f_c} = \\frac{1}{2 \\times 500} = 0.001\\text{ s} = 1\\text{ ms}$."
  },
  "ch4-q-3": {
    "sourceRef": "Ôn tập theo Slide Chương 4.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.34–36 và lý thuyết môn học, tín hiệu giải tích có 3 yếu tố đặc trưng: biên độ tức thời (đường bao) $A(t)$, pha tức thời $\\theta(t)$ và tần số góc tức thời $\\omega(t)$."
  },
  "ch4-q-4": {
    "sourceRef": "Ôn tập theo Slide Chương 4.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo lý thuyết môn học, $X(\\omega)$ đặc trưng cho sự phân bố biên độ (và pha) trên các thành phần tần số."
  },
  "ch4-q-5": {
    "sourceRef": "Ôn tập theo Slide Chương 4.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo quy tắc biến đổi Hilbert: $\\cos\\omega t \\mapsto \\sin\\omega t$ và $\\sin\\omega t \\mapsto -\\cos\\omega t$, suy ra đáp án B."
  },
  "ch4-q-6": {
    "sourceRef": "Ôn tập theo Slide Chương 4.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.9 và lý thuyết môn học, thuộc tính đồng dạng phát biểu: dãn thang thời gian kéo theo co thang tần số (và ngược lại)."
  },
  "ch4-q-7": {
    "sourceRef": "Chương 4.pdf tr.13, 20",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.13, 20 và lý thuyết môn học, tín hiệu ngẫu nhiên gồm vô hạn các thể hiện và không khả tích tuyệt đối."
  },
  "ch4-q-8": {
    "sourceRef": "Chương 4.pdf tr.9",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.9, dịch trễ thời gian nhân phổ với $e^{-j\\omega\\tau}$ có mô-đun bằng $1$, nên $|X(\\omega)|$ giữ nguyên và pha bị dịch một lượng $-\\omega\\tau$."
  },
  "ch4-q-9": {
    "sourceRef": "Chương 4.pdf tr.10 (4.6)",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.10 (4.6) và Errata tr.22, năng lượng miền thời gian bằng $\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|U(\\omega)|^2\\,d\\omega$."
  },
  "ch4-q-10": {
    "sourceRef": "Chương 4.pdf tr.5–6 (Errata 4.2)",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Vì số hạng một chiều viết là $\\frac{1}{2}a_0$ (bằng giá trị trung bình $\\frac{1}{T}\\int_T x(t)\\,dt$), nên $a_0 = \\frac{2}{T}\\int_T x(t)\\,dt$ (cùng công thức với $a_n$ tại $n=0$)."
  },
  "ch4-q-11": {
    "sourceRef": "Chương 4.pdf tr.18",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.18 và lý thuyết môn học, QTNN quy tâm có trung bình (kỳ vọng) bằng 0: $m_x(t) = 0$."
  },
  "ch4-q-12": {
    "sourceRef": "Chương 4.pdf tr.18",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.18, QTNN dừng là Ergodic nếu có thể thay thế phép lấy trung bình thống kê (trên tập thể hiện) bằng trung bình thời gian $\\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}\\dots dt$ trên một thể hiện duy nhất."
  },
  "ch4-q-13": {
    "sourceRef": "Chương 4.pdf tr.17 (4.10)",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo (4.10) trong Chương 4.pdf tr.17 (đính chính lỗi in mẫu cuối): $r_x(t_1, t_2) = \\frac{R_x(t_1, t_2)}{\\sqrt{D[x(t_1)]D[x(t_2)]}} = \\frac{R_x(t_1, t_2)}{\\sigma_x(t_1)\\sigma_x(t_2)}$, luôn thỏa $|r_x| \\le 1$."
  },
  "ch4-q-14": {
    "sourceRef": "Chương 4.pdf tr.24–25",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo công thức (4.20)–(4.21), $G(\\omega) = \\int_{-\\infty}^{\\infty} R(\\tau)e^{-j\\omega\\tau}\\,d\\tau$ và $R(\\tau) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G(\\omega)e^{j\\omega\\tau}\\,d\\omega$."
  },
  "ch4-q-15": {
    "sourceRef": "Chương 4.pdf tr.26 (4.22)",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.26 (4.22), $\\Delta\\omega$ là bề rộng hình chữ nhật cao $G(\\omega_0)$ có cùng diện tích $\\int_0^\\infty G(\\omega)\\,d\\omega$."
  },
  "ch4-q-16": {
    "sourceRef": "Chương 4.pdf tr.7",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.7 và lý thuyết môn học, $|C_n| = \\sqrt{\\operatorname{Re}^2[C_n] + \\operatorname{Im}^2[C_n]}$ là mô-đun của hệ số phức $C_n$."
  },
  "ch4-q-17": {
    "sourceRef": "Chương 4.pdf tr.43–44",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.43–44, với công suất $P$ cho trước, chuẩn véc-tơ tỷ lệ với $\\sqrt{2BP}$ nên $B$ càng lớn, các véc-tơ tín hiệu càng nằm xa nhau vượt khỏi cầu nhiễu."
  },
  "ch4-q-18": {
    "sourceRef": "Chương 4.pdf tr.34",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 4.pdf tr.34, vì $\\hat{x}(t)^2 \\ge 0$ nên $A(t) = \\sqrt{x(t)^2 + \\hat{x}(t)^2} \\ge |x(t)|$ tại mọi thời điểm $t$."
  },
  "ch4-q-19": {
    "sourceRef": "Chương 4.pdf tr.41–43",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$B = f_c T = 3000 \\times 0.02 = 60$; số điểm mẫu $n = 2B = 120$."
  },
  "ch4-q-20": {
    "sourceRef": "Chương 4.pdf tr.31–32",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo quy tắc biến đổi Hilbert: $\\sin(\\omega t) \\mapsto -\\cos(\\omega t)$, nên $4\\sin(10\\pi t) \\mapsto -4\\cos(10\\pi t)$."
  },
  "ch4-q-21": {
    "sourceRef": "Chương 4.pdf tr.43",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Áp dụng công thức đáy tín hiệu: $B = f_c \\cdot T = 1500 \\times 0.04 = 60$."
  },
  "ch4-q-22": {
    "sourceRef": "Chương 4.pdf tr.43",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Áp dụng (4.37): $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2BP} = \\sqrt{2 \\times 18 \\times 4} = \\sqrt{144} = 12$."
  },
  "ch4-q-23": {
    "sourceRef": "Chương 4.pdf tr.10 (4.6)",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$E = \\int_{-\\infty}^{\\infty} x^2(t)\\,dt = A^2 \\cdot \\tau = 3^2 \\times 2 = 18\\text{ J}$."
  }
};

export const chapter4ExamQuizzes: QuizQuestion[] = [
  {
    "id": "ch4-exam-1",
    "type": "mcq",
    "topic": "Tín hiệu giải tích",
    "prompt": "Yếu tố của một tín hiệu giải tích là:",
    "options": [
      "Pha tức thời.",
      "Đường bao tín hiệu.",
      "Tần số góc tức thời.",
      "Tất cả phương án trên."
    ],
    "correctIndex": 3,
    "explanation": "Tín hiệu giải tích $S_A(t) = A(t)e^{j\\theta(t)}$ có ba yếu tố đặc trưng gồm đường bao $A(t)$, pha tức thời $\\theta(t)$ và tần số góc tức thời $\\omega(t) = d\\theta(t)/dt$.",
    "sourceRef": "Đề thi mẫu — Câu 3",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-2",
    "type": "mcq",
    "topic": "Ý nghĩa phổ tần số",
    "prompt": "Ý nghĩa của phổ tần số:",
    "options": [
      "Đặc trưng cho sự biến thiên độ lớn tín hiệu trên miền thời gian.",
      "Đặc trưng cho sự phân bố năng lượng tín hiệu trên miền thời gian.",
      "Đặc trưng cho sự biến thiên tần số.",
      "Đặc trưng cho sự phân bố biên độ trên các thành phần tần số."
    ],
    "correctIndex": 3,
    "explanation": "Phổ tần số biểu diễn sự phân bố biên độ (và pha) của tín hiệu theo các thành phần tần số.",
    "sourceRef": "Đề thi mẫu — Câu 6",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-3",
    "type": "mcq",
    "topic": "Biến đổi Hilbert",
    "prompt": "Một tín hiệu không tuần hoàn (phổ liên tục), được biểu diễn dưới dạng:\n$$X(t) = \\frac{1}{\\pi}\\int_0^{\\infty} (a_\\omega \\cdot \\cos\\omega t + b_\\omega \\cdot \\sin\\omega t)\\,d\\omega$$\nTìm liên hợp Hilbert của tín hiệu giải tích trên?",
    "options": [
      "$\\hat{X}(t) = \\frac{1}{\\pi}\\int_0^{\\infty} (a_\\omega \\cdot \\sin\\omega t + b_\\omega \\cdot \\cos\\omega t)\\,d\\omega$",
      "$\\hat{X}(t) = \\frac{1}{\\pi}\\int_0^{\\infty} (a_\\omega \\cdot \\sin\\omega t - b_\\omega \\cdot \\cos\\omega t)\\,d\\omega$",
      "$\\hat{X}(t) = -\\frac{1}{\\pi}\\int_0^{\\infty} (a_\\omega \\cdot \\sin\\omega t + b_\\omega \\cdot \\cos\\omega t)\\,d\\omega$",
      "$\\hat{X}(t) = \\frac{1}{\\pi}\\int_0^{\\infty} (-a_\\omega \\cdot \\sin\\omega t + b_\\omega \\cdot \\cos\\omega t)\\,d\\omega$"
    ],
    "correctIndex": 1,
    "explanation": "Áp dụng biến đổi Hilbert (dịch pha $-\\pi/2$): $\\cos\\omega t \\mapsto \\sin\\omega t$ và $\\sin\\omega t \\mapsto -\\cos\\omega t$, thu được phương án B.",
    "sourceRef": "Đề thi mẫu — Câu 24",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-4",
    "type": "mcq",
    "topic": "Biến đổi Fourier",
    "prompt": "Khi phân tích tín hiệu, người ta thường sử dụng biến đổi Fourier. Thuộc tính đồng dạng, thể hiện dưới hình thức nào sau đây?",
    "options": [
      "Dãn thang thời gian, kéo theo co thang tần số.",
      "Phần thực của phổ là một hàm chẵn.",
      "Gây hiện tượng di pha (làm biến dạng phần thực và phần ảo của phổ).",
      "Cho phép tổng hợp phổ các tín hiệu."
    ],
    "correctIndex": 0,
    "explanation": "Thuộc tính đồng dạng (co dãn thời gian): $x(at) \\leftrightarrow \\frac{1}{|a|} X(\\omega/a)$ — dãn thang thời gian kéo theo co thang tần số (và ngược lại).",
    "sourceRef": "Đề thi mẫu — Câu 33; Đề thi (8.jpg) — Câu 8",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-5",
    "type": "mcq",
    "topic": "Khảo sát thống kê tín hiệu",
    "prompt": "Lý do sử dụng các đặc trưng thống kê để khảo sát tín hiệu:",
    "options": [
      "Tín hiệu gồm vô hạn các thể hiện.",
      "Tín hiệu là đại lượng xác định.",
      "Tín hiệu là đại lượng ngẫu nhiên.",
      "Cả ba phương án trên."
    ],
    "correctIndex": 2,
    "explanation": "Trong hệ thống truyền tin, tín hiệu mang tin là đại lượng ngẫu nhiên (chưa biết trước tại phía thu), do đó cần khảo sát thông qua các đặc trưng thống kê (kỳ vọng, phương sai, hàm tự tương quan, mật độ phổ công suất).",
    "sourceRef": "Đề thi mẫu — Câu 37; Đề thi (35.jpg) — Câu 35",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-6",
    "type": "mcq",
    "topic": "Chuẩn của véc tơ biểu diễn tín hiệu",
    "prompt": "Chuẩn (độ dài) của véc tơ biểu diễn tín hiệu phụ thuộc vào yếu tố nào sau đây?",
    "options": [
      "Công suất của tín hiệu.",
      "Bề rộng phổ của tín hiệu.",
      "Số lượng các giá trị rời rạc biểu diễn tín hiệu.",
      "Cả ba phương án trên."
    ],
    "correctIndex": 3,
    "explanation": "Theo mô hình không gian tín hiệu dùng các mẫu rời rạc $x_k = x\\left(\\frac{k}{2F_{\\max}}\\right)$, bình phương chuẩn véc tơ là $\\|\\vec{x}\\|^2 = \\sum_{k=1}^N x_k^2 = 2F_{\\max}T\\cdot P = N\\cdot P$, do đó phụ thuộc vào công suất tín hiệu $P$, bề rộng phổ $F_{\\max}$ và số chiều/giá trị rời rạc $N$.",
    "sourceRef": "Đề thi K17 — Câu 12",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-7",
    "type": "mcq",
    "topic": "Các yếu tố của tín hiệu giải tích",
    "prompt": "Tìm phương án SAI về các yếu tố của một tín hiệu giải tích?",
    "options": [
      "Năng lượng của tín hiệu.",
      "Đường bao của tín hiệu giải tích.",
      "Tần số góc tức thời.",
      "Pha chạy của tín hiệu giải tích."
    ],
    "correctIndex": 0,
    "explanation": "Một tín hiệu giải tích $S_A(t) = A(t)e^{j\\Phi(t)}$ được đặc trưng bởi 3 yếu tố tức thời là đường bao $A(t)$, pha chạy $\\Phi(t)$ và tần số góc tức thời $\\omega(t) = \\Phi'(t)$. Năng lượng của tín hiệu không phải là yếu tố đặc trưng riêng của dạng giải tích.",
    "sourceRef": "Đề thi K17 — Câu 23",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-8",
    "type": "mcq",
    "topic": "Thuộc tính của phép biến đổi Fourier",
    "prompt": "Thuộc tính của phép biến đổi Fourier là gì?",
    "options": [
      "Thuộc tính đồng dạng.",
      "Thuộc tính dịch trễ.",
      "Thuộc tính tuyến tính.",
      "Tất cả phương án trên."
    ],
    "correctIndex": 3,
    "explanation": "Phép biến đổi Fourier có đầy đủ các tính chất: tuyến tính, đồng dạng (co giãn tỷ lệ thời gian – tần số) và dịch trễ (dịch thời gian / dịch tần số).",
    "sourceRef": "Đề thi K17 — Câu 30",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-9",
    "type": "mcq",
    "topic": "Phổ biên độ của tín hiệu tuần hoàn",
    "prompt": "Phổ tần số $C_n$ của một tín hiệu tuần hoàn chu kỳ $T$ được biểu diễn dưới dạng phổ biên độ và phổ pha. Biểu thức phổ biên độ là gì?",
    "options": [
      "$A(t)\\cdot e^{i\\theta(t)}$",
      "$\\sqrt{\\mathrm{Re}^2[C_n] + \\mathrm{Im}^2[C_n]}$",
      "$\\operatorname{arctg}\\frac{\\mathrm{Im}[C_n]}{\\mathrm{Re}[C_n]}$",
      "$\\int_0^T x(t)\\cdot e^{-jn\\omega t}dt$"
    ],
    "correctIndex": 1,
    "explanation": "Phổ biên độ chính là mô-đun của hệ số phổ phức $C_n = \\mathrm{Re}[C_n] + j\\mathrm{Im}[C_n]$, có giá trị $|C_n| = \\sqrt{\\mathrm{Re}^2[C_n] + \\mathrm{Im}^2[C_n]}$ (còn $\\operatorname{arctg}\\frac{\\mathrm{Im}[C_n]}{\\mathrm{Re}[C_n]}$ là phổ pha).",
    "sourceRef": "Đề thi K17 — Câu 32",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-10",
    "type": "mcq",
    "topic": "Quá trình ngẫu nhiên quy tâm",
    "prompt": "Quá trình ngẫu nhiên quy tâm là quá trình thỏa mãn điều kiện nào sau đây?",
    "options": [
      "$m_x(t) = \\pi$",
      "$m_x(t) = 0$",
      "$m_x(t) = c$",
      "$m_x(t) = 1$"
    ],
    "correctIndex": 1,
    "explanation": "Quá trình ngẫu nhiên quy tâm (centered random process) là quá trình có kỳ vọng toán học bằng không tại mọi thời điểm: $m_x(t) = E[X(t)] = 0$.",
    "sourceRef": "Đề thi K17 — Câu 39",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-11",
    "type": "mcq",
    "topic": "Tín hiệu giải tích và biến đổi Hilbert",
    "prompt": "Một tín hiệu tuần hoàn thỏa mãn điều kiện Dirichlet, được biểu diễn dưới dạng:\n$$X(t) = \\sum_{k=-\\infty}^{\\infty} \\left(a_k \\cos k\\omega_0 t + b_k \\sin k\\omega_0 t\\right)$$\nTìm phần ảo của tín hiệu giải tích trên?",
    "options": [
      "$\\hat{X}(t) = \\sum_{k=-\\infty}^{\\infty} (a_k \\sin k\\omega_0 t + b_k \\cos k\\omega_0 t)$",
      "$\\hat{X}(t) = \\sum_{k=-\\infty}^{\\infty} (a_k \\sin k\\omega_0 t - b_k \\cos k\\omega_0 t)$",
      "$\\hat{X}(t) = \\sum_{k=-\\infty}^{\\infty} (-a_k \\sin k\\omega_0 t + b_k \\cos k\\omega_0 t)$",
      "$\\hat{X}(t) = \\sum_{k=-\\infty}^{\\infty} (-a_k \\sin k\\omega_0 t - b_k \\cos k\\omega_0 t)$"
    ],
    "correctIndex": 1,
    "explanation": "Phần ảo của tín hiệu giải tích $S_A(t) = X(t) + j\\hat{X}(t)$ là biến đổi Hilbert $\\hat{X}(t)$ của $X(t)$. Do $\\mathcal{H}\\{\\cos k\\omega_0 t\\} = \\sin k\\omega_0 t$ và $\\mathcal{H}\\{\\sin k\\omega_0 t\\} = -\\cos k\\omega_0 t$, ta thu được $\\hat{X}(t) = \\sum_{k=-\\infty}^{\\infty} (a_k \\sin k\\omega_0 t - b_k \\cos k\\omega_0 t)$.",
    "sourceRef": "Đề thi (14.jpg) — Câu 14",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-12",
    "type": "mcq",
    "topic": "Điều kiện tồn tại biến đổi Fourier",
    "prompt": "Biến đổi Fourier KHÔNG tồn tại với những tín hiệu nào sau đây?",
    "options": [
      "Tín hiệu vật lý.",
      "Tín hiệu ngẫu nhiên.",
      "Tín hiệu thỏa mãn điều kiện Dicrichlet.",
      "Cả ba phương án trên."
    ],
    "correctIndex": 1,
    "explanation": "Tín hiệu ngẫu nhiên không có biểu thức thời gian xác định và không khả tích tuyệt đối trên $(-\\infty, +\\infty)$, nên không tồn tại biến đổi Fourier trực tiếp (phải mô tả qua hàm tự tương quan và mật độ phổ công suất).",
    "sourceRef": "Đề thi (15.jpg) — Câu 15",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-13",
    "type": "mcq",
    "topic": "Đường bao của tín hiệu giải tích",
    "prompt": "Cho tín hiệu giải tích: $S_A(t) = X(t) + j\\hat{X}(t)$. Đường bao của tín hiệu thỏa mãn đặc tính nào sau đây?",
    "options": [
      "$A(t) \\ge |X(t)| \\quad \\forall t.$",
      "$A(t) = \\sqrt{X^2(t) + \\hat{X}^2(t)}.$",
      "$A(t) = \\sqrt{S_A(t) \\cdot S_A^*(t)}.$",
      "Cả ba phương án trên."
    ],
    "correctIndex": 3,
    "explanation": "Đường bao của tín hiệu giải tích là mô-đun $A(t) = |S_A(t)| = \\sqrt{S_A(t)\\cdot S_A^*(t)} = \\sqrt{X^2(t)+\\hat{X}^2(t)} \\ge |X(t)|$ với mọi $t$, nên cả ba phương án đều đúng.",
    "sourceRef": "Đề thi (17.jpg) — Câu 17",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-14",
    "type": "mcq",
    "topic": "Điều chế số FSK",
    "prompt": "Chỉ ra tín hiệu điều tần manip (FSK) trong các dạng sóng số dưới đây:",
    "options": [
      "$A = A(t)\\sin[2\\pi f_0 t + p_0]$",
      "$A = A_0\\sin[2\\pi f_0 t + p(t)]$",
      "$A = A_0\\sin[2\\pi f(t)t + p_0]$",
      "$A = A_0\\sin[2\\pi f_0 t + p_0]$"
    ],
    "correctIndex": 2,
    "explanation": "Trong điều tần manip (FSK), tần số sóng mang $f(t)$ thay đổi theo tín hiệu tin tức còn biên độ $A_0$ và pha ban đầu $p_0$ giữ nguyên: $A = A_0\\sin[2\\pi f(t)t + p_0]$.",
    "sourceRef": "Giữa kì 2024 L06 — Câu 23",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch4-exam-15",
    "type": "mcq",
    "topic": "Điều chế pha QPSK",
    "prompt": "Kỹ thuật truyền tin sử dụng phổ biến phương thức QPSK. Tín hiệu điều pha vuông góc thực chất là những đoạn dao động cao tần có dạng sin hoặc cosin, mỗi đoạn dao động đó dùng để mã hóa cho bao nhiêu ký hiệu?",
    "options": [
      "4",
      "3",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "explanation": "QPSK sử dụng $M = 4$ trạng thái pha trực giao nên mỗi đoạn dao động cao tần biểu diễn được $\\log_2 4 = 2$ ký hiệu nhị phân (bit).",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 14",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  }
];
