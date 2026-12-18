import type { QuizQuestion } from '../types/course';
import type { ExamQuizMetaMap } from './examMeta';

export const chapter4ExistingMeta: ExamQuizMetaMap = {
  "ch4-q-1": {
    "sourceRef": "Chương 4.pdf tr.43; Đề thi K17 Câu 12",
    "examTags": [
      "Đề thi K17"
    ]
  },
  "ch4-q-2": {
    "sourceRef": "Chương 4.pdf tr.38",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-3": {
    "sourceRef": "dethimau.pdf Câu 3",
    "examTags": [
      "Đề thi mẫu"
    ]
  },
  "ch4-q-4": {
    "sourceRef": "dethimau.pdf Câu 6",
    "examTags": [
      "Đề thi mẫu"
    ]
  },
  "ch4-q-5": {
    "sourceRef": "dethimau.pdf Câu 24",
    "examTags": [
      "Đề thi mẫu"
    ]
  },
  "ch4-q-6": {
    "sourceRef": "dethimau.pdf Câu 33",
    "examTags": [
      "Đề thi mẫu"
    ]
  },
  "ch4-q-7": {
    "sourceRef": "Chương 4.pdf tr.13, 20; dethimau.pdf Câu 37",
    "examTags": [
      "Đề thi mẫu"
    ]
  },
  "ch4-q-8": {
    "sourceRef": "Chương 4.pdf tr.9",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-9": {
    "sourceRef": "Chương 4.pdf tr.10 (4.6)",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-10": {
    "sourceRef": "Chương 4.pdf tr.5–6 (Errata 4.2)",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-11": {
    "sourceRef": "Chương 4.pdf tr.18; Đề thi K17 Câu 39",
    "examTags": [
      "Đề thi K17"
    ]
  },
  "ch4-q-12": {
    "sourceRef": "Chương 4.pdf tr.18",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-13": {
    "sourceRef": "Chương 4.pdf tr.17 (4.10)",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-14": {
    "sourceRef": "Chương 4.pdf tr.24–25",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-15": {
    "sourceRef": "Chương 4.pdf tr.26 (4.22)",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-16": {
    "sourceRef": "Chương 4.pdf tr.7; Đề thi K17 Câu 32; Đề thi K17 — Câu 32",
    "examTags": [
      "Đề thi K17"
    ]
  },
  "ch4-q-17": {
    "sourceRef": "Chương 4.pdf tr.43–44",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-18": {
    "sourceRef": "Chương 4.pdf tr.34",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-19": {
    "sourceRef": "Chương 4.pdf tr.41–43",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-20": {
    "sourceRef": "Chương 4.pdf tr.31–32",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-21": {
    "sourceRef": "Chương 4.pdf tr.43",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-22": {
    "sourceRef": "Chương 4.pdf tr.43",
    "examTags": [
      "Giáo trình & LMS"
    ]
  },
  "ch4-q-23": {
    "sourceRef": "Chương 4.pdf tr.10 (4.6)",
    "examTags": [
      "Giáo trình & LMS"
    ]
  }
};

export const chapter4ExamQuizzes: QuizQuestion[] = [
  {
    "id": "ch4-exam-1",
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
    ]
  },
  {
    "id": "ch4-exam-2",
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
    ]
  },
  {
    "id": "ch4-exam-3",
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
    ]
  },
  {
    "id": "ch4-exam-4",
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
    ]
  },
  {
    "id": "ch4-exam-5",
    "type": "mcq",
    "topic": "Tính chất biến đổi Fourier",
    "prompt": "Khi phân tích tín hiệu, người ta thường sử dụng biến đổi Fourier. Thuộc tính đồng dạng thể hiện dưới hình thức nào sau đây?",
    "options": [
      "Phần thực của phổ là một hàm chẵn.",
      "Gây hiện tượng di pha (làm biến dạng phần thực và phần ảo của phổ).",
      "Cho phép tổng hợp phổ các tín hiệu.",
      "Dãn thang thời gian, kéo theo co thang tần số."
    ],
    "correctIndex": 3,
    "explanation": "Theo tính chất đồng dạng (tỉ lệ thời gian – tần số) của biến đổi Fourier: $s(at) \\leftrightarrow \\frac{1}{|a|}S\\left(\\frac{\\omega}{a}\\right)$, khi dãn thang thời gian ($|a|<1$) thì phổ bị co thang tần số và ngược lại.",
    "sourceRef": "Đề thi (8.jpg) — Câu 8",
    "examTags": [
      "Đề thi tổng hợp"
    ]
  },
  {
    "id": "ch4-exam-6",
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
    ]
  },
  {
    "id": "ch4-exam-7",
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
    ]
  },
  {
    "id": "ch4-exam-8",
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
    ]
  },
  {
    "id": "ch4-exam-9",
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
    "explanation": "Tín hiệu mang tin trong thực tế là đại lượng ngẫu nhiên (không xác định trước giá trị tại mọi thời điểm), do đó cần dùng các đặc trưng thống kê (kỳ vọng, phương sai, hàm tự tương quan, phổ công suất) để khảo sát.",
    "sourceRef": "Đề thi (35.jpg) — Câu 35",
    "examTags": [
      "Đề thi tổng hợp"
    ]
  },
  {
    "id": "ch4-exam-10",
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
    ]
  }
];
