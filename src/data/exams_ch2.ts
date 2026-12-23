import type { QuizQuestion } from '../types/course';
import type { ExamQuizMetaMap } from './examMeta';

export const chapter2ExistingMeta: ExamQuizMetaMap = {
  "ch2-q-1": {
    "sourceRef": "Chương 2.pdf tr.9",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo `(2.2)–(2.4)` trong `Chương 2.pdf` tr.9: $\\log_2$ cho đơn vị Bit, $\\ln$ cho đơn vị Nat, và $\\log_{10}$ cho đơn vị Hart."
  },
  "ch2-q-2": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$H(A) = 1.75$ Bit/tin và $H(A)_{\\max} = \\log_2 4 = 2$ Bit/tin $\\implies \\mu = 1.75 / 2 = 0.875$."
  },
  "ch2-q-3": {
    "sourceRef": "Chương 2.pdf tr.5",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Và `Chương 2.pdf` tr.4–5, thông tin là sự thủ tiêu của độ bất định: lượng thông tin bằng độ bất định tiên nghiệm trừ độ bất định hậu nghiệm, nên độ bất định trước khi nhận tin càng lớn thì thông tin mang lại càng lớn."
  },
  "ch2-q-4": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(a_2)=3/4$, $p(b_2)=\\frac{1}{4}\\cdot\\frac{1}{8}+\\frac{3}{4}\\cdot\\frac{7}{8}=\\frac{11}{16} \\implies I(a_2 b_2)=\\log_{10}\\frac{7/8}{11/16}=\\log_{10}\\frac{14}{11} \\approx 0,104735\\text{ [Hart]}$."
  },
  "ch2-q-5": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Với kênh BSC: $H(B/A) = -\\left(\\frac{12}{13}\\ln\\frac{12}{13} + \\frac{1}{13}\\ln\\frac{1}{13}\\right) \\approx 0,27119\\text{ [Nat]}$."
  },
  "ch2-q-6": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": ": $I(a/b)$ là lượng thông tin tổn hao do nhiễu (khi không nhiễu thì $I(a/b)=0$; khi kênh đứt thì $I(a/b)=I(a)$)."
  },
  "ch2-q-7": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Tính theo Bit được $H(A) = 3\\cdot\\frac{2}{4} + \\frac{3}{8} + \\frac{4}{16} + \\frac{5}{32} + 2\\cdot\\frac{6}{64} = 2.46875\\text{ Bit}$. Đổi sang Hart: $2.46875 \\times \\log_{10} 2 \\approx 0,74317 \\approx 0,7432\\text{ [Hart]}$."
  },
  "ch2-q-8": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo `Chương 2.pdf` tr.33 và , kênh không nhớ có xác suất chuyển $p(b_j/a_i)$ không phụ thuộc các dấu đã phát trước đó."
  },
  "ch2-q-9": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(b_1) = \\frac{5}{8}\\cdot\\frac{7}{8} + \\frac{3}{8}\\cdot\\frac{1}{8} = \\frac{38}{64} = \\frac{19}{32} \\implies I(a_1 b_1) = \\ln\\frac{7/8}{19/32} = \\ln\\frac{28}{19} \\approx 0,38777 \\approx 0,3878\\text{ [Nat]}$."
  },
  "ch2-q-10": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$H(A) = 2.4375\\text{ Bit/tin}$; $H(A)_{\\max} = \\log_2 7 \\approx 2.807355\\text{ Bit/tin} \\implies \\mu_1 = 2.4375 / 2.807355 \\approx 86,83\\%$."
  },
  "ch2-q-11": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(b_1) = \\frac{7}{15}\\cdot\\frac{11}{12} + \\frac{8}{15}\\cdot\\frac{1}{12} = \\frac{85}{180}$; $p(a_1/b_1) = \\frac{77}{85} \\implies I(a_1/b_1) = -\\ln\\frac{77}{85} \\approx 0,09885 \\approx 0,0988\\text{ [Nat]}$."
  },
  "ch2-q-12": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(b_2) = \\frac{1}{4}\\cdot\\frac{1}{12} + \\frac{3}{4}\\cdot\\frac{11}{12} = \\frac{34}{48}$; $p(a_1/b_2) = \\frac{1}{34} \\implies I(a_1/b_2) = \\ln 34 \\approx 3,52636 \\approx 3,5264\\text{ [Nat]}$."
  },
  "ch2-q-13": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(b_1) = \\frac{1}{3}\\cdot\\frac{5}{6} + \\frac{2}{3}\\cdot\\frac{1}{6} = \\frac{7}{18}$; $p(a_1/b_1) = 5/7$, $p(a_2/b_1) = 2/7 \\implies H(A/b_1) = -(5/7\\log_2(5/7) + 2/7\\log_2(2/7)) \\approx 0,86312 \\approx 0,8631\\text{ [Bit]}$."
  },
  "ch2-q-14": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$P(\\text{hỏng}) = 0.5(0.04) + 0.2(0.05) + 0.3(0.02) = 0.036 \\implies I = -\\ln(0.036) \\approx 3,32424 \\approx 3,3242\\text{ [Nat]}$."
  },
  "ch2-q-15": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(a_2)=7/15$; $p(b_1)=\\frac{8}{15}\\cdot\\frac{5}{6}+\\frac{7}{15}\\cdot\\frac{1}{6}=\\frac{47}{90}$; $p(a_2/b_1)=\\frac{7}{47} \\implies I(a_2/b_1) = \\ln\\frac{47}{7} \\approx 1,90424\\text{ [Nat]}$."
  },
  "ch2-q-16": {
    "sourceRef": "Chương 2.pdf tr.13",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo `Chương 2.pdf` tr.13, `lý thuyết môn học` Câu 25, $H(X)$ là độ bất định (hiểu biết) *tiên nghiệm* trung bình trước khi nhận tin, còn $I(X)$ là hiểu biết *hậu nghiệm* trung bình sau khi nhận tin."
  },
  "ch2-q-17": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p = 4/52 = 1/13 \\implies I = -\\log_{10}(1/13) = \\log_{10} 13 \\approx 1,11394 \\approx 1,114\\text{ [Hart]}$."
  },
  "ch2-q-18": {
    "sourceRef": "Chương 2.pdf tr.23, 27",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo `Chương 2.pdf` tr.23 & 27, khi đứt kênh, việc thu $B$ không cung cấp thông tin gì về $A$ nên $H(A/B) = H(A)$ và $I(AB) = H(A) - H(A/B) = 0$."
  },
  "ch2-q-19": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(a_1) = 5/7$, $p(b_2) = \\frac{5}{7}\\cdot\\frac{2}{15}+\\frac{2}{7}\\cdot\\frac{13}{15}=\\frac{36}{105}=\\frac{12}{35} \\implies I(a_2 b_2) = \\log_2\\frac{13/15}{12/35}=\\log_2\\frac{91}{36} \\approx 1,33787\\text{ [Bit]}$."
  },
  "ch2-q-20": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(a_2) = 3/8$, $p(b_2) = \\frac{5}{8}\\cdot\\frac{1}{8}+\\frac{3}{8}\\cdot\\frac{7}{8}=\\frac{26}{64}=\\frac{13}{32} \\implies I(a_2 b_2) = \\ln\\frac{7/8}{13/32} = \\ln\\frac{28}{13} \\approx 0,767255\\text{ [Nat]}$ (đề gốc cắt cụt thành `0,7672 [Nat]`)."
  },
  "ch2-q-21": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(b_1)=\\frac{1}{5}\\cdot\\frac{6}{7}+\\frac{4}{5}\\cdot\\frac{1}{7}=\\frac{10}{35}=\\frac{2}{7}$; $p(a_1/b_1)=\\frac{6/35}{10/35}=\\frac{3}{5} \\implies I(a_1/b_1) = -\\log_2(0.6) \\approx 0,736966\\text{ [Bit]}$ (đề gốc cắt cụt thành `0,736965 [Bit]`)."
  },
  "ch2-q-22": {
    "sourceRef": "Chương 2.pdf tr.37",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo `Chương 2.pdf` tr.37, nếu khả năng phát tin của nguồn $H'(A)$ nhỏ hơn thông lượng kênh $C'$ ($H'(A) < C'$) thì luôn tìm được phép mã hóa/giải mã tin cậy."
  },
  "ch2-q-23": {
    "sourceRef": "Chương 2.pdf tr.42",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo `Chương 2.pdf` tr.42, Entropie vi phân $h(s)$ hữu hạn, có thể âm/dương/0 và thay đổi khi đổi thang đo tỷ lệ."
  },
  "ch2-q-24": {
    "sourceRef": "Chương 2.pdf tr.49",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo `Chương 2.pdf` tr.49, $\\lim_{F\\to\\infty} F\\log_2\\left(1 + \\frac{p_s}{F N_0}\\right) = \\frac{1}{\\ln 2}\\frac{p_s}{N_0} \\approx 1.443\\frac{p_s}{N_0}$."
  },
  "ch2-q-25": {
    "sourceRef": "Chương 2.pdf tr.49",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Áp dụng `(2.29)`: $C' = 2000 \\cdot \\log_2(1 + 7) = 2000 \\times 3 = 6000\\text{ bps}$."
  },
  "ch2-q-26": {
    "sourceRef": "Chương 2.pdf tr.50",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Áp dụng `(2.30)`: $C' = \\frac{1}{2} \\cdot 4000 \\cdot \\log_2(1 + 3) = 2000 \\times 2 = 4000\\text{ bps}$."
  },
  "ch2-q-27": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$H(B/A) = -\\left(\\frac{7}{8}\\log_2\\frac{7}{8} + \\frac{1}{8}\\log_2\\frac{1}{8}\\right) \\approx 0.543564\\text{ [Bit/dấu]} \\implies C' = 2048 \\times (1 - 0.543564) \\approx 934.78\\text{ Kbps}$."
  },
  "ch2-q-28": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$I(x) = -\\log_{10}(1/256) = \\log_{10} 256 \\approx 2.40824\\text{ [Hart]}$."
  },
  "ch2-q-29": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$H(A) = \\frac{1}{2}(1) + \\frac{1}{4}(2) + 3\\cdot\\frac{1}{16}(4) + 4\\cdot\\frac{1}{64}(6) = 0.5 + 0.5 + 0.75 + 0.375 = 2.125\\text{ [Bit/tin]}$."
  },
  "ch2-q-30": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$H(A) = \\frac{1}{2}(1) + 2\\cdot\\frac{1}{8}(3) + 4\\cdot\\frac{1}{16}(4) = 0.5 + 0.75 + 1.0 = 2.25\\text{ [Bit/tin]}$; $H(A)_{\\max} = \\log_2 7 \\approx 2.807355 \\implies \\mu_1 = \\frac{2.25}{2.807355}\\times 100\\% \\approx 80.15\\%$."
  },
  "ch2-q-31": {
    "sourceRef": "Ôn tập theo Slide Chương 2.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$p(a_2) = 7/10$, $p(b_2) = \\frac{3}{10}\\cdot\\frac{1}{9} + \\frac{7}{10}\\cdot\\frac{8}{9} = \\frac{59}{90}$, $p(a_1/b_2) = \\frac{3/90}{59/90} = \\frac{3}{59} \\implies I(a_1/b_2) = \\ln\\frac{59}{3} \\approx 2.97893 \\approx 2.9789\\text{ [Nat]}$."
  },
  "ch2-q-32": {
    "sourceRef": "Chương 2.pdf tr.35",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo `Chương 2.pdf` tr.35, $T_k < T_n$ là kênh nén tin, tham số quan trọng bậc nhất của nguồn tin là Entropie của nguồn."
  }
};

export const chapter2ExamQuizzes: QuizQuestion[] = [
  {
    "id": "ch2-exam-1",
    "type": "mcq",
    "topic": "Kênh BSC & Lượng thông tin tương hỗ",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i);\\, i = 1,2\\}$, $B = \\{b_j, p(b_j);\\, j = 1,2\\}$. Cho biết $p(a_1) = 1/4$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $7/8$. Tính lượng thông tin tương hỗ $I(a_2 b_2)$.",
    "options": [
      "0,107645 [Hart]",
      "0,137542 [Hart]",
      "0,140735 [Hart]",
      "0,104735 [Hart]"
    ],
    "correctIndex": 3,
    "explanation": "Ta có $p(a_2) = 3/4$, $p(b_2/a_2) = 7/8$, $p(b_2/a_1) = 1/8$, nên $p(b_2) = \\frac{1}{4}\\cdot\\frac{1}{8} + \\frac{3}{4}\\cdot\\frac{7}{8} = \\frac{22}{32} = \\frac{11}{16}$. Vậy $I(a_2 b_2) = \\log_{10}\\frac{p(b_2/a_2)}{p(b_2)} = \\log_{10}\\frac{7/8}{11/16} = \\log_{10}\\frac{14}{11} \\approx 0.104735$ [Hart].",
    "sourceRef": "Đề thi mẫu — Câu 2",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-2",
    "type": "mcq",
    "topic": "Kênh BSC & Entropie có điều kiện",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i);\\, i = 1,2\\}$, $B = \\{b_j, p(b_j);\\, j = 1,2\\}$. Cho biết $p(a_2) = 5/8$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $12/13$. Tìm lượng thông tin có điều kiện $H(B/A)$.",
    "options": [
      "0,22721 [Nat].",
      "0,27612 [Nat].",
      "0,27232 [Nat].",
      "0,27112 [Nat]."
    ],
    "correctIndex": 3,
    "explanation": "Với kênh nhị phân đối xứng có $q = 12/13$, $p_s = 1/13$: $H(B/A) = -\\left(\\frac{12}{13}\\ln\\frac{12}{13} + \\frac{1}{13}\\ln\\frac{1}{13}\\right) \\approx 0.27119$ [Nat].",
    "sourceRef": "Đề thi mẫu — Câu 5",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-3",
    "type": "mcq",
    "topic": "Lượng thông tin tổn hao",
    "prompt": "Giả thiết phía phát phát đi bản tin $a$, phía thu thu được bản tin $b$. Lượng thông tin truyền qua kênh truyền được xác định theo biểu thức như sau: $I(ab) = I(a) - I(a/b)$. Bạn hiểu như thế nào về $I(a/b)$?",
    "options": [
      "Là lượng thông tin hậu nghiệm về $b$ khi biết $a$.",
      "Có giá trị bằng 1 khi kênh truyền không có nhiễu.",
      "Có giá trị bằng 0 khi kênh đứt.",
      "Là lượng thông tin tổn hao do nhiễu."
    ],
    "correctIndex": 3,
    "explanation": "$I(a/b) = -\\log p(a/b)$ là lượng thông tin tổn hao do nhiễu (độ bất định còn lại về $a$ khi đã thu được $b$). Khi kênh không nhiễu thì $I(a/b)=0$; khi kênh đứt thì $I(a/b)=I(a)$.",
    "sourceRef": "Đề thi mẫu — Câu 12",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-4",
    "type": "mcq",
    "topic": "Entropie nguồn rời rạc",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$A = \\begin{pmatrix} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 & a_8 \\\\ \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{pmatrix}$$\nTìm entropie của nguồn trên.",
    "options": [
      "0,7432 [Hart].",
      "0,7332 [Hart].",
      "0,4763 [Hart].",
      "0,7422 [Hart]."
    ],
    "correctIndex": 0,
    "explanation": "$H(A) = -\\sum p(a_i)\\log_{10} p(a_i) = H_{\\text{Bit}}(A) \\cdot \\log_{10} 2 = \\frac{79}{32} \\cdot \\log_{10} 2 \\approx 0.7432$ [Hart].",
    "sourceRef": "Đề thi mẫu — Câu 13",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-5",
    "type": "mcq",
    "topic": "Kênh rời rạc không nhớ",
    "prompt": "Cho kênh truyền có xác suất chuyển $p(b_j/a_i)$, với giả thiết phía phát phát tin $a_i$ phía thu thu được tin $b_j$. Hãy định nghĩa kênh truyền tin rời rạc không nhớ?",
    "options": [
      "Là kênh có xác suất chuyển phụ thuộc vào dấu đứng trước.",
      "Là kênh có xác suất chuyển phụ thuộc vào thời gian.",
      "Là kênh có xác suất chuyển không phụ thuộc vào dấu đứng trước.",
      "Là kênh có xác suất chuyển không phụ thuộc vào thời gian."
    ],
    "correctIndex": 2,
    "explanation": "Kênh rời rạc không nhớ có xác suất chuyển $p(b_j/a_i)$ chỉ phụ thuộc vào dấu đang xét, không phụ thuộc vào các dấu phát/thu trước đó. (Không phụ thuộc thời gian là kênh *đồng nhất*).",
    "sourceRef": "Đề thi mẫu — Câu 15; Đề thi K17 — Câu 14; Đề thi (29.jpg) — Câu 29",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi K17",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-6",
    "type": "mcq",
    "topic": "Kênh BSC & Lượng thông tin tương hỗ",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i);\\, i = 1,2\\}$, $B = \\{b_j, p(b_j);\\, j = 1,2\\}$. Cho biết $p(a_1) = \\frac{5}{8}$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $7/8$. Tính lượng thông tin tương hỗ $I(a_1 b_1)$.",
    "options": [
      "0,3578 [Nat]",
      "0,3788 [Nat]",
      "0,3868 [Nat]",
      "0,3878 [Nat]"
    ],
    "correctIndex": 3,
    "explanation": "Ta có $p(b_1) = \\frac{5}{8}\\cdot\\frac{7}{8} + \\frac{3}{8}\\cdot\\frac{1}{8} = \\frac{38}{64} = \\frac{19}{32}$. Do đó $I(a_1 b_1) = \\ln\\frac{p(b_1/a_1)}{p(b_1)} = \\ln\\frac{7/8}{19/32} = \\ln\\frac{28}{19} \\approx 0.3878$ [Nat].",
    "sourceRef": "Đề thi mẫu — Câu 16",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-7",
    "type": "mcq",
    "topic": "Hệ số nén tin",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$A = \\begin{pmatrix} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 \\\\ \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{32} \\end{pmatrix}$$\nTìm hệ số nén tin $\\mu_1$ của nguồn rời rạc trên.",
    "options": [
      "83,07%",
      "88,61%",
      "86,83%",
      "86,03%"
    ],
    "correctIndex": 2,
    "explanation": "$H(A) = \\frac{39}{16} = 2,4375$ [Bit], $H_{\\max} = \\log_2 7 \\approx 2,80735$ [Bit]. Hệ số nén tin $\\mu_1 = \\frac{H(A)}{H_{\\max}} \\approx 86.83\\%$.",
    "sourceRef": "Đề thi mẫu — Câu 18",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-8",
    "type": "mcq",
    "topic": "Kênh BSC & Lượng tin có điều kiện",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i);\\, i = 1,2\\}$, $B = \\{b_j, p(b_j);\\, j = 1,2\\}$. Cho biết $p(a_1) = 7/15$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $11/12$. Tìm lượng thông tin có điều kiện $I(a_1/b_1)$.",
    "options": [
      "0,0978 [Nat]",
      "0,0988 [Nat]",
      "0,1788 [Nat]",
      "0,0898 [Nat]"
    ],
    "correctIndex": 1,
    "explanation": "$p(b_1) = \\frac{7}{15}\\cdot\\frac{11}{12} + \\frac{8}{15}\\cdot\\frac{1}{12} = \\frac{85}{180} = \\frac{17}{36}$, $p(a_1/b_1) = \\frac{77}{85}$. Vậy $I(a_1/b_1) = -\\ln\\frac{77}{85} \\approx 0.0988$ [Nat].",
    "sourceRef": "Đề thi mẫu — Câu 19",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-9",
    "type": "mcq",
    "topic": "Kênh BSC & Lượng tin có điều kiện",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i);\\, i = 1,2\\}$, $B = \\{b_j, p(b_j);\\, j = 1,2\\}$. Cho biết $p(a_1) = 1/4$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $11/12$. Tính lượng thông tin có điều kiện $I(a_1/b_2)$.",
    "options": [
      "3,5234 [Nat]",
      "3,5264 [Nat]",
      "3,5424 [Nat]",
      "3,6254 [Nat]"
    ],
    "correctIndex": 1,
    "explanation": "$p(b_2) = \\frac{1}{4}\\cdot\\frac{1}{12} + \\frac{3}{4}\\cdot\\frac{11}{12} = \\frac{34}{48} = \\frac{17}{24}$, $p(a_1/b_2) = \\frac{1}{34}$. Vậy $I(a_1/b_2) = \\ln 34 \\approx 3.5264$ [Nat].",
    "sourceRef": "Đề thi mẫu — Câu 21; Đề thi (9.jpg) — Câu 9",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-10",
    "type": "mcq",
    "topic": "Kênh BSC & Entropie có điều kiện",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i);\\, i = 1,2\\}$, $B = \\{b_j, p(b_j);\\, j = 1,2\\}$. Cho biết $p(a_1) = 1/3$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $5/6$. Tìm lượng thông tin tổn hao trung bình của mỗi tin $a_i$ khi phía thu nhận được tin $b_1$.",
    "options": [
      "0,8473 [Bit].",
      "0,8564 [Bit].",
      "0,8631 [Bit].",
      "0,8325 [Bit]."
    ],
    "correctIndex": 2,
    "explanation": "$p(b_1) = \\frac{1}{3}\\cdot\\frac{5}{6} + \\frac{2}{3}\\cdot\\frac{1}{6} = \\frac{7}{18}$. Ta có $p(a_1/b_1) = \\frac{5}{7}$, $p(a_2/b_1) = \\frac{2}{7}$, nên $H(A/b_1) = -\\left(\\frac{5}{7}\\log_2\\frac{5}{7} + \\frac{2}{7}\\log_2\\frac{2}{7}\\right) \\approx 0.8631$ [Bit].",
    "sourceRef": "Đề thi mẫu — Câu 23",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-11",
    "type": "mcq",
    "topic": "Lượng thông tin riêng",
    "prompt": "Một hộp linh kiện điện tử chứa các vi mạch (IC) cùng loại, trong đó 50% là do Trung Quốc sản xuất, 20% do Nhật Bản sản xuất, 30% do Mỹ sản xuất. Biết tỷ lệ IC hỏng của Trung Quốc là 4%, của Nhật Bản là 5%, của Mỹ là 2%. Lấy ngẫu nhiên 1 IC để lắp mạch, tìm lượng thông tin về biến cố lấy phải IC hỏng.",
    "options": [
      "3,4326 [Nat]",
      "3,3232 [Nat]",
      "3,3242 [Nat]",
      "3,2343 [Nat]"
    ],
    "correctIndex": 2,
    "explanation": "Theo công thức xác suất đầy đủ: $p(\\text{hỏng}) = 0{,}5\\cdot 0{,}04 + 0{,}2\\cdot 0{,}05 + 0{,}3\\cdot 0{,}02 = 0{,}036$. Do đó $I(\\text{hỏng}) = -\\ln(0{,}036) \\approx 3.3242$ [Nat].",
    "sourceRef": "Đề thi mẫu — Câu 25",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-12",
    "type": "mcq",
    "topic": "Kênh BSC & Lượng tin có điều kiện",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i);\\, i = 1,2\\}$, $B = \\{b_j, p(b_j);\\, j = 1,2\\}$. Cho biết $p(a_1) = \\frac{8}{15}$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $5/6$. Tính lượng thông tin có điều kiện $I(a_2/b_1)$.",
    "options": [
      "1,90424 [Nat]",
      "1,92204 [Nat]",
      "1,92042 [Nat]",
      "1,94024 [Nat]"
    ],
    "correctIndex": 0,
    "explanation": "$p(a_2) = 7/15$, $p(b_1) = \\frac{8}{15}\\cdot\\frac{5}{6} + \\frac{7}{15}\\cdot\\frac{1}{6} = \\frac{47}{90}$, $p(a_2/b_1) = \\frac{7}{47}$. Do đó $I(a_2/b_1) = -\\ln\\frac{7}{47} = \\ln\\frac{47}{7} \\approx 1.90424$ [Nat].",
    "sourceRef": "Đề thi mẫu — Câu 26; Đề thi (16.jpg) — Câu 16",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-13",
    "type": "mcq",
    "topic": "Mã hóa thống kê tối ưu",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu cho một nguồn rời rạc $A = \\{a_i, p(a_i);\\, i = 1 \\div 9\\}$. Cho biết:\n$$p(a_1) = 0{,}25;\\; p(a_2) = 0{,}125;\\; p(a_3) = 0{,}125$$\n$$p(a_4) = 0{,}125;\\; p(a_5) = 0{,}0625;\\; p(a_6) = 0{,}03125;\\; p(a_7) = 0{,}015625$$\nTìm xác suất của các tin còn lại để phép mã hóa có tính kinh tế cao nhất.",
    "options": [
      "$p(a_i) = 0{,}0625$ và $p(a_j) = 0{,}079425$",
      "$p(a_i) = 0{,}125$ và $p(a_j) = 0{,}06215$",
      "$p(a_i) = 0{,}03125$ và $p(a_j) = 0{,}014275$",
      "$p(a_i) = 0{,}25$ và $p(a_j) = 0{,}015625$"
    ],
    "correctIndex": 3,
    "explanation": "Tổng 7 xác suất đã cho là $0{,}25 + 3\\cdot 0{,}125 + 0{,}0625 + 0{,}03125 + 0{,}015625 = 0{,}734375$, nên tổng 2 xác suất còn lại bằng $1 - 0{,}734375 = 0{,}265625$. Duy nhất phương án D có tổng $0{,}25 + 0{,}015625 = 0{,}265625$ và cả hai đều có dạng $2^{-n_i}$ ($2^{-2}$ và $2^{-6}$).",
    "sourceRef": "Đề thi mẫu — Câu 28",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-14",
    "type": "mcq",
    "topic": "Entropie nguồn rời rạc",
    "prompt": "Tìm đáp án SAI: Khi nói đến nguồn rời rạc, ta nghĩ ngay về Entropie. Vì:",
    "options": [
      "Entropie cho ta hiểu biết tiên nghiệm về mỗi tin của nguồn.",
      "Entropie thể hiện bản chất thống kê của nguồn.",
      "Entropie cho biết lượng thông tin chứa đựng trong nguồn",
      "Cả ba phương án trên."
    ],
    "correctIndex": 2,
    "explanation": "Entropie $H(A)$ cho ta hiểu biết *tiên nghiệm* trung bình về mỗi tin và thể hiện bản chất thống kê của nguồn; nó đặc trưng cho độ bất định trung bình trước khi nhận tin chứ không đồng nhất hoàn toàn với lượng thông tin thực tế nhận được.",
    "sourceRef": "Đề thi mẫu — Câu 31",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-15",
    "type": "mcq",
    "topic": "Thông tin và độ bất định",
    "prompt": "Thông tin và độ bất định có mối quan hệ nào sau đây?",
    "options": [
      "Thông tin càng lớn khi độ bất định càng nhỏ.",
      "Thông tin càng lớn khi độ bất định trước khi nhận tin càng lớn.",
      "Thông tin càng lớn khi độ bất định càng lớn.",
      "Thông tin là sự thủ tiêu của độ bất định."
    ],
    "correctIndex": 1,
    "explanation": "Theo định nghĩa, lượng thông tin bằng độ bất định *trước* khi nhận tin trừ độ bất định *sau* khi nhận tin; do đó thông tin càng lớn khi độ bất định trước khi nhận tin càng lớn.",
    "sourceRef": "Đề thi mẫu — Câu 34; Đề thi (25.jpg) — Câu 25",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-16",
    "type": "mcq",
    "topic": "Lượng thông tin riêng",
    "prompt": "Một bộ tú lơ khơ gồm 52 quân bài. A rút ra một quân bài. Tìm lượng thông tin chứa trong biến cố A rút được quân Ách. Giả thiết việc rút quân bài là hoàn toàn ngẫu nhiên.",
    "options": [
      "1,114 [Hart]",
      "1,443 [Hart]",
      "1,134 [Hart]",
      "1,434 [Hart]"
    ],
    "correctIndex": 0,
    "explanation": "Có 4 quân Ách trong 52 quân bài nên $p = \\frac{4}{52} = \\frac{1}{13}$. Lượng thông tin: $I = -\\log_{10}(1/13) = \\log_{10} 13 \\approx 1.114$ [Hart].",
    "sourceRef": "Đề thi mẫu — Câu 35",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-17",
    "type": "mcq",
    "topic": "Mã hóa thống kê tối ưu",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu. Tìm độ dài trung bình của từ mã khi mã hóa cho các tin của nguồn rời rạc được cho như sau:\n$$A = \\begin{pmatrix} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 & a_8 & a_9 \\\\ \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{128} & \\frac{1}{128} \\end{pmatrix}$$",
    "options": [
      "2,109 (Dấu)",
      "1,039 (Dấu)",
      "2,139 (Dấu)",
      "1,019 (Dấu)"
    ],
    "correctIndex": 0,
    "explanation": "Mọi xác suất đều có dạng $2^{-n_i}$ nên mã hóa tối ưu đạt $L_{\\text{tb}} = H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 3\\cdot\\frac{1}{16}\\cdot 4 + \\frac{1}{32}\\cdot 5 + \\frac{1}{64}\\cdot 6 + 2\\cdot\\frac{1}{128}\\cdot 7 = \\frac{135}{64} \\approx 2.109$ (Dấu).",
    "sourceRef": "Đề thi mẫu — Câu 36; Đề thi K17 — Câu 31",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-18",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện trên kênh nhị phân đối xứng",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tính lượng thông tin có điều kiện $I(a_2/b_2)$.",
    "options": [
      "0,122 Bit",
      "0,142 Bit",
      "0,152 Bit",
      "0,132 Bit"
    ],
    "correctIndex": 2,
    "explanation": "Ta có $p(a_2) = 1 - 0{,}25 = 0{,}75$, $p(b_2/a_2) = 0{,}75$ và $p(b_2/a_1) = 0{,}25$. Suy ra $p(b_2) = p(a_1)p(b_2/a_1) + p(a_2)p(b_2/a_2) = 0{,}25 \\cdot 0{,}25 + 0{,}75 \\cdot 0{,}75 = 0{,}625$. Xác suất hậu nghiệm $p(a_2/b_2) = \\frac{0{,}75 \\cdot 0{,}75}{0{,}625} = 0{,}9$. Do đó $I(a_2/b_2) = -\\log_2(0{,}9) \\approx 0{,}152\\text{ Bit}$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 1; Đề cương K16 (Đề 5) — Câu 16; Thi giữa kì (13.png) — Câu 21; Giữa kì 2024 L06 — Câu 15",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-19",
    "type": "mcq",
    "topic": "Thông lượng kênh nhị phân đối xứng",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra là $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Cho biết tốc độ truyền tin qua kênh là $2{,}048\\text{ Mbps}$. Tìm thông lượng của kênh.",
    "options": [
      "386,488 Kbps",
      "386,498 Kbps",
      "386,468 Kbps",
      "386,478 Kbps"
    ],
    "correctIndex": 1,
    "explanation": "Với kênh nhị phân đối xứng có xác suất thu đúng $p = 0{,}75$ và sai $q = 0{,}25$, entropy nhiễu là $H(B/A) = -(0{,}75\\log_2 0{,}75 + 0{,}25\\log_2 0{,}25) \\approx 0{,}81128\\text{ Bit/dấu}$. Khả năng thông qua trên mỗi dấu là $C_0 = 1 - H(B/A) \\approx 0{,}18872\\text{ Bit/dấu}$. Thông lượng kênh là $C = 2048 \\cdot 0{,}18872 \\approx 386{,}498\\text{ Kbps}$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 7; Đề cương K16 (Đề 5) — Câu 24; Thi giữa kì (11.png) — Câu 18; Giữa kì 2024 L06 — Câu 37",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-20",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện trên kênh nhị phân đối xứng",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra là $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tìm lượng thông tin có điều kiện $I(a_1/b_2)$.",
    "options": [
      "3,32192 Bit",
      "3,32172 Bit",
      "3,32162 Bit",
      "3,32182 Bit"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $p(a_2) = 0{,}75$, $p(b_2) = 0{,}25 \\cdot 0{,}25 + 0{,}75 \\cdot 0{,}75 = 0{,}625$. Suy ra $p(a_1/b_2) = \\frac{p(a_1)p(b_2/a_1)}{p(b_2)} = \\frac{0{,}25 \\cdot 0{,}25}{0{,}625} = 0{,}1$. Do đó $I(a_1/b_2) = -\\log_2(0{,}1) = \\log_2(10) \\approx 3{,}321928\\text{ Bit}$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 9; Đề cương K16 (Đề 5) — Câu 21; Thi giữa kì (10.png, 11.png) — Câu 17; Giữa kì 2024 L06 — Câu 19",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-21",
    "type": "mcq",
    "topic": "Entropy của nguồn rời rạc",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$A = \\left(\\begin{array}{ccccccccc} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 & a_8 & a_9 \\\\ \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} \\end{array}\\right)$$\nTìm lượng thông tin riêng trung bình chứa trong mỗi tin của nguồn.",
    "options": [
      "2,115 Bit",
      "2,105 Bit",
      "2,135 Bit",
      "2,125 Bit"
    ],
    "correctIndex": 3,
    "explanation": "Tính lượng thông tin riêng trung bình (Entropy): $H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 3\\cdot\\frac{1}{16}\\cdot 4 + 4\\cdot\\frac{1}{64}\\cdot 6 = 0{,}5 + 0{,}5 + 0{,}75 + 0{,}375 = 2{,}125\\text{ Bit}$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 10; Đề cương K16 (Đề 5) — Câu 14; Thi giữa kì (6.png, 7.png) — Câu 11",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-22",
    "type": "mcq",
    "topic": "Entropy có điều kiện H(B/A)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra là $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tìm lượng thông tin có điều kiện $H(B/A)$.",
    "options": [
      "0,81137 Bit",
      "0,81127 Bit",
      "0,81117 Bit",
      "0,81107 Bit"
    ],
    "correctIndex": 1,
    "explanation": "Vì kênh đối xứng, với mỗi tin phát $a_i$, phân bố xác suất điều kiện đầu ra là $(0{,}75; 0{,}25)$, nên $H(B/A) = -(0{,}75\\log_2 0{,}75 + 0{,}25\\log_2 0{,}25) \\approx 0{,}811278\\text{ Bit}$ (làm tròn theo đề là $0{,}81127\\text{ Bit}$).",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 13; Đề cương K16 (Đề 5) — Câu 28; Thi giữa kì (5.png) — Câu 8; Giữa kì 2024 L06 — Câu 6",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-23",
    "type": "mcq",
    "topic": "Entropy tổn hao riêng phần H(A/b1)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra là $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tìm lượng thông tin tổn hao trung bình của mỗi tin $a_i$ khi phía thu nhận được tin $b_1$.",
    "options": [
      "0,30122 Hart",
      "0,30102 Hart",
      "0,30112 Hart",
      "0,30132 Hart"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(b_1) = 0{,}25 \\cdot 0{,}75 + 0{,}75 \\cdot 0{,}25 = 0{,}375$. Suy ra $p(a_1/b_1) = \\frac{0{,}25 \\cdot 0{,}75}{0{,}375} = 0{,}5$ và $p(a_2/b_1) = 0{,}5$. Vậy $H(A/b_1) = -(0{,}5\\lg 0{,}5 + 0{,}5\\lg 0{,}5) = \\lg 2 \\approx 0{,}30103\\text{ Hart}$ (đáp án ghi $0{,}30102\\text{ Hart}$).",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 16; Đề cương K16 (Đề 5) — Câu 12; Thi giữa kì (12.png) — Câu 20; Giữa kì 2024 L06 — Câu 32",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-24",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện (đơn vị Hart)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra là $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tìm lượng thông tin có điều kiện $I(a_1/b_1)$.",
    "options": [
      "0,30202 Hart",
      "0,30302 Hart",
      "0,30002 Hart",
      "0,30102 Hart"
    ],
    "correctIndex": 3,
    "explanation": "Với $p(b_1) = 0{,}375$ và $p(a_1/b_1) = \\frac{0{,}25 \\cdot 0{,}75}{0{,}375} = 0{,}5$, ta tính được $I(a_1/b_1) = -\\lg(0{,}5) = \\lg 2 \\approx 0{,}30103\\text{ Hart}$ (đáp án ghi $0{,}30102\\text{ Hart}$).",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 17; Đề cương K16 (Đề 5) — Câu 2; Thi giữa kì (18.png) — Câu 30; Giữa kì 2024 L06 — Câu 24",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-25",
    "type": "mcq",
    "topic": "Tham số đặc trưng của nguồn tin",
    "prompt": "Tham số nào được xem là quan trọng bậc nhất đối với nguồn tin?",
    "options": [
      "Tốc độ phát tin của nguồn.",
      "Khả năng phát tin của nguồn.",
      "Entropie của nguồn.",
      "Độ dư của nguồn."
    ],
    "correctIndex": 2,
    "explanation": "Entropy của nguồn $H(A)$ đặc trưng cho lượng thông tin trung bình chứa trong mỗi tin (độ bất định trung bình của nguồn) và là cơ sở để tính các tham số khác như tốc độ lập tin hay độ dư của nguồn.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 19; Đề cương K16 (Đề 5) — Câu 27; Thi giữa kì (17.png) — Câu 28; Giữa kì 2024 L06 — Câu 31; Đề cuối kì 2021-2022 — Câu 11",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-26",
    "type": "mcq",
    "topic": "So sánh lượng thông tin riêng trung bình I(X) và Entropy H(X)",
    "prompt": "Lượng thông tin riêng trung bình $I(X)$ khác với Entropy $H(X)$ ở điểm nào sau đây?",
    "options": [
      "Biểu thức tính khác nhau.",
      "$I(X)$ cho ta hiểu biết tiên nghiệm một cách trung bình về mỗi tin của nguồn, $H(X)$ cho ta những hiểu biết hậu nghiệm một cách trung bình về mỗi tin của nguồn.",
      "$I(X)$ cho ta hiểu biết hậu nghiệm một cách trung bình về mỗi tin của nguồn, $H(X)$ cho ta những hiểu biết tiên nghiệm một cách trung bình về mỗi tin của nguồn.",
      "Cả 3 phương án trên."
    ],
    "correctIndex": 2,
    "explanation": "Về mặt toán học $I(X)$ và $H(X)$ cùng chung biểu thức $-\\sum p(x_i)\\log p(x_i)$, nhưng khác nhau về ý nghĩa thời điểm quan sát: $H(X)$ phản ánh độ bất định trung bình tiên nghiệm (trước khi nhận tin), còn $I(X)$ phản ánh lượng thông tin thu được hậu nghiệm (sau khi nhận tin).",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 25; Thi giữa kì (16.png) — Câu 26; Giữa kì 2024 L06 — Câu 11",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-27",
    "type": "mcq",
    "topic": "Lượng thông tin riêng khi gieo xúc xắc",
    "prompt": "Khi gieo một quân xúc xắc hình lập phương, với giả thiết việc nhận được một mặt nào đó khi gieo là hoàn toàn ngẫu nhiên. Hãy tìm lượng thông tin chứa trong biến cố nhận được mặt \"TỨ\".",
    "options": [
      "$\\ln 5\\text{ [Nat]}$",
      "$\\lg 6\\text{ [Hart]}$",
      "$\\log_2 4\\text{ [Bit]}$",
      "$\\log_2 3\\text{ [Bit]}$"
    ],
    "correctIndex": 1,
    "explanation": "Xúc xắc lập phương có 6 mặt đồng xác suất nên $p(\\text{Tứ}) = \\frac{1}{6}$. Lượng thông tin riêng là $I = -\\log_a\\left(\\frac{1}{6}\\right) = \\log_a 6$. Với cơ số $a = 10$ ta được $\\lg 6\\text{ [Hart]}$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 26; Đề cương K16 (Đề 5) — Câu 8; Đề thi K16 — Câu 23; Thi giữa kì (1.png) — Câu 1; Giữa kì 2024 L06 — Câu 33; Đề cuối kì 2021-2022 — Câu 19",
    "examTags": [
      "Đề cương K16",
      "Đề thi K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-28",
    "type": "mcq",
    "topic": "Lượng thông tin tương hỗ I(a1, b1)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra là $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tìm lượng thông tin tương hỗ $I(a_1 b_1)$.",
    "options": [
      "0,30002 Hart",
      "0,30202 Hart",
      "0,30302 Hart",
      "0,30102 Hart"
    ],
    "correctIndex": 3,
    "explanation": "Ta có $p(b_1) = 0{,}25\\cdot 0{,}75 + 0{,}75\\cdot 0{,}25 = 0{,}375$ và $p(b_1/a_1) = 0{,}75$. Do đó $I(a_1 b_1) = \\lg\\frac{p(b_1/a_1)}{p(b_1)} = \\lg\\frac{0{,}75}{0{,}375} = \\lg 2 \\approx 0{,}30103\\text{ Hart}$ (đáp án ghi $0{,}30102\\text{ Hart}$).",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 27; Đề cương K16 (Đề 5) — Câu 6; Thi giữa kì (2.png, 3.png) — Câu 4; Giữa kì 2024 L06 — Câu 2",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-29",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện I(a2/b1)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra là $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tìm lượng thông tin có điều kiện $I(a_2/b_1)$.",
    "options": [
      "0,30102 Hart",
      "0,20102 Hart",
      "0,40102 Hart",
      "0,10102 Hart"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $p(a_2) = 0{,}75$, $p(b_1/a_2) = 0{,}25$, $p(b_1) = 0{,}375$. Suy ra $p(a_2/b_1) = \\frac{0{,}75\\cdot 0{,}25}{0{,}375} = 0{,}5$. Do đó $I(a_2/b_1) = -\\lg(0{,}5) = \\lg 2 \\approx 0{,}30103\\text{ Hart}$ (đáp án ghi $0{,}30102\\text{ Hart}$).",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 28; Đề cương K16 (Đề 5) — Câu 9; Thi giữa kì (2.png) — Câu 3; Giữa kì 2024 L06 — Câu 1",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-30",
    "type": "mcq",
    "topic": "Cơ sở định nghĩa lượng thông tin",
    "prompt": "Khái niệm về lượng thông tin được định nghĩa dựa trên yếu tố nào?",
    "options": [
      "Năng lượng của tín hiệu mang tin.",
      "Ý nghĩa của tin.",
      "Năng lượng của tín hiệu mang tin và ý nghĩa của tin.",
      "Độ bất định của tin."
    ],
    "correctIndex": 3,
    "explanation": "Trong lý thuyết thông tin thống kê của Shannon, lượng thông tin đo bằng mức độ giảm độ bất định của biến cố (tin) khi ta nhận được nó.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4, Ảnh Đề 4) — Câu 4",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-31",
    "type": "mcq",
    "topic": "Liên hệ giữa độ bất định và xác suất biến cố",
    "prompt": "Học sinh A có thành tích học tập 12 năm liền đạt học sinh giỏi, học sinh B học lực kém. Thi tốt nghiệp trung học phổ thông, học sinh A trượt còn học sinh B đỗ thủ khoa. Thông tin về học sinh B đỗ thủ khoa, học sinh A trượt có độ bất định là:",
    "options": [
      "Bằng 0",
      "Nhỏ hơn 1",
      "Vô cùng lớn.",
      "Vô cùng bé."
    ],
    "correctIndex": 2,
    "explanation": "Biến cố nêu trên có xác suất xảy ra cực kỳ nhỏ ($p \\to 0$), nên độ bất định (và lượng thông tin mang lại) là $I = -\\log p \\to +\\infty$ (vô cùng lớn).",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4, Ảnh Đề 4) — Câu 5",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-32",
    "type": "mcq",
    "topic": "Lượng thông tin riêng (đơn vị Hart)",
    "prompt": "Cho tin $x$ có xác suất là $\\frac{1}{256}$. Lượng thông tin riêng của tin $x$ nhận giá trị nào sau đây?",
    "options": [
      "7 bít",
      "2,40824 Hart",
      "3 Nat",
      "5 bít"
    ],
    "correctIndex": 1,
    "explanation": "Lượng thông tin riêng của tin $x$: $I(x) = \\log_{10}(256) \\approx 2{,}40824\\text{ Hart}$ (tương đương $\\log_2 256 = 8\\text{ bít}$ hoặc $\\ln 256 \\approx 5{,}545\\text{ Nat}$).",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 4) — Câu 6",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-33",
    "type": "mcq",
    "topic": "Hệ số nén tin của nguồn rời rạc",
    "prompt": "Cho nguồn rời rạc gồm 4 tin có xác suất xuất hiện của các tin tương ứng lần lượt là $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{8}$. Hệ số nén tin của nguồn rời rạc nhận giá trị nào sau đây?",
    "options": [
      "0,875",
      "0,845",
      "0,785",
      "0,675"
    ],
    "correctIndex": 0,
    "explanation": "Entropy nguồn: $H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 2\\cdot\\frac{1}{8}\\cdot 3 = 1{,}75\\text{ bít}$. Entropy cực đại: $H_{\\max} = \\log_2 4 = 2\\text{ bít}$. Hệ số nén tin là $\\frac{H(A)}{H_{\\max}} = \\frac{1{,}75}{2} = 0{,}875$.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 4) — Câu 7",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-34",
    "type": "mcq",
    "topic": "Số câu hỏi nhị phân trung bình tìm một số",
    "prompt": "A thực hiện chọn một trong các số từ 0 đến 3. Hỏi B phải dùng trung bình bao nhiêu câu hỏi (có/không) để tìm ra số A chọn?",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Tập các số từ 0 đến 3 gồm 4 khả năng đồng xác suất ($p = 1/4$). Số câu hỏi nhị phân trung bình tối thiểu bằng entropy của nguồn: $H = \\log_2(4) = 2$.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 4) — Câu 8",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-35",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện I(a1/b1)",
    "prompt": "Cho mô hình kênh truyền tin rời rạc đối xứng, có nhiễu, đồng nhất, không nhớ. Biết $p(a_1) = \\frac{1}{5}$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $\\frac{6}{7}$. Tính lượng thông tin có điều kiện $I(a_1/b_1)$.",
    "options": [
      "0,85 bít",
      "0,736965 bít",
      "0,75 bít",
      "0,742843 bít"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(a_2) = \\frac{4}{5}$, $p(b_1/a_1) = \\frac{6}{7}$, $p(b_1/a_2) = \\frac{1}{7}$. Suy ra $p(b_1) = \\frac{1}{5}\\cdot\\frac{6}{7} + \\frac{4}{5}\\cdot\\frac{1}{7} = \\frac{10}{35} = \\frac{2}{7}$. Xác suất hậu nghiệm $p(a_1/b_1) = \\frac{6/35}{10/35} = 0{,}6$. Do đó $I(a_1/b_1) = -\\log_2(0{,}6) \\approx 0{,}736965\\text{ bít}$.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4) — Câu 9",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-36",
    "type": "mcq",
    "topic": "Lượng thông tin truyền qua kênh I(a2, b2)",
    "prompt": "Cho mô hình kênh truyền tin rời rạc đối xứng, có nhiễu, đồng nhất, không nhớ. Biết $p(a_2) = \\frac{2}{7}$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $\\frac{13}{15}$. Tính lượng thông tin truyền qua kênh truyền $I(a_2 b_2)$.",
    "options": [
      "1,33787 bít",
      "1,5462 bít",
      "1,5 bít",
      "1,38624 bít"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $p(a_1) = \\frac{5}{7}$, $p(b_2/a_2) = \\frac{13}{15}$, $p(b_2/a_1) = \\frac{2}{15}$. Suy ra $p(b_2) = \\frac{2}{7}\\cdot\\frac{13}{15} + \\frac{5}{7}\\cdot\\frac{2}{15} = \\frac{36}{105} = \\frac{12}{35}$. Do đó $I(a_2 b_2) = \\log_2\\frac{p(b_2/a_2)}{p(b_2)} = \\log_2\\frac{13/15}{12/35} = \\log_2\\frac{91}{36} \\approx 1{,}33787\\text{ bít}$.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4) — Câu 10",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-37",
    "type": "mcq",
    "topic": "Tính Entropy nguồn rời rạc 6 tin",
    "prompt": "Cho nguồn rời rạc $A$ gồm 6 tin với xác suất xuất hiện các tin lần lượt là $0{,}5$; $0{,}25$; $0{,}125$; $0{,}0625$; $0{,}03125$; $0{,}03125$. Entropy của nguồn tin $A$ nhận giá trị nào sau đây?",
    "options": [
      "2 bít",
      "1,9375 bít",
      "1,95 bít",
      "1,9475 bít"
    ],
    "correctIndex": 1,
    "explanation": "$H(A) = 0{,}5\\cdot 1 + 0{,}25\\cdot 2 + 0{,}125\\cdot 3 + 0{,}0625\\cdot 4 + 2\\cdot 0{,}03125\\cdot 5 = 0{,}5 + 0{,}5 + 0{,}375 + 0{,}25 + 0{,}3125 = 1{,}9375\\text{ bít}$.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4) — Câu 11",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-38",
    "type": "mcq",
    "topic": "Tính chất của Entropy nguồn rời rạc",
    "prompt": "Phát biểu nào sau đây về entropy của nguồn rời rạc là đúng?",
    "options": [
      "Đạt cực đại khi các tin của nguồn đồng xác suất.",
      "Đạt cực tiểu khi các tin của nguồn đồng xác suất.",
      "Là đại lượng đặc trưng cho độ bất định trung bình của nguồn tin.",
      "Cả A và C đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Entropy nguồn rời rạc $H(X)$ là độ bất định trung bình của nguồn tin và đạt giá trị cực đại $H_{\\max} = \\log_2 n$ khi các tin đồng xác suất ($p_i = 1/n$). Cả (A) và (C) đều đúng.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4, Ảnh Đề 4) — Câu 12",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-39",
    "type": "mcq",
    "topic": "Định nghĩa kênh rời rạc không nhớ",
    "prompt": "Chọn phát biểu đúng về định nghĩa kênh truyền tin rời rạc không nhớ.",
    "options": [
      "Là kênh có xác suất chuyển không phụ thuộc vào thời gian.",
      "Là kênh có xác suất chuyển phụ thuộc vào thời gian.",
      "Là kênh có xác suất chuyển không phụ thuộc vào dấu đứng trước.",
      "Là kênh có xác suất chuyển phụ thuộc vào dấu đứng trước."
    ],
    "correctIndex": 2,
    "explanation": "Kênh rời rạc không nhớ là kênh mà xác suất chuyển tại mỗi bước $p(b_j/a_i)$ hoàn toàn độc lập với các dấu đầu vào hoặc đầu ra đứng trước đó.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4) — Câu 13",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-40",
    "type": "mcq",
    "topic": "Mối quan hệ giữa thông tin, xác suất và độ bất định",
    "prompt": "Phát biểu nào sau đây là đúng?",
    "options": [
      "Thông tin và xác suất có mối quan hệ phụ thuộc lẫn nhau.",
      "Khái niệm 'Thông tin' gắn liền với khái niệm 'Độ bất định'.",
      "Biến cố chắc chắn không cho thông tin.",
      "Tất cả các phương án đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Thông tin gắn liền với độ bất định và tỷ lệ nghịch với xác suất xuất hiện ($I(x) = -\\log p(x)$); khi biến cố chắc chắn xảy ra ($p=1$) thì $I = -\\log 1 = 0$ (không cho thông tin). Cả 3 phát biểu đều đúng.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4, Ảnh Đề 4) — Câu 14",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-41",
    "type": "mcq",
    "topic": "Công thức Entropy đồng thời H(AB)",
    "prompt": "Entropy của trường biến cố đồng thời $H(AB)$ được xác định bằng công thức nào sau đây?",
    "options": [
      "$H(A) + H(B/A)$",
      "$H(A) + H(B)$",
      "$H(B) - H(A/B)$",
      "$H(A) - H(A/B)$"
    ],
    "correctIndex": 0,
    "explanation": "Theo quy tắc dây chuyền của entropy: $H(AB) = H(A) + H(B/A) = H(B) + H(A/B)$. Công thức $H(A) + H(B)$ chỉ đúng khi $A, B$ độc lập.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4) — Câu 17",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-42",
    "type": "mcq",
    "topic": "Tính chất Entropy vi phân của nguồn liên tục",
    "prompt": "Phát biểu nào sau đây về entropy vi phân của nguồn tin liên tục là đúng?",
    "options": [
      "Là một đại lượng luôn dương.",
      "Không phụ thuộc vào thang tỷ lệ.",
      "Nó có thể nhận giá trị âm hoặc dương và các giá trị này là rời rạc.",
      "Cả B và C đều đúng."
    ],
    "correctIndex": 2,
    "explanation": "Entropy vi phân $h(X)$ có thể nhận giá trị âm, dương hoặc bằng 0 (nên (A) sai) và phụ thuộc vào thang tỷ lệ theo $h(aX) = h(X) + \\log|a|$ (nên (B) và (D) đều sai). Do đó phương án đúng theo đề cương là (C).",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4) — Câu 18",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-43",
    "type": "mcq",
    "topic": "Tính Entropy nguồn rời rạc 7 tin",
    "prompt": "Cho nguồn rời rạc $A$ gồm 7 tin với xác suất xuất hiện các tin lần lượt là $0{,}25$; $0{,}25$; $0{,}125$; $0{,}125$; $0{,}125$; $0{,}0625$; $0{,}0625$. Entropy của nguồn tin $A$ nhận giá trị nào sau đây?",
    "options": [
      "2,625 bít",
      "2,5625 bít",
      "2,05 bít",
      "2,765 bít"
    ],
    "correctIndex": 0,
    "explanation": "$H(A) = 2\\cdot 0{,}25\\cdot 2 + 3\\cdot 0{,}125\\cdot 3 + 2\\cdot 0{,}0625\\cdot 4 = 1 + 1{,}125 + 0{,}5 = 2{,}625\\text{ bít}$.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4) — Câu 19",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-44",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện I(a2/b2)",
    "prompt": "Cho mô hình kênh truyền tin rời rạc đối xứng, có nhiễu, đồng nhất, không nhớ. Biết $p(a_1) = \\frac{1}{10}$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $\\frac{4}{5}$. Tính lượng thông tin có điều kiện $I(a_2/b_2)$.",
    "options": [
      "0,025 bít",
      "0,05476 bít",
      "0,25 bít",
      "0,0395 bít"
    ],
    "correctIndex": 3,
    "explanation": "Ta có $p(a_2) = \\frac{9}{10}$, $p(b_2/a_2) = \\frac{4}{5}$, $p(b_2/a_1) = \\frac{1}{5}$. Suy ra $p(b_2) = \\frac{1}{10}\\cdot\\frac{1}{5} + \\frac{9}{10}\\cdot\\frac{4}{5} = \\frac{37}{50}$. Xác suất hậu nghiệm $p(a_2/b_2) = \\frac{36/50}{37/50} = \\frac{36}{37}$. Do đó $I(a_2/b_2) = -\\log_2\\left(\\frac{36}{37}\\right) \\approx 0{,}03953\\text{ bít}$.",
    "sourceRef": "Đề cương K16 (Đề 1, Đề 2, Đề 3, Đề 4) — Câu 20",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-45",
    "type": "mcq",
    "topic": "Lượng thông tin riêng (đơn vị bit)",
    "prompt": "Cho tin $x$ có xác suất là $\\frac{1}{256}$. Lượng thông tin riêng của tin $x$ nhận giá trị nào sau đây?",
    "options": [
      "8 bít",
      "2,0824 Hart",
      "3 Nat",
      "7 bít"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $I(x) = -\\log_2\\left(\\frac{1}{256}\\right) = \\log_2(2^8) = 8\\text{ bít}$ (chú ý $\\log_{10}(256) \\approx 2{,}40824\\text{ Hart}$ nên phương án `2,0824 Hart` là sai).",
    "sourceRef": "Đề cương K16 (Đề 3 — Câu 19; Ảnh Đề 4)",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-46",
    "type": "mcq",
    "topic": "Hệ số nén tin của nguồn 5 tin",
    "prompt": "Cho nguồn rời rạc gồm 5 tin có xác suất xuất hiện của các tin tương ứng lần lượt là $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{16}, \\frac{1}{16}$. Hệ số nén tin của nguồn rời rạc nhận giá trị nào sau đây?",
    "options": [
      "0,8075",
      "0,845",
      "0,785",
      "0,675"
    ],
    "correctIndex": 0,
    "explanation": "Entropy nguồn: $H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + \\frac{1}{8}\\cdot 3 + 2\\cdot\\frac{1}{16}\\cdot 4 = 1{,}875\\text{ bít}$. Entropy cực đại: $H_{\\max} = \\log_2 5 \\approx 2{,}32193\\text{ bít}$. Hệ số nén tin: $\\frac{H(A)}{H_{\\max}} = \\frac{1{,}875}{\\log_2 5} \\approx 0{,}8075$.",
    "sourceRef": "Đề cương K16 (Đề 3 — Câu 5)",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-47",
    "type": "mcq",
    "topic": "Số câu hỏi nhị phân tìm số từ 0 đến 4",
    "prompt": "A thực hiện chọn một trong các số từ 0 đến 4. Hỏi B phải dùng trung bình bao nhiêu câu hỏi (có/không) để tìm ra số A chọn?",
    "options": [
      "4",
      "3",
      "1",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "Tập từ 0 đến 4 có 5 số. Lượng thông tin cần thiết là $\\log_2 5 \\approx 2{,}32\\text{ bít}$, do số câu hỏi phải nguyên và đủ phân biệt 5 khả năng ($2^2 = 4 < 5 \\le 8 = 2^3$) nên cần $3$ câu hỏi.",
    "sourceRef": "Đề cương K16 (Đề 3 — Câu 3; Ảnh Đề 4)",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-48",
    "type": "mcq",
    "topic": "So sánh I(X) và Entropy H(X)",
    "prompt": "Lượng thông tin riêng trung bình $I(X)$ khác với Entropie $H(X)$ ở các điểm nào sau đây?",
    "options": [
      "Biểu thức tính khác nhau.",
      "$I(X)$ cho ta hiểu biết tiền nghiệm một cách trung bình về mỗi tin của nguồn, $H(X)$ cho ta những hiểu biết hậu nghiệm một cách trung bình về mỗi tin của nguồn.",
      "$I(X)$ cho ta hiểu biết hậu nghiệm một cách trung bình về mỗi tin của nguồn, $H(X)$ cho ta những hiểu biết tiền nghiệm một cách trung bình về mỗi tin của nguồn.",
      "Cả 3 phương án trên."
    ],
    "correctIndex": 2,
    "explanation": "Về toán học, $I(X)$ và $H(X)$ có cùng biểu thức $-\\sum p(x_i)\\log p(x_i)$, nhưng khác nhau về ý nghĩa: $H(X)$ đặc trưng cho độ bất định tiền nghiệm (trước khi nhận tin), còn $I(X)$ đặc trưng cho lượng thông tin thu được hậu nghiệm (sau khi nhận tin).",
    "sourceRef": "Đề cương K16 (Đề 5) — Câu 7",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-49",
    "type": "mcq",
    "topic": "Entropy tổn hao điều kiện H(A/b2)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tìm lượng thông tin tổn hao trung bình của mỗi tin $a_i$ khi phía thu nhận được tin $b_2$.",
    "options": [
      "0,14138 Hart",
      "0,14118 Hart",
      "0,14128 Hart",
      "0,14108 Hart"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(b_2) = 0{,}625$, $p(a_1|b_2) = \\frac{0{,}25\\cdot 0{,}25}{0{,}625} = 0{,}1$, $p(a_2|b_2) = 0{,}9$. Vậy $H(A/b_2) = -\\left[0{,}1\\log_{10}(0{,}1) + 0{,}9\\log_{10}(0{,}9)\\right] \\approx 0{,}14118\\text{ Hart}$.",
    "sourceRef": "Đề cương K16 (Đề 5) — Câu 17; Thi giữa kì (4.png) — Câu 7; Giữa kì 2024 L06 — Câu 38",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-50",
    "type": "mcq",
    "topic": "Entropy tổn hao điều kiện H(A/b2)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{8}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{15}{16}$. Tìm lượng thông tin tổn hao trung bình của mỗi tin $a_i$ khi phía thu nhận được tin $b_2$.",
    "options": [
      "0,070 (Hart)",
      "0,080 (Hart)",
      "0,060 (Hart)",
      "0,090 (Hart)"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $p(a_2) = \\frac{5}{8}$, $p(b_2|a_2) = \\frac{15}{16}$, $p(b_2|a_1) = \\frac{1}{16}$. Suy ra $p(b_2) = \\frac{3}{8}\\cdot\\frac{1}{16} + \\frac{5}{8}\\cdot\\frac{15}{16} = \\frac{78}{128}$, $p(a_1|b_2) = \\frac{3}{78} = \\frac{1}{26}$ và $p(a_2|b_2) = \\frac{25}{26}$. Do đó $H(A/b_2) = -\\left[\\frac{1}{26}\\log_{10}\\frac{1}{26} + \\frac{25}{26}\\log_{10}\\frac{25}{26}\\right] \\approx 0{,}07080\\text{ Hart}$ (theo đáp án đề là $0{,}070\\text{ Hart}$).",
    "sourceRef": "Đề thi K16 — Câu 3; Đề cuối kì 2021-2022 — Câu 3",
    "examTags": [
      "Đề thi K16",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-51",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện trên kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{8}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{15}{16}$. Tìm lượng thông tin có điều kiện $I(a_2/b_2)$.",
    "options": [
      "0,016 (Hart)",
      "0,015 (Hart)",
      "0,017 (Hart)",
      "0,014 (Hart)"
    ],
    "correctIndex": 2,
    "explanation": "Ta có $p(b_2) = \\frac{3}{8}\\cdot\\frac{1}{16} + \\frac{5}{8}\\cdot\\frac{15}{16} = \\frac{39}{64}$ và $p(a_2|b_2) = \\frac{5/8 \\cdot 15/16}{39/64} = \\frac{25}{26}$. Suy ra $I(a_2/b_2) = -\\log_{10}\\left(\\frac{25}{26}\\right) \\approx 0{,}01703\\text{ Hart} \\approx 0{,}017\\text{ (Hart)}$.",
    "sourceRef": "Đề thi K16 — Câu 16",
    "examTags": [
      "Đề thi K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-52",
    "type": "mcq",
    "topic": "Lượng thông tin riêng của biến cố",
    "prompt": "Một bộ tú lơ khơ gồm 52 quân bài, M rút ngẫu nhiên một quân bài. Tìm lượng thông tin chứa trong biến cố M rút được quân \"Đầm\" (quân Q).",
    "options": [
      "2,5649 Nat",
      "2,5449 Nat",
      "2,6549 Nat",
      "2,5349 Nat"
    ],
    "correctIndex": 0,
    "explanation": "Trong bộ bài 52 quân có 4 quân Q nên xác suất rút được quân Q là $p = \\frac{4}{52} = \\frac{1}{13}$. Lượng thông tin tính theo đơn vị Nat là $I = -\\ln\\left(\\frac{1}{13}\\right) = \\ln 13 \\approx 2{,}56495\\text{ Nat}$.",
    "sourceRef": "Đề thi K16 — Câu 17; Đề cuối kì 2021-2022 — Câu 5",
    "examTags": [
      "Đề thi K16",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-53",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện trên kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{8}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{15}{16}$. Tìm lượng thông tin có điều kiện $I(a_1/b_1)$.",
    "options": [
      "0,0477 Hart",
      "0,0457 Hart",
      "0,0447 Hart",
      "0,0467 Hart"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(b_1) = \\frac{3}{8}\\cdot\\frac{15}{16} + \\frac{5}{8}\\cdot\\frac{1}{16} = \\frac{50}{128} = \\frac{25}{64}$, suy ra $p(a_1|b_1) = \\frac{45}{50} = 0{,}9$. Vậy $I(a_1/b_1) = -\\log_{10}(0{,}9) \\approx 0{,}04576\\text{ Hart}$ (đáp án đề là $0{,}0457\\text{ Hart}$).",
    "sourceRef": "Đề thi K16 — Câu 33; Đề cuối kì 2021-2022 — Câu 25",
    "examTags": [
      "Đề thi K16",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-54",
    "type": "mcq",
    "topic": "Entropy tổn hao điều kiện H(A/b1)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{8}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{15}{16}$. Tìm lượng thông tin tổn hao trung bình của mỗi tin $a_i$ khi phía thu nhận được tin $b_1$.",
    "options": [
      "0,241 Hart",
      "0,251 Hart",
      "0,151 Hart",
      "0,141 Hart"
    ],
    "correctIndex": 3,
    "explanation": "Ta có $p(a_1|b_1) = 0{,}9$ và $p(a_2|b_1) = 0{,}1$. Do đó lượng thông tin tổn hao trung bình khi nhận $b_1$ là $H(A/b_1) = -\\left[0{,}9\\log_{10}(0{,}9) + 0{,}1\\log_{10}(0{,}1)\\right] \\approx 0{,}14118\\text{ Hart} \\approx 0{,}141\\text{ Hart}$.",
    "sourceRef": "Đề thi K16 — Câu 38",
    "examTags": [
      "Đề thi K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-55",
    "type": "mcq",
    "topic": "Lượng thông tin tương hỗ trên kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{8}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{15}{16}$. Tìm lượng thông tin tương hỗ $I(a_1 b_1)$.",
    "options": [
      "1,273 (Bit)",
      "1,253 (Bit)",
      "1,243 (Bit)",
      "1,263 (Bit)"
    ],
    "correctIndex": 3,
    "explanation": "Ta có $p(b_1|a_1) = \\frac{15}{16}$ và $p(b_1) = \\frac{25}{64}$. Suy ra $I(a_1 b_1) = \\log_2 \\frac{p(b_1|a_1)}{p(b_1)} = \\log_2 \\frac{15/16}{25/64} = \\log_2(2{,}4) \\approx 1{,}26303\\text{ Bit}$.",
    "sourceRef": "Đề thi K16 — Câu 39; Đề cuối kì 2021-2022 — Câu 26",
    "examTags": [
      "Đề thi K16",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-56",
    "type": "mcq",
    "topic": "Entropy tổn hao điều kiện H(A/b2)",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{4}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{7}{8}$. Tìm lượng thông tin tổn hao trung bình của mỗi tin $a_i$ khi phía thu nhận được tin $b_2$.",
    "options": [
      "0,6149 [Nat]",
      "0,6109 [Nat]",
      "0,6129 [Nat]",
      "0,4169 [Nat]"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(a_2) = \\frac{1}{4}$, $p(b_2) = \\frac{3}{4}\\cdot\\frac{1}{8} + \\frac{1}{4}\\cdot\\frac{7}{8} = \\frac{10}{32} = \\frac{5}{16}$. Suy ra $p(a_1|b_2) = \\frac{3}{10} = 0{,}3$ và $p(a_2|b_2) = 0{,}7$. Vậy $H(A/b_2) = -\\left[0{,}3\\ln(0{,}3) + 0{,}7\\ln(0{,}7)\\right] \\approx 0{,}61086\\text{ Nat} \\approx 0{,}6109\\text{ [Nat]}$.",
    "sourceRef": "Đề thi K17 — Câu 1; Đề thi (3.jpg) — Câu 3",
    "examTags": [
      "Đề thi K17",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-57",
    "type": "mcq",
    "topic": "So sánh I(X) và Entropy H(X)",
    "prompt": "Lượng thông tin riêng trung bình $I(X)$ khác với Entropie $H(X)$ ở điểm nào sau đây?",
    "options": [
      "Biểu thức tính khác nhau.",
      "$I(X)$ cho ta hiểu biết tiền nghiệm một cách trung bình về mỗi tin của nguồn, $H(X)$ cho ta những hiểu biết hậu nghiệm một cách trung bình về mỗi tin của nguồn.",
      "$I(X)$ cho ta hiểu biết hậu nghiệm một cách trung bình về mỗi tin của nguồn, $H(X)$ cho ta những hiểu biết tiền nghiệm một cách trung bình về mỗi tin của nguồn.",
      "Cả hai nhận định biểu thức tính khác nhau và $I(X)$ hậu nghiệm, $H(X)$ tiền nghiệm đều đúng."
    ],
    "correctIndex": 2,
    "explanation": "Về toán học, $I(X) = H(X) = -\\sum p(x_i)\\log p(x_i)$ có cùng biểu thức tính nên nhận định biểu thức tính khác nhau là sai. Sự khác biệt nằm ở ý nghĩa: $H(X)$ biểu thị độ bất định tiền nghiệm (trước khi nhận tin), còn $I(X)$ biểu thị lượng thông tin thu được hậu nghiệm (sau khi nhận tin).",
    "sourceRef": "Đề thi K17 — Câu 3",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-58",
    "type": "mcq",
    "topic": "Lượng thông tin tương hỗ trên kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{8}$, do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $\\frac{11}{12}$. Tính lượng thông tin tương hỗ $I(a_2 b_2)$.",
    "options": [
      "41,79 [Nat]",
      "41,69 [Nat]",
      "41,59 [Nat]",
      "41,78 [Nat]"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(b_2|a_2) = \\frac{11}{12}$ và $p(b_2) = \\frac{3}{8}\\cdot\\frac{1}{12} + \\frac{5}{8}\\cdot\\frac{11}{12} = \\frac{58}{96}$. Suy ra $I(a_2 b_2) = \\ln \\frac{11/12}{58/96} = \\ln\\frac{44}{29} \\approx 0{,}41689\\text{ Nat} \\approx 0{,}4169\\text{ Nat}$ (đề gốc ghi thiếu tiền tố `0,` thành `41,69 [Nat]`).",
    "sourceRef": "Đề thi K17 — Câu 4",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-59",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện trên kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{11}$, do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $\\frac{5}{6}$. Tính lượng thông tin có điều kiện $I(a_2/b_2)$.",
    "options": [
      "0,03141 [Hart]",
      "0,01341 [Hart]",
      "0,02372 [Hart]",
      "0,07312 [Hart]"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $p(a_2) = \\frac{8}{11}$, $p(b_2) = \\frac{3}{11}\\cdot\\frac{1}{6} + \\frac{8}{11}\\cdot\\frac{5}{6} = \\frac{43}{66}$ và $p(a_2|b_2) = \\frac{40}{43}$. Vậy $I(a_2/b_2) = -\\log_{10}\\left(\\frac{40}{43}\\right) \\approx 0{,}03141\\text{ [Hart]}$.",
    "sourceRef": "Đề thi K17 — Câu 5",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-60",
    "type": "mcq",
    "topic": "Entropy của nguồn rời rạc",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$A = \\left(\\begin{array}{ccccccccc} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 & a_8 & a_9 \\\\ \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{32} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{array}\\right)$$\nTìm entropie của nguồn rời rạc trên.",
    "options": [
      "2,15625 [Bit]",
      "2,15645 [Bit]",
      "2,16525 [Bit]",
      "2,15265 [Bit]"
    ],
    "correctIndex": 0,
    "explanation": "Tính Entropy nguồn: $H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 2\\cdot\\frac{1}{16}\\cdot 4 + 3\\cdot\\frac{1}{32}\\cdot 5 + 2\\cdot\\frac{1}{64}\\cdot 6 = 0{,}5 + 0{,}5 + 0{,}5 + \\frac{15}{32} + \\frac{12}{64} = 2{,}15625\\text{ [Bit]}$.",
    "sourceRef": "Đề thi K17 — Câu 6",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-61",
    "type": "mcq",
    "topic": "Thông lượng của kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{7}{8}$. Tốc độ truyền tin qua kênh là $2{,}048\\text{ Mbps}$. Tìm thông lượng của kênh.",
    "options": [
      "935,86 [Kb/s]",
      "935,64 [Kb/s]",
      "934,78 [Kb/s]",
      "934,67 [Kb/s]"
    ],
    "correctIndex": 2,
    "explanation": "Ta có $H(7/8) = -\\left[\\frac{7}{8}\\log_2\\frac{7}{8} + \\frac{1}{8}\\log_2\\frac{1}{8}\\right] \\approx 0{,}543564\\text{ bit/dấu}$. Thông lượng kênh là $C = 2048 \\cdot (1 - H(7/8)) \\approx 934{,}78\\text{ [Kb/s]}$.",
    "sourceRef": "Đề thi K17 — Câu 7",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-62",
    "type": "mcq",
    "topic": "Lượng thông tin tương hỗ trên kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{2}{9}$, do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $\\frac{6}{7}$. Tính lượng thông tin truyền qua kênh truyền $I(a_1 b_1)$.",
    "options": [
      "1,0564 [Nat]",
      "1,0445 [Nat]",
      "1,0455 [Nat]",
      "1,0544 [Nat]"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(b_1|a_1) = \\frac{6}{7}$ và $p(b_1) = \\frac{2}{9}\\cdot\\frac{6}{7} + \\frac{7}{9}\\cdot\\frac{1}{7} = \\frac{19}{63}$. Suy ra $I(a_1 b_1) = \\ln \\frac{6/7}{19/63} = \\ln \\frac{54}{19} \\approx 1{,}04455\\text{ Nat} \\approx 1{,}0445\\text{ [Nat]}$.",
    "sourceRef": "Đề thi K17 — Câu 18",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-63",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện trên kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{2}{5}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{6}{7}$. Tìm lượng thông tin có điều kiện $I(a_1/b_1)$.",
    "options": [
      "0,06991 [Hart]",
      "0,09671 [Hart]",
      "0,09791 [Hart]",
      "0,09691 [Hart]"
    ],
    "correctIndex": 3,
    "explanation": "Ta có $p(b_1) = \\frac{2}{5}\\cdot\\frac{6}{7} + \\frac{3}{5}\\cdot\\frac{1}{7} = \\frac{15}{35} = \\frac{3}{7}$ và $p(a_1|b_1) = \\frac{12/35}{15/35} = 0{,}8$. Suy ra $I(a_1/b_1) = -\\log_{10}(0{,}8) \\approx 0{,}09691\\text{ [Hart]}$.",
    "sourceRef": "Đề thi K17 — Câu 19; Đề thi (13.jpg) — Câu 13",
    "examTags": [
      "Đề thi K17",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-64",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện trên kênh BSC",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu với trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i);\\; i = 1, 2\\}$ và $B = \\{b_j, p(b_j);\\; j = 1, 2\\}$. Biết $p(a_1) = \\frac{3}{10}$, do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $\\frac{8}{9}$. Tính lượng thông tin có điều kiện $I(a_1/b_2)$.",
    "options": [
      "2,9739 [Nat]",
      "2,9789 [Nat]",
      "2,9759 [Nat]",
      "2,9769 [Nat]"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(b_2) = \\frac{3}{10}\\cdot\\frac{1}{9} + \\frac{7}{10}\\cdot\\frac{8}{9} = \\frac{59}{90}$ và $p(a_1|b_2) = \\frac{3/90}{59/90} = \\frac{3}{59}$. Suy ra $I(a_1/b_2) = -\\ln\\left(\\frac{3}{59}\\right) \\approx 2{,}97893\\text{ Nat} \\approx 2{,}9789\\text{ [Nat]}$.",
    "sourceRef": "Đề thi K17 — Câu 26",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-65",
    "type": "mcq",
    "topic": "Ý nghĩa của Entropy tổn hao",
    "prompt": "Khi xét tới khái niệm Entropie, $H(A/B)$ (trên đề thi ghi $H(A/A)$) cho ta những hiểu biết gì?",
    "options": [
      "Đặc trưng cho lượng thông tin thuộc nguồn.",
      "Đặc trưng cho lượng thông tin hồi phục.",
      "Đặc trưng cho lượng thông tin tổn hao.",
      "Cả ba phương án trên."
    ],
    "correctIndex": 2,
    "explanation": "Trong lý thuyết kênh truyền tin có nhiễu, entropy có điều kiện $H(A/B)$ (đề gốc gõ nhầm thành $H(A/A)$) đặc trưng cho lượng thông tin tổn hao trung bình trên kênh.",
    "sourceRef": "Đề thi K17 — Câu 27",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-66",
    "type": "mcq",
    "topic": "Mối liên hệ giữa thông tin và xác suất",
    "prompt": "Tìm đáp án SAI về mối liên hệ giữa thông tin và xác suất.",
    "options": [
      "Biến cố chắc chắn không cho thông tin.",
      "Thông tin nhận được càng lớn khi xác suất xuất hiện biến cố càng nhỏ.",
      "Thông tin nhận được càng lớn khi xác suất xuất hiện biến cố càng lớn.",
      "Thông tin là hàm của xác suất."
    ],
    "correctIndex": 2,
    "explanation": "Vì $I(x) = -\\log p(x)$ nghịch biến theo xác suất $p(x)$, biến cố có xác suất xuất hiện càng lớn thì lượng thông tin nhận được càng nhỏ. Do đó khẳng định \"càng lớn khi xác suất càng lớn\" là SAI.",
    "sourceRef": "Đề thi K17 — Câu 33",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-67",
    "type": "mcq",
    "topic": "Lượng thông tin riêng của biến cố",
    "prompt": "Một hộp đựng thiết bị điện tử có $20$ LED, trong đó có $10$ LED màu xanh, $5$ LED màu đỏ và $5$ LED màu vàng. Với giả thiết việc rút được một LED nào đó là hoàn toàn ngẫu nhiên, tìm lượng thông tin chứa trong biến cố bạn nhận được LED màu đỏ.",
    "options": [
      "1,3683 [Nat]",
      "1,8765 [Nat]",
      "1,3863 [Nat]",
      "1,6387 [Nat]"
    ],
    "correctIndex": 2,
    "explanation": "Xác suất rút được LED màu đỏ là $p = \\frac{5}{20} = \\frac{1}{4}$. Lượng thông tin riêng tính theo Nat là $I = -\\ln\\left(\\frac{1}{4}\\right) = \\ln 4 \\approx 1{,}38629\\text{ Nat} \\approx 1{,}3863\\text{ [Nat]}$.",
    "sourceRef": "Đề thi K17 — Câu 34",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-68",
    "type": "mcq",
    "topic": "Lượng thông tin riêng bằng xác suất toàn phần",
    "prompt": "Một hộp đựng linh kiện điện tử gồm các IC cùng loại (các IC tương đương), trong đó $20\\%$ là của Nhật Bản, $40\\%$ là của Mỹ, $40\\%$ là của Trung Quốc. Biết tỷ lệ IC hỏng của Trung Quốc là $5\\%$, Nhật Bản là $1\\%$, Mỹ là $2\\%$. Lấy ngẫu nhiên $1$ IC để lắp mạch. Tìm lượng thông tin chứa trong biến cố lấy phải IC hỏng.",
    "options": [
      "3,506 [Nat]",
      "3,556 [Nat]",
      "3,536 [Nat]",
      "3,356 [Nat]"
    ],
    "correctIndex": 0,
    "explanation": "Theo công thức xác suất toàn phần: $P(\\text{hỏng}) = 0{,}2\\cdot 0{,}01 + 0{,}4\\cdot 0{,}02 + 0{,}4\\cdot 0{,}05 = 0{,}03$. Lượng thông tin chứa trong biến cố này là $I = -\\ln(0{,}03) \\approx 3{,}50656\\text{ Nat} \\approx 3{,}506\\text{ [Nat]}$.",
    "sourceRef": "Đề thi K17 — Câu 38",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-69",
    "type": "mcq",
    "topic": "Ý nghĩa Entropie của nguồn rời rạc",
    "prompt": "Ý nghĩa Entropie của một nguồn rời rạc là gì?",
    "options": [
      "Cho những hiểu biết về mỗi tin của nguồn sau khi độ bất định đã bị thủ tiêu.",
      "Cho những hiểu biết một cách quân bình về mỗi tin của nguồn sau khi đã nhận tin.",
      "Cho biết hậu nghiệm một cách trung bình về mỗi tin của nguồn.",
      "Cho những hiểu biết một cách trung bình về mỗi tin của nguồn trước khi nhận tin."
    ],
    "correctIndex": 3,
    "explanation": "Entropie $H(X)$ biểu thị độ bất định trung bình (tiên nghiệm) về mỗi tin của nguồn trước khi nhận tin; còn lượng thông tin riêng trung bình $I(X)$ mới mang ý nghĩa hậu nghiệm sau khi nhận tin.",
    "sourceRef": "Đề thi (11.jpg) — Câu 11",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-70",
    "type": "mcq",
    "topic": "Lượng thông tin tương hỗ trên kênh",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Cho biết $p(a_1) = \\frac{3}{8}$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $7/8$. Tính lượng thông tin truyền qua kênh $I(a_1 b_1)$.",
    "options": [
      "0,76726 [Nat]",
      "0,67256 [Nat]",
      "0,67562 [Nat]",
      "0,72676 [Nat]"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $p(a_1)=\\frac{3}{8}$, $p(a_2)=\\frac{5}{8}$, $p(b_1|a_1)=\\frac{7}{8}$, $p(b_1|a_2)=\\frac{1}{8}$. Suy ra $p(b_1) = \\frac{3}{8}\\cdot\\frac{7}{8} + \\frac{5}{8}\\cdot\\frac{1}{8} = \\frac{26}{64} = \\frac{13}{32}$. Do đó $I(a_1 b_1) = \\ln\\frac{p(b_1|a_1)}{p(b_1)} = \\ln\\frac{7/8}{13/32} = \\ln\\frac{28}{13} \\approx 0{,}76726\\text{ [Nat]}$.",
    "sourceRef": "Đề thi (18.jpg) — Câu 18",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-71",
    "type": "mcq",
    "topic": "Entropie nguồn rời rạc đơn vị Hart",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$A = \\begin{pmatrix} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 & a_8 & a_9 \\\\ \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{128} & \\frac{1}{128} \\end{pmatrix}$$\nTìm lượng thông tin riêng trung bình, chứa trong mỗi tin của nguồn.",
    "options": [
      "0,6379 [Hart]",
      "0,6439 [Hart]",
      "0,6549 [Hart]",
      "0,6349 [Hart]"
    ],
    "correctIndex": 3,
    "explanation": "Lượng thông tin riêng trung bình (Entropie) theo đơn vị Bit là $H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 3\\cdot\\frac{1}{16}\\cdot 4 + \\frac{1}{32}\\cdot 5 + \\frac{1}{64}\\cdot 6 + 2\\cdot\\frac{1}{128}\\cdot 7 = 2{,}109375\\text{ [Bit]}$. Quy đổi sang Hart: $2{,}109375 \\cdot \\lg 2 \\approx 0{,}63498 \\approx 0{,}6349\\text{ [Hart]}$.",
    "sourceRef": "Đề thi (20.jpg) — Câu 20",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-72",
    "type": "mcq",
    "topic": "Lượng thông tin tương hỗ trên kênh",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Cho biết $p(a_2) = 2/5$. Do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $10/11$. Tính lượng thông tin tương hỗ $I(a_2 b_2)$.",
    "options": [
      "0,3472 [Hart]",
      "0,3572 [Hart]",
      "0,3372 [Hart]",
      "0,3352 [Hart]"
    ],
    "correctIndex": 2,
    "explanation": "Ta có $p(a_2)=\\frac{2}{5}$, $p(a_1)=\\frac{3}{5}$, $p(b_2|a_2)=\\frac{10}{11}$, $p(b_2|a_1)=\\frac{1}{11}$. Suy ra $p(b_2) = \\frac{3}{5}\\cdot\\frac{1}{11} + \\frac{2}{5}\\cdot\\frac{10}{11} = \\frac{23}{55}$. Vậy $I(a_2 b_2) = \\lg\\frac{p(b_2|a_2)}{p(b_2)} = \\lg\\frac{10/11}{23/55} = \\lg\\frac{50}{23} \\approx 0{,}3372\\text{ [Hart]}$.",
    "sourceRef": "Đề thi (21.jpg) — Câu 21",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-73",
    "type": "mcq",
    "topic": "Lượng thông tin của biến cố xác suất toàn phần",
    "prompt": "Một hộp đựng linh kiện điện tử gồm các IC cùng loại (các IC tương đương) trong đó: $40\\%$ là của Nhật Bản, $30\\%$ là của Mỹ, $30\\%$ là của Trung Quốc. Biết tỷ lệ IC hỏng của Trung Quốc là $5\\%$, Nhật Bản là $1\\%$, Mỹ là $1\\%$. Lấy ngẫu nhiên $1$ IC để lắp mạch. Tìm lượng thông tin chứa trong biến cố lấy phải IC hỏng.",
    "options": [
      "1,657 [Hart]",
      "1,667 [Hart]",
      "1,677 [Hart]",
      "1,557 [Hart]"
    ],
    "correctIndex": 0,
    "explanation": "Theo công thức xác suất toàn phần: $p(\\text{hỏng}) = 0{,}4\\cdot 0{,}01 + 0{,}3\\cdot 0{,}01 + 0{,}3\\cdot 0{,}05 = 0{,}022$. Lượng thông tin chứa trong biến cố này là $I = -\\lg(0{,}022) \\approx 1{,}6576 \\approx 1{,}657\\text{ [Hart]}$.",
    "sourceRef": "Đề thi (28.jpg) — Câu 28",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-74",
    "type": "mcq",
    "topic": "Entropie điều kiện của kênh đối xứng",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là: $A = \\{a_i, p(a_i); i = 1, 2\\}$, $B = \\{b_j, p(b_j); j = 1, 2\\}$. Cho biết $p(a_1) = 3/8$. Do có nhiễu nên xác suất thu đúng tin chỉ còn là $15/16$. Tìm lượng thông tin có điều kiện $H(B/A)$.",
    "options": [
      "0,247 [Bit]",
      "0,347 [Bit]",
      "0,237 [Bit]",
      "0,337 [Bit]"
    ],
    "correctIndex": 3,
    "explanation": "Vì kênh nhị phân đối xứng, $H(B/A) = -\\left(\\frac{15}{16}\\log_2\\frac{15}{16} + \\frac{1}{16}\\log_2\\frac{1}{16}\\right) \\approx 0{,}33729 \\approx 0{,}337\\text{ [Bit]}$.",
    "sourceRef": "Đề thi (34.jpg) — Câu 34; Đề cuối kì 2021-2022 — Câu 37",
    "examTags": [
      "Đề thi tổng hợp",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-75",
    "type": "mcq",
    "topic": "Lượng thông tin riêng đơn vị Hart",
    "prompt": "Khi gieo một quân xúc xắc hình lập phương, với giả thiết việc nhận được một mặt nào đó khi gieo là hoàn toàn ngẫu nhiên. Hãy tìm lượng thông tin chứa trong biến cố bạn nhận được mặt \"TỨ\".",
    "options": [
      "0,75625 [Hart]",
      "0,77815 [Hart]",
      "0,77805 [Hart]",
      "0,77825 [Hart]"
    ],
    "correctIndex": 1,
    "explanation": "Xác suất xuất hiện mặt \"TỨ\" là $p = \\frac{1}{6}$, nên lượng thông tin chứa trong biến cố là $I = -\\lg\\left(\\frac{1}{6}\\right) = \\lg 6 \\approx 0{,}77815\\text{ [Hart]}$.",
    "sourceRef": "Đề thi (38.jpg) — Câu 38",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-76",
    "type": "mcq",
    "topic": "Độ dư của nguồn rời rạc",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$A = \\begin{pmatrix} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 \\\\ \\frac{1}{2} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{32} \\end{pmatrix}$$\nTìm độ dư $D_1$ của nguồn rời rạc trên.",
    "options": [
      "22,08%",
      "21,86%",
      "21,94%",
      "22,97%"
    ],
    "correctIndex": 0,
    "explanation": "Entropie nguồn $H(A) = \\frac{1}{2}\\cdot 1 + 3\\cdot\\frac{1}{8}\\cdot 3 + \\frac{1}{16}\\cdot 4 + 2\\cdot\\frac{1}{32}\\cdot 5 = 2{,}1875\\text{ bit}$. Entropie cực đại $H_{\\max} = \\log_2 7 \\approx 2{,}80735\\text{ bit}$. Vậy độ dư $D_1 = 1 - \\frac{H(A)}{H_{\\max}} = 1 - \\frac{2{,}1875}{2{,}80735} \\approx 22{,}08\\%$.",
    "sourceRef": "Đề thi (40.jpg) — Câu 40",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-77",
    "type": "mcq",
    "topic": "Entropy bậc cao của ngôn ngữ",
    "prompt": "Tác phẩm “Đoạn trường tân thanh” là một trong những kiệt tác của văn học Việt Nam, gồm 3254 câu thơ lục bát:\n“Trăm năm trong cõi người ta,\nChữ tài chữ mệnh khéo là ghét nhau.\n...\nLời quê chắp nhặt dông dài,\nMua vui cũng được một vài trống canh.”\nHãy tìm $H_8(\\text{Việt ngữ})$ (entropy bậc cao của nguồn văn bản trên).",
    "options": [
      "4,5167 (Bit)",
      "0 (Bit)",
      "3,2223 (Bit)",
      "3,5124 (Bit)"
    ],
    "correctIndex": 1,
    "explanation": "Với một văn bản hữu hạn xác định như Truyện Kiều (3254 câu thơ), các giá trị $H_1 \\approx 4{,}5167\\text{ Bit}$, $H_2 \\approx 3{,}2223\\text{ Bit}$ giảm dần khi tăng bậc $n$. Khi xét bậc $n = 8$ (hoặc $H_\\infty$, ký hiệu `H8` trên đề), ngữ cảnh đủ dài xác định duy nhất phần tiếp theo nên độ bất định bằng $0\\text{ Bit}$.",
    "sourceRef": "Giữa kì 2024 L06 — Câu 18",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-78",
    "type": "mcq",
    "topic": "Lượng thông tin tương hỗ",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1,2\\}$ và $B = \\{b_j, p(b_j); j = 1,2\\}$. Cho biết $p(a_1) = 0{,}25$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}75$. Tìm lượng thông tin tương hỗ $I(a_2 b_2)$.",
    "options": [
      "0,26333 Bit",
      "0,26303 Bit",
      "0,26313 Bit",
      "0,26323 Bit"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(a_2) = 0{,}75$, $p(b_2) = 0{,}625$, $p(a_2|b_2) = 0{,}9$. Suy ra $I(a_2; b_2) = \\log_2\\frac{p(a_2|b_2)}{p(a_2)} = \\log_2\\frac{0{,}9}{0{,}75} = \\log_2(1{,}2) \\approx 0{,}263034\\text{ Bit}$ ($0{,}26303\\text{ Bit}$).",
    "sourceRef": "Giữa kì 2024 L06 — Câu 21",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-79",
    "type": "mcq",
    "topic": "Entropy nguồn rời rạc",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$\\begin{array}{c|ccccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} & a_{8} & a_{9} \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} \\end{array}$$\nTìm lượng thông tin riêng trung bình chứa trong mỗi tin của nguồn.",
    "options": [
      "2,105 Bit",
      "2,135 Bit",
      "2,125 Bit",
      "2,115 Bit"
    ],
    "correctIndex": 2,
    "explanation": "Lượng thông tin riêng trung bình chính là Entropy nguồn: $H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 3\\cdot\\frac{1}{16}\\cdot 4 + 4\\cdot\\frac{1}{64}\\cdot 6 = 0{,}5 + 0{,}5 + 0{,}75 + 0{,}375 = 2{,}125\\text{ Bit}$.",
    "sourceRef": "Giữa kì 2024 L06 — Câu 22",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-80",
    "type": "mcq",
    "topic": "Công thức đo lượng thông tin",
    "prompt": "Để xác định độ lớn, nhỏ của thông tin, ta có thể sử dụng những công thức tính nào sau đây?\n1. $k\\log_2\\frac{p(x_i/y_j)}{p(x_i)};\\ k=\\text{const}$ \\quad 2. $k\\ln\\frac{p(x_i,y_j)}{p(x_i)};\\ k=\\text{const}$\n3. $k\\lg\\frac{P(u_r)}{P(u_v)};\\ k=\\text{const}$ \\quad 4. $k\\lg\\frac{p(x_i)}{p(x_i/y_j)};\\ k=\\text{const}$",
    "options": [
      "2, 3, 4.",
      "1, 3, 4.",
      "1, 2, 3.",
      "1, 2, 4."
    ],
    "correctIndex": 1,
    "explanation": "Theo Chương 2, $k$ là hằng số tỉ lệ (có thể dương hoặc âm như $k=-1$ trong $I(ab) = -\\log_2 \\frac{p(a)}{p(a/b)}$), nên các công thức (1), (3), (4) đều đúng. Công thức (2) $k\\ln\\frac{p(x_i,y_j)}{p(x_i)} = k\\ln p(y_j|x_i)$ sai do thiếu xác suất $p(y_j)$ ở mẫu số.",
    "sourceRef": "Giữa kì 2024 L06 — Câu 29",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-81",
    "type": "mcq",
    "topic": "Lượng thông tin riêng",
    "prompt": "Một bộ thẻ học chữ gồm 40 thẻ học có màu sắc, kích thước như nhau. Lượng thông tin nhận được khi A rút ngẫu nhiên một thẻ học nhận giá trị nào sau đây?",
    "options": [
      "1,602 [Hart]",
      "1,678 [Hart]",
      "1,879 [Hart]",
      "1,667 [Hart]"
    ],
    "correctIndex": 0,
    "explanation": "Xác suất rút mỗi thẻ là $p = \\frac{1}{40}$. Lượng thông tin nhận được là $I = -\\lg\\left(\\frac{1}{40}\\right) = \\lg 40 \\approx 1{,}602\\text{ [Hart]}$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 5",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-82",
    "type": "mcq",
    "topic": "Cực đại lượng thông tin tổn hao",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1,2\\}$ và $B = \\{b_j, p(b_j); j = 1,2\\}$. Cho biết $p(a_1) = 0{,}125$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $0{,}8$. Tìm giá trị cực đại lượng thông tin tổn hao $H(A/B)$.",
    "options": [
      "0,1767 [Hart].",
      "0,1636 [Hart].",
      "0,6244 [Hart].",
      "0,56254 [Hart]."
    ],
    "correctIndex": 1,
    "explanation": "Với nguồn đầu vào cố định có $p(a_1) = 0{,}125$, $p(a_2) = 0{,}875$, lượng thông tin tổn hao $H(A/B)$ luôn thỏa mãn $H(A/B) \\le H(A)$. Giá trị cực đại đạt được bằng $H(A) = -0{,}125\\lg(0{,}125) - 0{,}875\\lg(0{,}875) \\approx 0{,}1636\\text{ [Hart]}$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 6",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-83",
    "type": "mcq",
    "topic": "Lượng thông tin riêng",
    "prompt": "Một bộ tú lơ khơ gồm 52 quân bài, A rút ra một quân bài. Tìm lượng thông tin chứa trong biến cố A rút được quân 'Bích', giả thiết việc rút quân bài là hoàn toàn ngẫu nhiên và độc lập thống kê.",
    "options": [
      "1,386 [Hart]",
      "1,805 [Hart]",
      "0,364 [Hart]",
      "0,602 [Hart]"
    ],
    "correctIndex": 3,
    "explanation": "Bộ bài có 13 quân Bích trên tổng số 52 quân nên xác suất rút được quân Bích là $p = \\frac{13}{52} = \\frac{1}{4}$. Lượng thông tin tương ứng là $I = -\\lg\\left(\\frac{1}{4}\\right) = \\lg 4 \\approx 0{,}602\\text{ [Hart]}$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 8",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-84",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1,2\\}$ và $B = \\{b_j, p(b_j); j = 1,2\\}$. Cho biết $p(a_1) = \\frac{3}{8}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{15}{16}$. Tìm lượng thông tin $I(a_2/b_2)$.",
    "options": [
      "0,0457 [Nat]",
      "0,0536 [Nat]",
      "0,0392 [Nat]",
      "0,6743 [Nat]"
    ],
    "correctIndex": 2,
    "explanation": "Ta có $p(a_2) = \\frac{5}{8}$, $p(b_2) = \\frac{3}{8}\\cdot\\frac{1}{16} + \\frac{5}{8}\\cdot\\frac{15}{16} = \\frac{78}{128} = \\frac{39}{64}$, suy ra $p(a_2|b_2) = \\frac{75}{78} = \\frac{25}{26}$. Vậy $I(a_2/b_2) = -\\ln\\left(\\frac{25}{26}\\right) = \\ln\\left(\\frac{26}{25}\\right) \\approx 0{,}0392\\text{ [Nat]}$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 9",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-85",
    "type": "mcq",
    "topic": "Lượng thông tin tương hỗ",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1,2\\}$ và $B = \\{b_j, p(b_j); j = 1,2\\}$. Cho biết $p(a_1) = \\frac{5}{8}$, do có nhiễu nên xác suất thu đúng mỗi tin chỉ còn $\\frac{7}{8}$. Tính lượng thông tin tương hỗ $I(a_2 b_2)$.",
    "options": [
      "0,6684 [Nat]",
      "0,7672 [Nat]",
      "0,3574 [Nat]",
      "0,3216 [Nat]"
    ],
    "correctIndex": 1,
    "explanation": "Ta có $p(a_2) = \\frac{3}{8}$, $p(b_2) = \\frac{5}{8}\\cdot\\frac{1}{8} + \\frac{3}{8}\\cdot\\frac{7}{8} = \\frac{26}{64} = \\frac{13}{32}$. Suy ra $p(a_2|b_2) = \\frac{21}{26}$ và $I(a_2; b_2) = \\ln\\frac{p(a_2|b_2)}{p(a_2)} = \\ln\\frac{21/26}{3/8} = \\ln\\frac{28}{13} \\approx 0{,}7672\\text{ [Nat]}$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 10",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-86",
    "type": "mcq",
    "topic": "Lượng thông tin biến cố xác suất toàn phần",
    "prompt": "Một hộp linh kiện điện tử chứa các vi mạch (IC) cùng loại, trong đó $50\\%$ là do Trung Quốc sản xuất, $20\\%$ do Nhật Bản sản xuất, $30\\%$ do Mỹ sản xuất. Biết tỷ lệ IC hỏng của Trung Quốc là $4\\%$, của Nhật Bản là $5\\%$, của Mỹ là $2\\%$. Lấy ngẫu nhiên 1 IC để lắp mạch, tìm lượng thông tin về biến cố lấy phải IC hỏng.",
    "options": [
      "3,443 [Nat]",
      "3,324 [Nat]",
      "3,578 [Nat]",
      "3,654 [Nat]"
    ],
    "correctIndex": 1,
    "explanation": "Theo công thức xác suất toàn phần, xác suất lấy phải IC hỏng là $p(H) = 0{,}5\\cdot 0{,}04 + 0{,}2\\cdot 0{,}05 + 0{,}3\\cdot 0{,}02 = 0{,}02 + 0{,}01 + 0{,}006 = 0{,}036$. Lượng thông tin tương ứng là $I(H) = -\\ln(0{,}036) \\approx 3{,}324\\text{ [Nat]}$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 11",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-87",
    "type": "mcq",
    "topic": "Thông lượng của kênh",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1,2\\}$ và $B = \\{b_j, p(b_j); j = 1,2\\}$. Cho biết $p(a_1) = \\frac{3}{8}$, do có nhiễu nên xác suất thu đúng tin chỉ còn là $\\frac{15}{16}$. Tìm thông lượng kênh biết tốc độ truyền tin qua kênh là $1{,}5\\text{ Mbps}$.",
    "options": [
      "0,9945 Mbps",
      "0,6473 Mbps",
      "0,5468 Mbps",
      "0,4556 Mbps"
    ],
    "correctIndex": 0,
    "explanation": "Với kênh nhị phân đối xứng có xác suất đúng $\\frac{15}{16}$ (xác suất sai $\\frac{1}{16}$), ta có $H(B/A) = -\\frac{15}{16}\\log_2\\frac{15}{16} - \\frac{1}{16}\\log_2\\frac{1}{16} \\approx 0{,}337\\text{ Bit}$. Do đó thông lượng kênh là $C = v\\cdot(1 - H(B/A)) = 1{,}5\\times(1 - 0{,}337) = 0{,}9945\\text{ Mbps}$ (ảnh chụp bài làm đánh dấu nhầm đáp án 0,4556 Mbps).",
    "sourceRef": "Giữa kì 2024 L02 — Câu 12",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-88",
    "type": "mcq",
    "topic": "Thông lượng của kênh",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1,2\\}$ và $B = \\{b_j, p(b_j); j = 1,2\\}$. Do có nhiễu nên xác suất thu đúng tin chỉ còn là $15/16$. Cho biết tốc độ truyền tin qua kênh là $2{,}048\\text{ Mbps}$. Tìm thông lượng của kênh.",
    "options": [
      "1,357 (Mbps)",
      "1,257 (Mbps)",
      "1,347 (Mbps)",
      "1,247 (Mbps)"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $H(B/A) = h_2(15/16) \\approx 0{,}33729\\text{ Bit}$. Thông lượng kênh là $C = 2{,}048\\times(1 - 0{,}33729) \\approx 1{,}357\\text{ Mbps}$.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 7",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-89",
    "type": "mcq",
    "topic": "Entropy nguồn rời rạc",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu cho nguồn rời rạc như sau:\n$$\\begin{array}{c|ccccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} & a_{8} & a_{9} \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{32} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{array}$$\nTìm Entropie (độ dài trung bình tối ưu) của nguồn trên.",
    "options": [
      "2,276 (Dấu)",
      "2,256 (Dấu)",
      "2,156 (Dấu)",
      "2,286 (Dấu)"
    ],
    "correctIndex": 2,
    "explanation": "Ta tính $H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 2\\cdot\\frac{1}{16}\\cdot 4 + 3\\cdot\\frac{1}{32}\\cdot 5 + 2\\cdot\\frac{1}{64}\\cdot 6 = 0{,}5 + 0{,}5 + 0{,}5 + 0{,}46875 + 0{,}1875 = 2{,}15625\\text{ Dấu}$ (làm tròn theo đề là $2{,}156\\text{ Dấu}$).",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 17",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-90",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1,2\\}$ và $B = \\{b_j, p(b_j); j = 1,2\\}$. Cho biết $p(a_1) = 3/8$. Do có nhiễu nên xác suất thu đúng tin chỉ còn là $15/16$. Tìm lượng thông tin $I(a_2/b_1)$.",
    "options": [
      "3,3319 (Bit)",
      "3,3219 (Bit)",
      "3,3119 (Bit)",
      "3,3309 (Bit)"
    ],
    "correctIndex": 1,
    "explanation": "Với $p(a_1|b_1) = 0{,}9$, ta có $p(a_2|b_1) = 0{,}1$. Vậy $I(a_2/b_1) = -\\log_2(0{,}1) = \\log_2(10) \\approx 3{,}3219\\text{ Bit}$.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 29",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-91",
    "type": "mcq",
    "topic": "Lượng thông tin có điều kiện",
    "prompt": "Cho một kênh nhị phân đối xứng, đồng nhất, không nhớ, có nhiễu. Trường dấu lối vào và lối ra kênh là $A = \\{a_i, p(a_i); i = 1,2\\}$ và $B = \\{b_j, p(b_j); j = 1,2\\}$. Cho biết $p(a_1) = 3/8$. Do có nhiễu nên xác suất thu đúng tin chỉ còn là $15/16$. Tìm lượng thông tin $I(a_1/b_2)$.",
    "options": [
      "1,424 (Hart)",
      "1,404 (Hart)",
      "1,414 (Hart)",
      "1,434 (Hart)"
    ],
    "correctIndex": 2,
    "explanation": "Ta có $p(b_2) = \\frac{39}{64}$ và $p(a_1|b_2) = \\frac{3/8\\cdot 1/16}{39/64} = \\frac{1}{26}$. Suy ra $I(a_1/b_2) = -\\lg\\left(\\frac{1}{26}\\right) = \\lg 26 \\approx 1{,}4149\\text{ Hart}$ ($1{,}414\\text{ Hart}$).",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 30",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-92",
    "type": "mcq",
    "topic": "Entropy nguồn rời rạc",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu cho nguồn rời rạc như sau:\n$$\\begin{array}{c|ccccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} & a_{8} & a_{9} \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{array}$$\nTìm Entropie (độ dài trung bình tối ưu) của nguồn trên.",
    "options": [
      "2,433 (Dấu)",
      "2,443 (Dấu)",
      "2,333 (Dấu)",
      "2,343 (Dấu)"
    ],
    "correctIndex": 3,
    "explanation": "Ta tính $H(A) = \\frac{1}{2}\\cdot 1 + 2\\cdot\\frac{1}{8}\\cdot 3 + 3\\cdot\\frac{1}{16}\\cdot 4 + \\frac{1}{32}\\cdot 5 + 2\\cdot\\frac{1}{64}\\cdot 6 = 0{,}5 + 0{,}75 + 0{,}75 + 0{,}15625 + 0{,}1875 = 2{,}34375\\text{ Dấu}$ (theo đề là $2{,}343\\text{ Dấu}$).",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 36",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-93",
    "type": "mcq",
    "topic": "Entropy nguồn rời rạc (Hart)",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$\\begin{array}{c|ccccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} & a_{8} & a_{9} \\\\ \\hline p(a_i) & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{4} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} \\end{array}$$\nTìm Entropie của nguồn trên.",
    "options": [
      "0,7525 (Hart)",
      "0,7515 (Hart)",
      "0,7535 (Hart)",
      "0,7545 (Hart)"
    ],
    "correctIndex": 0,
    "explanation": "Theo đơn vị Bit: $H(A) = 3\\cdot\\frac{1}{4}\\cdot 2 + \\frac{1}{8}\\cdot 3 + \\frac{1}{16}\\cdot 4 + 4\\cdot\\frac{1}{64}\\cdot 6 = 1{,}5 + 0{,}375 + 0{,}25 + 0{,}375 = 2{,}5\\text{ Bit}$. Đổi sang Hart: $H(A) = 2{,}5\\times\\lg 2 \\approx 0{,}75257\\text{ Hart}$ ($0{,}7525\\text{ Hart}$).",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 38",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch2-exam-94",
    "type": "mcq",
    "topic": "Entropy nguồn rời rạc (Hart)",
    "prompt": "Một nguồn rời rạc được cho như sau:\n$$\\begin{array}{c|ccccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} & a_{8} & a_{9} \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{32} & \\frac{1}{32} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{array}$$\nTìm Entropie của nguồn trên.",
    "options": [
      "0,6877 (Hart)",
      "0,6857 (Hart)",
      "0,6867 (Hart)",
      "0,6847 (Hart)"
    ],
    "correctIndex": 2,
    "explanation": "Theo đơn vị Bit: $H(A) = \\frac{1}{2}\\cdot 1 + 3\\cdot\\frac{1}{8}\\cdot 3 + 3\\cdot\\frac{1}{32}\\cdot 5 + 2\\cdot\\frac{1}{64}\\cdot 6 = 0{,}5 + 1{,}125 + 0{,}46875 + 0{,}1875 = 2{,}28125\\text{ Bit}$. Đổi sang Hart: $H(A) = 2{,}28125\\times\\lg 2 \\approx 0{,}68672\\text{ Hart}$ ($0{,}6867\\text{ Hart}$).",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 39",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  }
];
