import type { QuizQuestion } from '../types/course';
import type { ExamQuizMetaMap } from './examMeta';

export const chapter3ExistingMeta: ExamQuizMetaMap = {
  "ch3-q-1": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Đọc các bit từ trái sang phải $(a_0, a_1, a_2, a_3, a_4) = (1, 1, 0, 1, 0)$ ta có $a(x) = 1\\cdot x^0 + 1\\cdot x^1 + 0\\cdot x^2 + 1\\cdot x^3 + 0\\cdot x^4 = 1 + x + x^3$."
  },
  "ch3-q-2": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo định nghĩa trong giáo trình và lý thuyết môn học, Prefix của một tổ hợp mã là phần còn lại sau khi bỏ đi ký hiệu cuối cùng: bỏ bit `1` cuối của `1011001` được `101100`."
  },
  "ch3-q-3": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Chia $1 + x + x^4 + x^6$ cho $1 + x^2 + x^3$ trên $GF(2)$ được dư $r(x) = x$ ($W=1$), tương ứng véc-tơ sai `0100000`."
  },
  "ch3-q-4": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 3.pdf tr.10 và lý thuyết môn học, mã được phân loại theo cả 3 tiêu chí: độ dư, độ dài từ mã và cơ số của bộ mã."
  },
  "ch3-q-5": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Chia $x + x^2 + x^4 + x^5$ cho $1 + x^2 + x^3$ được dư $r(x) = x \\leftrightarrow 0100000$. Cộng mod 2 với `0110110` cho kết quả `0010110`."
  },
  "ch3-q-6": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$u \\cdot G = 1\\cdot(1011100) \\oplus 1\\cdot(0101110) \\oplus 0\\cdot(0010111) = 1110010$."
  },
  "ch3-q-7": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Cộng mod 2 từng vị trí: `01011101` $\\oplus$ `10010010` $=$ `11001111`, có đúng 6 bit `1` (khác nhau tại các vị trí 1, 2, 5, 6, 7, 8) nên $d = 6$."
  },
  "ch3-q-8": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$g(x) = 1 + 0x + x^2 + x^3 + x^4 \\leftrightarrow 1011100$. Dịch vòng phải 1 bit được `0101110`, dịch thêm 1 bit được `0010111`."
  },
  "ch3-q-9": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$a_i(x) = x \\implies x^4 a_i(x) = x^5$. Chia $x^5$ cho $g(x)$ dư $r(x) = 1 + x + x^2 \\leftrightarrow 1110$, ghép $f(x) = r(x) + x^4 a_i(x) \\leftrightarrow 1110010$."
  },
  "ch3-q-10": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "A có `01` là đầu của `011`; C có `001` là đầu của `0010`; D có `01` là đầu của `010`. Chỉ B (`11, 10, 01, 001, 0001, 0000`) thỏa tính Prefix."
  },
  "ch3-q-11": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo lý thuyết môn học và Chương 3.pdf tr.22–27, khả năng phát hiện/sửa sai quyết định bởi $d_0$, từ đó ràng buộc số dấu kiểm tra $r$ và số dấu mang tin $k$."
  },
  "ch3-q-12": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Vì mọi xác suất đều có dạng $2^{-n_i}$, ta có $L = H(A) = \\frac{1}{2}(1) + \\frac{1}{4}(2) + \\frac{3}{16}(4) + \\frac{1}{32}(5) + \\frac{1}{64}(6) + \\frac{2}{128}(7) = 2,109375 \\approx 2,109$ (Dấu)."
  },
  "ch3-q-13": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Trong phương án B, từ mã `0` là phần đầu của từ mã `011` nên vi phạm điều kiện Prefix."
  },
  "ch3-q-14": {
    "sourceRef": "Chương 3.pdf tr.32–33",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Đính chính câu bẫy trong lý thuyết môn học: $g(x)$ là ước của $x^n + 1$ (không phải $x^{n+1}$), luôn có $g_0 = 1$, và bậc $r = n - k$ là số dấu kiểm tra (không phải số dấu mang tin)."
  },
  "ch3-q-15": {
    "sourceRef": "Chương 3.pdf tr.39",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo lời giải bài tập Chương 3.pdf tr.39, dịch phải 3 lần $\\beta_2 = 1001010 \\to 0101001$ chia $g(x)$ dư $1$, sửa bit này và dịch trái 3 lần cho từ mã đúng `1001110` (sai tại $a_4$)."
  },
  "ch3-q-16": {
    "sourceRef": "Chương 3.pdf tr.31",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Chương 3.pdf tr.31: $x\\cdot(a_0 + a_1 x + \\dots + a_{n-1}x^{n-1}) \\bmod (x^n+1) = a_{n-1} + a_0 x + \\dots + a_{n-2}x^{n-1}$, tức bit đứng đầu nhảy về cuối và cả dãy dịch vòng sang PHẢI 1 bit."
  },
  "ch3-q-17": {
    "sourceRef": "Chương 3.pdf tr.34",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Do $r(x)$ có bậc $\\le r-1$ tương ứng $a_0\\dots a_{r-1}$ (bên trái) và $x^r a_i(x)$ ứng với $a_r\\dots a_{n-1}$ (bên phải), nên $r$ bit kiểm tra ở bên trái và $k$ bit mang tin ở bên phải."
  },
  "ch3-q-18": {
    "sourceRef": "Chương 3.pdf tr.23",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo Định lý 3 (Chương 3.pdf tr.23): $d_0 \\ge \\delta + t + 1 = 3 + 1 + 1 = 5$."
  },
  "ch3-q-19": {
    "sourceRef": "Chương 3.pdf tr.21",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$N_0 = 2^7 = 128$, số từ mã dùng $N = 2^4 = 16 \\implies$ số tổ hợp mã cấm $N_0 - N = 128 - 16 = 112$."
  },
  "ch3-q-20": {
    "sourceRef": "Chương 3.pdf tr.26",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Theo công thức (3.7) với $T = n$: $2^n \\ge 2^k(1+n) \\iff 2^{n-k} = 2^r \\ge 1 + n$."
  },
  "ch3-q-21": {
    "sourceRef": "Chương 3.pdf tr.13–14",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Khi mọi $p(a_i) = m^{-n_i}$, giới hạn dưới của Định lý Shannon đạt dấu bằng: $L = H(A)/\\log_2 m$ (với $m=2$ là $L = H(A)$)."
  },
  "ch3-q-22": {
    "sourceRef": "Chương 3.pdf tr.15",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Ghép $a_3(0.125)$ (trên `1`) và $a_4(0.125)$ (dưới `0`) $\\to 0.25$; ghép $a_2(0.25)$ (trên `1`) với nút $0.25$ (dưới `0`) $\\to 0.5$; ghép $a_1(0.5)$ (trên `1`) với nút $0.5$ (dưới `0`) $\\to 1.0$. Đọc từ gốc về $a_3$: `0` $\\to$ `0` $\\to$ `1` = `001`."
  },
  "ch3-q-23": {
    "sourceRef": "Chương 3.pdf tr.5",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Vì $s = m^n = 2^4 = 16$, theo (3.1) ta có $H(A)_{\\max} = H(V)_{\\max} = 4\\text{ Bit} \\implies D_m = 0$."
  },
  "ch3-q-24": {
    "sourceRef": "Ôn tập theo Slide Chương 3.pdf",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Các hệ số từ $x^0$ đến $x^5$ là $(a_0, a_1, a_2, a_3, a_4, a_5) = (1, 1, 0, 1, 0, 1) \\to$ `110101`."
  },
  "ch3-q-25": {
    "sourceRef": "Ôn tập 2023-2024",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "Chia $1 + x^2 + x^5$ cho $1 + x + x^3$ được dư $r(x) = x \\leftrightarrow 0100000$. Cộng mod 2 với `1010010` cho `1110010`."
  },
  "ch3-q-26": {
    "sourceRef": "ôn tập/CÂU HỎI ÔN TẬP 2023,2024.docx Câu 2c",
    "examTags": [
      "Ôn từ Slide"
    ],
    "sourceKind": "slide",
    "explanation": "$a_i(x) = 1 + x + x^2 \\implies x^3 a_i(x) = x^3 + x^4 + x^5$. Chia $(x^5 + x^4 + x^3)$ cho $(x^3 + x + 1)$ trên $GF(2)$ được thương $x^2 + x$ và phần dư $r(x) = x \\leftrightarrow 010$. Ghép $r(x) + x^3 a_i(x) = x + x^3 + x^4 + x^5 \\leftrightarrow 0101110$."
  }
};

export const chapter3ExamQuizzes: QuizQuestion[] = [
  {
    "id": "ch3-exam-1",
    "type": "short-answer",
    "topic": "Mã Cyclic (7,4)",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh được cho như sau: $g(x) = 1 + x^2 + x^3$. Tìm véc tơ sai khi phía thu nhận được tổ hợp mã `1100101`.\nGhi chú: Điền đáp án ở dạng nhị phân. Ví dụ: 0100100",
    "acceptedAnswers": [
      "0100000"
    ],
    "explanation": "Theo quy ước LSB-first ($a_0$ bên trái): `1100101` $\\leftrightarrow f'(x) = 1 + x + x^4 + x^6$. Chia $f'(x)$ cho $g(x) = 1 + x^2 + x^3$ trên $GF(2)$ được phần dư $s(x) = x$, trùng với dư của $x^1$ khi chia cho $g(x)$ (tức lỗi ở vị trí bit $a_1$, 0-based). Vậy véc tơ sai là `0100000`.",
    "sourceRef": "Đề thi mẫu — Câu 1",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-2",
    "type": "mcq",
    "topic": "Prefix của từ mã",
    "prompt": "Prefix của từ mã $\\alpha_i^7 = 1011001$ là:",
    "options": [
      "101100",
      "110110",
      "011011",
      "011001"
    ],
    "correctIndex": 0,
    "explanation": "Prefix (tiền tố) của một từ mã là phần đầu đứng trước của từ mã đó; với `1011001`, bỏ bit cuối thu được tiền tố độ dài 6 là `101100`.",
    "sourceRef": "Đề thi mẫu — Câu 4; Đề thi (7.jpg) — Câu 7",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-3",
    "type": "mcq",
    "topic": "Phân loại mã",
    "prompt": "Bạn hãy cho biết các cách có thể để phân loại mã?",
    "options": [
      "Phân loại theo độ dư của bộ mã.",
      "Phân loại theo độ dài từ mã",
      "Phân loại theo cơ số của bộ mã.",
      "Tất cả các phương án trên."
    ],
    "correctIndex": 3,
    "explanation": "Các bộ mã có thể được phân loại theo độ dư (không dư / có dư), theo độ dài từ mã (đều / không đều), và theo cơ số của bộ mã (nhị phân / $m$-phân).",
    "sourceRef": "Đề thi mẫu — Câu 9",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-4",
    "type": "short-answer",
    "topic": "Sửa sai Cyclic (7,4)",
    "prompt": "Cho bộ mã sửa sai Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x^2 + x^3$. Tìm tổ hợp mã đúng khi phía thu nhận được tổ hợp mã `0110110`.\nGhi chú: Điền đáp án ở dạng nhị phân. Ví dụ: 0100100",
    "acceptedAnswers": [
      "0010110"
    ],
    "explanation": "Theo quy ước LSB-first: `0110110` $\\leftrightarrow x + x^2 + x^4 + x^5$. Chia cho $g(x) = 1 + x^2 + x^3$ được véc tơ sai `0100000` (lỗi tại bit vị trí $a_{1}$). Cộng mod 2 cho tổ hợp mã đúng `0010110`.",
    "sourceRef": "Đề thi mẫu — Câu 10",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-5",
    "type": "short-answer",
    "topic": "Ma trận sinh mã Cyclic (7,3)",
    "prompt": "Cho bộ mã Cyclic $(7,3)$ có ma trận sinh như sau:\n$$G = \\begin{bmatrix} 1 & 0 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 1 \\end{bmatrix}$$\nXác định từ mã ứng với tổ hợp dấu mang tin `110`.\nGhi chú: Điền đáp án ở dạng số nhị phân. Ví dụ: 0110010",
    "acceptedAnswers": [
      "1110010"
    ],
    "explanation": "Từ mã $\\mathbf{c} = [1, 1, 0] \\cdot G = \\mathbf{g}_1 \\oplus \\mathbf{g}_2 = 1011100 \\oplus 0101110 = 1110010$.",
    "sourceRef": "Đề thi mẫu — Câu 11",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-6",
    "type": "short-answer",
    "topic": "Khoảng cách Hamming",
    "prompt": "Cho hai từ mã $\\alpha_i^8 = 01011101$, $\\alpha_j^8 = 10010010$. Hãy cho biết khoảng cách giữa hai từ mã trên.\nGhi chú: Điền đáp án ở dạng số thập phân. Ví dụ: 4",
    "acceptedAnswers": [
      "6"
    ],
    "explanation": "So sánh từng bit giữa `01011101` và `10010010`: khác nhau ở 6 vị trí (chỉ giống nhau ở bit 3 và bit 4 tính từ trái, 1-based). Vậy $d(\\alpha_i^8, \\alpha_j^8) = 6$.",
    "sourceRef": "Đề thi mẫu — Câu 14; Đề thi (24.jpg) — Câu 24",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-7",
    "type": "mcq",
    "topic": "Ma trận sinh mã Cyclic (7,3)",
    "prompt": "Xác định ma trận sinh cho mã Cyclic $(7,3)$ có đa thức sinh:\n$$g(x) = 1 + x^2 + x^3 + x^4$$",
    "options": [
      "$\\begin{bmatrix} 1 & 0 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 0 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 0 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & 1 & 0 \\\\ 1 & 0 & 0 & 0 & 1 & 1 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 0 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 1 \\end{bmatrix}$"
    ],
    "correctIndex": 3,
    "explanation": "Theo quy ước LSB-first, $g(x) = 1 + x^2 + x^3 + x^4$ ứng với hàng 1 là `1011100`. Dịch phải 1 và 2 vị trí ($xg(x)$, $x^2g(x)$) được hàng 2 `0101110` và hàng 3 `0010111` (phương án D).",
    "sourceRef": "Đề thi mẫu — Câu 17",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-8",
    "type": "short-answer",
    "topic": "Mã hóa Cyclic (7,3)",
    "prompt": "Cho bộ mã sửa sai Cyclic $(7,3)$ có đa thức sinh $g(x) = 1 + x^2 + x^3 + x^4$. Tìm từ mã ứng với tổ hợp các dấu mang tin `010`.\nGhi chú: Điền đáp án ở dạng số nhị phân. Ví dụ: 0011010",
    "acceptedAnswers": [
      "1110010"
    ],
    "explanation": "Với quy ước LSB-first: dấu mang tin `010` $\\leftrightarrow a_i(x) = x \\implies x^4 a_i(x) = x^5$. Chia $x^5$ cho $g(x) = 1 + x^2 + x^3 + x^4$ được dư $r(x) = x + x^3$ (`0101`). Ghép phần dư bên trái và dấu mang tin bên phải thu được `1110010`.",
    "sourceRef": "Đề thi mẫu — Câu 20; Đề thi K17 — Câu 10",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-9",
    "type": "mcq",
    "topic": "Điều kiện bộ mã giải mã duy nhất",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "11, 10, 01, 011, 0001, 0000.",
      "11, 10, 01, 001, 0001, 0000.",
      "11, 10, 01, 001, 0010, 0000.",
      "11, 10, 01, 010, 0001, 0000."
    ],
    "correctIndex": 1,
    "explanation": "Bộ mã B thỏa điều kiện prefix (không có từ mã nào là tiền tố của từ mã khác) và bất đẳng thức Kraft $\\sum 2^{-n_i} = 3\\cdot 2^{-2} + 2^{-3} + 2\\cdot 2^{-4} = 1$. Các bộ mã A, C, D đều vi phạm tính prefix (`01` là tiền tố của `011`/`010`; `001` là tiền tố của `0010`).",
    "sourceRef": "Đề thi mẫu — Câu 22; Đề thi (37.jpg) — Câu 37",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-10",
    "type": "mcq",
    "topic": "Mã khống chế sai",
    "prompt": "Với bộ mã có khả năng phát hiện và sửa sai cho trước, việc chọn số dấu mang tin phụ thuộc vào tham số nào sau đây?",
    "options": [
      "Khoảng cách cực tiểu",
      "Phương pháp phân hoạch các từ mã.",
      "Độ dài từ mã.",
      "Số tin cần mã hóa."
    ],
    "correctIndex": 3,
    "explanation": "Số dấu mang tin $k$ được xác định từ số lượng tin $S$ cần mã hóa ($k \\ge \\lceil \\log_m S \\rceil$); còn số dấu kiểm tra $r$ mới phụ thuộc khả năng phát hiện/sửa sai ($d_{\\min}$).",
    "sourceRef": "Đề thi mẫu — Câu 27",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-11",
    "type": "mcq",
    "topic": "Biểu diễn đa thức từ mã",
    "prompt": "Khi biểu diễn đa thức cho từ mã $\\alpha_i^5 = 11010$ ta sẽ được đa thức nào sau đây?",
    "options": [
      "$\\alpha_i(x) = 1 + x + x^3$",
      "$\\alpha_i(x) = x^2 + x^4$",
      "$\\alpha_i(x) = x^3 + x^5$",
      "$\\alpha_i(x) = x + x^2 + x^4$"
    ],
    "correctIndex": 0,
    "explanation": "Theo quy ước LSB-first ($a_0$ bên trái): `11010` $\\leftrightarrow 1\\cdot x^0 + 1\\cdot x^1 + 0\\cdot x^2 + 1\\cdot x^3 + 0\\cdot x^4 = 1 + x + x^3$.",
    "sourceRef": "Đề thi mẫu — Câu 29",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-12",
    "type": "short-answer",
    "topic": "Mã Huffman",
    "prompt": "Cho nguồn tin gồm các tin như sau:\n$$\\begin{pmatrix} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 & a_8 \\\\ \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{8} & \\frac{1}{32} & \\frac{1}{32} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{pmatrix}$$\nTheo phương thức lập mã Huffman với quy ước nhánh trên là `1` nhánh dưới là `0`. Hãy cho biết từ mã dùng để mã hóa cho tin $a_7$.\nGhi chú: Điền đáp án ở dạng số nhị phân. Ví dụ: 011001",
    "acceptedAnswers": [
      "000101"
    ],
    "explanation": "Sắp xếp giảm dần xác suất và gộp lần lượt hai xác suất nhỏ nhất (nhánh trên gán `1`, nhánh dưới gán `0`), tin $a_7$ ($1/64$) nhận được từ mã `000101`.",
    "sourceRef": "Đề thi mẫu — Câu 38",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-13",
    "type": "mcq",
    "topic": "Điều kiện bộ mã giải mã duy nhất",
    "prompt": "Bộ mã nào sau đây KHÔNG được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "0, 100, 101, 110, 1110, 1111.",
      "0, 100, 011, 110, 1110, 1111.",
      "1, 00, 010, 0110, 0111.",
      "0, 11, 101, 1000, 1001."
    ],
    "correctIndex": 1,
    "explanation": "Trong phương án B, từ mã `0` là tiền tố (prefix) của `011`, nên không thỏa mãn tính prefix và không giải mã duy nhất tức thời được. Ba bộ mã còn lại đều thỏa mãn prefix và Kraft.",
    "sourceRef": "Đề thi mẫu — Câu 39",
    "examTags": [
      "Đề thi mẫu"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-14",
    "type": "mcq",
    "topic": "Đa thức sinh mã Cyclic",
    "prompt": "Thuộc tính của đa thức sinh của một bộ mã Cyclic $C(n,k)$?",
    "options": [
      "Đa thức sinh là một nhân tử của nhị thức $x^{n+1}$.",
      "Thành phần tự do của đa thức sinh luôn bằng 1.",
      "Bậc cao nhất của đa thức sinh xác định số dấu mang tin của bộ mã.",
      "Tất cả phương án trên."
    ],
    "correctIndex": 1,
    "explanation": "Lưu ý errata của đề gốc: (A) viết nhầm $x^{n+1}$ (đúng phải là ước của $x^n + 1$), (C) sai vì bậc cao nhất của $g(x)$ là $r = n - k$ (số dấu *kiểm tra*, không phải số dấu mang tin $k$). Do đó chỉ có (B) đúng: hệ số tự do của $g(x)$ luôn bằng 1.",
    "sourceRef": "Đề thi mẫu — Câu 40; Đề thi K17 — Câu 8",
    "examTags": [
      "Đề thi mẫu",
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-15",
    "type": "mcq",
    "topic": "Khả năng chống nhiễu của bộ mã đều",
    "prompt": "Khả năng chống nhiễu của bộ mã đều phụ thuộc vào nhân tố cụ thể nào sau đây?",
    "options": [
      "Khoảng cách mã.",
      "Độ dư của bộ mã.",
      "Phương pháp phân hoạch các từ mã.",
      "Cả 3 phương án trên."
    ],
    "correctIndex": 0,
    "explanation": "Theo lý thuyết mã khống chế sai (Chương 3) và đáp án chuẩn lớp thầy Đoàn, khả năng phát hiện sai ($e_p = d_{\\min} - 1$) và sửa sai ($e_s = \\lfloor (d_{\\min} - 1)/2 \\rfloor$) của bộ mã đều phụ thuộc trực tiếp vào **khoảng cách mã** tối thiểu $d_{\\min}$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 4; Đề cương K16 (Đề 5) — Câu 25; Đề thi K16 — Câu 21; Thi giữa kì (18.png) — Câu 29; Giữa kì 2024 L06 — Câu 13",
    "examTags": [
      "Đề cương K16",
      "Đề thi K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-16",
    "type": "mcq",
    "topic": "Mã hóa thống kê tối ưu",
    "prompt": "Khi truyền tin trên kênh không nhiễu, sử dụng phương pháp mã hóa thống kê tối ưu cho một nguồn rời rạc biết: $p(a_1) = 0{,}25\\,(1/4)$; $p(a_2) = 0{,}25\\,(1/4)$; $p(a_4) = 0{,}25\\,(1/4)$; $p(a_5) = 0{,}03125$; $p(a_6) = 0{,}0078125$; $p(a_7) = 0{,}03125$; $p(a_9) = 0{,}015625$; $p(a_{10}) = 0{,}015625$; $p(a_{11}) = 0{,}0078125$. Tìm phân bố xác suất của hai tin còn lại để phép mã hóa có tính kinh tế cao nhất.",
    "options": [
      "$p(a_i) = 0{,}0078125$ và $p(a_j) = 0{,}1328125$",
      "$p(a_i) = 0{,}125$ và $p(a_j) = 0{,}015625$",
      "$p(a_i) = 0{,}03125$ và $p(a_j) = 0{,}109375$",
      "$p(a_i) = 0{,}0625$ và $p(a_j) = 0{,}078125$"
    ],
    "correctIndex": 1,
    "explanation": "Tổng xác suất 9 tin đã cho là $3\\cdot 0{,}25 + 2\\cdot 0{,}03125 + 2\\cdot 0{,}015625 + 2\\cdot 0{,}0078125 = 0{,}859375$. Tổng xác suất hai tin còn lại bằng $1 - 0{,}859375 = 0{,}140625 = \\frac{9}{64}$. Để phép mã hóa đạt tính kinh tế cao nhất ($L_{\\text{tb}} = H(A)$), mọi xác suất phải có dạng $2^{-k}$, do đó $\\frac{9}{64} = \\frac{1}{8} + \\frac{1}{64} = 0{,}125 + 0{,}015625$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 5; Đề cương K16 (Đề 5) — Câu 3; Thi giữa kì (15.png, 16.png) — Câu 25; Giữa kì 2024 L06 — Câu 30",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-17",
    "type": "mcq",
    "topic": "Mã hóa hệ thống Cyclic (7,4)",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x + x^3$. Tìm từ mã ứng với tin có tổ hợp các dấu mang tin là $1011$ (theo quy ước bit kiểm tra ở bên trái).",
    "options": [
      "1001011",
      "0101011",
      "1101011",
      "1011011"
    ],
    "correctIndex": 0,
    "explanation": "Theo quy ước LSB-first (bit kiểm tra bên trái), tổ hợp mang tin $1011$ ứng với $m(x) = 1 + x^2 + x^3$. Nhân với $x^{n-k} = x^3$ được $x^3 m(x) = x^3 + x^5 + x^6$. Chia $x^3 + x^5 + x^6$ cho $g(x) = 1 + x + x^3$ trên $\\text{GF}(2)$ được phần dư $r(x) = 1$ (tức $100$). Ghép phần kiểm tra bên trái và phần tin bên phải thu được từ mã $1001011$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 11; Đề cương K16 (Đề 5) — Câu 26",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-18",
    "type": "mcq",
    "topic": "Điều kiện thiết lập bộ mã",
    "prompt": "Điều kiện của việc thiết lập một bộ mã là gì?",
    "options": [
      "Giải mã được và giải đúng một cách duy nhất.",
      "Bộ mã phải có tính Prefix.",
      "Bộ mã có tính không phủ nhau.",
      "Cả 3 đáp án trên."
    ],
    "correctIndex": 3,
    "explanation": "Để bộ mã sử dụng được, các từ mã phải không phủ nhau (thỏa mãn tính chất Prefix: không có từ mã nào là phần đầu của từ mã khác), nhờ đó đảm bảo giải mã được và giải đúng một cách duy nhất.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 15; Đề cương K16 (Đề 5) — Câu 1",
    "examTags": [
      "Đề cương K16"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-19",
    "type": "mcq",
    "topic": "Giải mã và tìm véc tơ sai mã Cyclic (7,4)",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x + x^3$. Tìm véc tơ sai khi phía thu nhận được tổ hợp mã $1010010$ (theo quy ước LSB-first).",
    "options": [
      "0010000",
      "0001000",
      "0100000",
      "1000000"
    ],
    "correctIndex": 2,
    "explanation": "Theo quy ước LSB-first, tổ hợp thu $1010010$ ứng với $y(x) = 1 + x^2 + x^5$. Chia $y(x)$ cho $g(x) = 1 + x + x^3$ trên $\\text{GF}(2)$: $x^5 + x^2 + 1 = (x^2 + 1)(x^3 + x + 1) + x$, nên hội chứng (syndrome) là $s(x) = x$. Phần dư ứng với lỗi tại $x^1$, do đó véc tơ sai là $e(x) = x \\leftrightarrow 0100000$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 18; Đề cương K16 (Đề 5) — Câu 10; Thi giữa kì (3.png, 4.png) — Câu 6; Giữa kì 2024 L06 — Câu 36",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-20",
    "type": "mcq",
    "topic": "Độ dài trung bình từ mã tối ưu",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu. Tìm độ dài trung bình của từ mã khi mã hóa cho các tin của nguồn rời rạc sau:\n$$A = \\begin{array}{c|ccccccccc} a_i & a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 & a_8 & a_9 \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} \\end{array}$$",
    "options": [
      "2,145 Bit",
      "2,115 Bit",
      "2,135 Bit",
      "2,125 Bit"
    ],
    "correctIndex": 3,
    "explanation": "Vì mọi xác suất đều có dạng $p(a_i) = 2^{-n_i}$ với $n = (1, 2, 4, 4, 4, 6, 6, 6, 6)$, mã hóa thống kê tối ưu gán độ dài từ mã đúng bằng $n_i$, nên độ dài trung bình bằng chính entropy nguồn: $L_{\\text{tb}} = H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 3\\cdot\\frac{1}{16}\\cdot 4 + 4\\cdot\\frac{1}{64}\\cdot 6 = 2{,}125\\text{ Bit}$.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 20; Đề cương K16 (Đề 5) — Câu 30; Thi giữa kì (14.png) — Câu 23",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-21",
    "type": "mcq",
    "topic": "Điều kiện Prefix của bộ mã",
    "prompt": "Bộ mã nào sau đây không được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "0, 01, 001, 0001, 0000.",
      "0, 11, 100, 1010, 1011.",
      "1, 00, 011, 0101, 0100.",
      "0, 10, 110, 0110, 1101."
    ],
    "correctIndex": 3,
    "explanation": "Bộ mã `0, 10, 110, 0110, 1101` vi phạm tính Prefix (`0` là phần đầu của `0110`, đồng thời `110` là phần đầu của `1101`) và không thể giải mã duy nhất (chuỗi `0110` vừa tách được thành `0` + `110`, vừa là `0110`), khớp với đáp án chính thức của lớp thầy Đoàn.",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 21; Đề cương K16 (Đề 5) — Câu 19; Thi giữa kì (10.png) — Câu 16",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-22",
    "type": "mcq",
    "topic": "Nhận dạng bộ mã Prefix hợp lệ",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "0, 10, 110, 1110, 11110.",
      "0, 10, 110, 0110, 11010.",
      "01, 110, 101, 1011, 1110.",
      "0, 10, 110, 1010, 01011."
    ],
    "correctIndex": 0,
    "explanation": "Bộ mã `0, 10, 110, 1110, 11110` thỏa mãn tính chất Prefix (không có từ mã nào là tiền tố của từ mã khác), nên giải mã được duy nhất. Ba bộ mã còn lại đều vi phạm Prefix (`0` là tiền tố của `0110`/`01011`; `101` là tiền tố của `1011`).",
    "sourceRef": "Đáp án lớp thầy Đoàn — Câu 30; Ôn tập 2023–2024 — B.2.a; Đề cương K16 (Đề 5) — Câu 20; Thi giữa kì (7.png, 8.png) — Câu 12; Giữa kì 2024 L06 — Câu 27",
    "examTags": [
      "Đề cương K16",
      "Thi giữa kì",
      "Giữa kì 2024 L06",
      "Ôn tập 2023–2024"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-23",
    "type": "mcq",
    "topic": "Phương pháp biểu diễn mã",
    "prompt": "Những phương pháp biểu diễn mã nào có thể cho ta nhận ra nguyên tắc của việc mã hóa và giải mã?",
    "options": [
      "Đồ hình cây mã.",
      "Đồ hình kết cấu.",
      "Bảng đối chiếu mã.",
      "Cả 3 phương án trên."
    ],
    "correctIndex": 0,
    "explanation": "Theo giáo trình Chương 3 (mục 3.1.4 & 3.2.3), **đồ hình cây mã** thể hiện trực quan quy tắc phân nhánh từ gốc tới các nút lá, giúp nhận ra nguyên tắc lập mã và giải mã.",
    "sourceRef": "Đề thi K16 — Câu 2; Giữa kì 2024 L06 — Câu 5; Đề cuối kì 2021-2022 — Câu 10",
    "examTags": [
      "Đề thi K16",
      "Giữa kì 2024 L06",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-24",
    "type": "short-answer",
    "topic": "Mã hóa Cyclic bằng ma trận sinh",
    "prompt": "Cho bộ mã Cyclic $(7,4)$ có ma trận sinh như sau:\n$$G = \\left[\\begin{array}{ccccccc} 1 & 0 & 1 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 & 0 & 1 & 1 \\end{array}\\right]$$\nXác định từ mã ứng với tổ hợp dấu mang tin $0011$ (điền đáp án ở dạng số nhị phân).",
    "acceptedAnswers": [
      "0011101"
    ],
    "explanation": "Từ mã được tính bằng $c = m \\cdot G$ trên $GF(2)$ với $m = (0, 0, 1, 1)$, tức cộng modulo 2 hàng 3 và hàng 4 của $G$: $0010110 \\oplus 0001011 = 0011101$.",
    "sourceRef": "Đề thi K17 — Câu 2",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-25",
    "type": "mcq",
    "topic": "Tiền tố (Prefix) của từ mã",
    "prompt": "Prefix của từ mã $\\alpha_i^7 = 1001011$ là giá trị nào sau đây?",
    "options": [
      "110100",
      "001011",
      "100101",
      "110101"
    ],
    "correctIndex": 2,
    "explanation": "Prefix (tiền tố) của một từ mã là phần đầu (các bit tính từ bên trái) của từ mã đó. Với $\\alpha_i^7 = 1001011$, tiền tố độ dài 6 là $100101$.",
    "sourceRef": "Đề thi K17 — Câu 9",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-26",
    "type": "mcq",
    "topic": "Hệ số nén tin của nguồn rời rạc",
    "prompt": "Cho một nguồn rời rạc:\n$$A = \\left(\\begin{array}{ccccccc} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 \\\\ \\frac{1}{2} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} \\end{array}\\right)$$\nTìm hệ số nén tin $\\mu_1$ của nguồn rời rạc trên.",
    "options": [
      "80,15%",
      "80,75%",
      "80,58%",
      "80,55%"
    ],
    "correctIndex": 0,
    "explanation": "Ta có $H(A) = \\frac{1}{2}\\cdot 1 + 2\\cdot\\frac{1}{8}\\cdot 3 + 4\\cdot\\frac{1}{16}\\cdot 4 = 2{,}25\\text{ Bit}$ và $H_{\\max} = \\log_2 7 \\approx 2{,}80735\\text{ Bit}$. Hệ số nén tin là $\\mu_1 = \\frac{H(A)}{\\log_2 7} = \\frac{2{,}25}{2{,}80735} \\approx 80{,}15\\%$.",
    "sourceRef": "Đề thi K17 — Câu 15",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-27",
    "type": "mcq",
    "topic": "Mã hóa thống kê tối ưu",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu cho một nguồn rời rạc $A = \\{a_i, p(a_i);\\; i = 1 \\div 9\\}$. Cho biết: $p(a_1) = 0{,}5$; $p(a_2) = 0{,}25$; $p(a_3) = 0{,}0625$; $p(a_4) = 0{,}0625$; $p(a_5) = 0{,}03125$; $p(a_6) = 0{,}015625$; $p(a_7) = 0{,}0078125$. Tìm xác suất của các tin còn lại để phép mã hóa có tính kinh tế cao nhất.",
    "options": [
      "$p(a_i) = 0{,}125$ và $p(a_j) = 0{,}006125$",
      "$p(a_i) = 0{,}03125$ và $p(a_j) = 0{,}014275$",
      "$p(a_i) = 0{,}0625$ và $p(a_j) = 0{,}0078125$",
      "$p(a_i) = 0{,}125$ và $p(a_j) = 0{,}0079425$"
    ],
    "correctIndex": 2,
    "explanation": "Tổng xác suất 7 tin đã biết bằng $0{,}5 + 0{,}25 + 2\\cdot 0{,}0625 + 0{,}03125 + 0{,}015625 + 0{,}0078125 = 0{,}9296875$. Phần còn lại là $1 - 0{,}9296875 = 0{,}0703125 = 0{,}0625 + 0{,}0078125$ (cả hai đều có dạng $2^{-k}$ để đạt tính kinh tế tối ưu).",
    "sourceRef": "Đề thi K17 — Câu 16",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-28",
    "type": "mcq",
    "topic": "Biểu diễn đa thức của từ mã",
    "prompt": "Khi biểu diễn đa thức cho từ mã $\\alpha_i^6 = 110101$ ta sẽ được đa thức nào sau đây?",
    "options": [
      "$\\alpha_i(x) = x^2 + x^4$",
      "$\\alpha_i(x) = x^3 + x^5$",
      "$\\alpha_i(x) = x + x^2 + x^4 + x^6$",
      "$\\alpha_i(x) = 1 + x + x^3 + x^5$"
    ],
    "correctIndex": 3,
    "explanation": "Theo quy ước LSB-first ($a_0 a_1 a_2 a_3 a_4 a_5 \\leftrightarrow a_0 + a_1 x + \\dots + a_5 x^5$), từ mã $110101$ tương ứng với đa thức $\\alpha_i(x) = 1 + x + x^3 + x^5$.",
    "sourceRef": "Đề thi K17 — Câu 17",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-29",
    "type": "mcq",
    "topic": "Tính chất tiền tố của bộ mã",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "1, 110, 101, 1100, 1101, 1110, 1111.",
      "0, 100, 101, 1110, 11101, 111110.",
      "1, 011, 101, 0011, 0010, 0000, 0001.",
      "0, 100, 101, 1100, 1101, 1110, 1111."
    ],
    "correctIndex": 3,
    "explanation": "Bộ mã `0, 100, 101, 1100, 1101, 1110, 1111` thỏa mãn tính chất tiền tố (không có từ mã nào là phần đầu của từ mã khác) và tổng Kraft bằng $1$. Các phương án khác đều vi phạm tính chất tiền tố.",
    "sourceRef": "Đề thi K17 — Câu 20",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-30",
    "type": "short-answer",
    "topic": "Giải mã sửa sai Cyclic",
    "prompt": "Cho bộ mã sửa sai Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x + x^3$. Tìm tổ hợp mã đúng khi phía thu nhận được tổ hợp mã $1001001$ (điền đáp án ở dạng nhị phân).",
    "acceptedAnswers": [
      "1001011"
    ],
    "explanation": "Theo quy ước LSB-first, tổ hợp thu $r = 1001001$ ứng với $r(x) = 1 + x^3 + x^6$. Chia $r(x)$ cho $g(x) = 1 + x + x^3$ trên $GF(2)$ được phần dư (syndrom) $s(x) = 1 + x + x^2$, trùng với phần dư của $x^5$ nên lỗi ở bit thứ 6 ($e = 0000010$). Tổ hợp mã đúng là $1001001 \\oplus 0000010 = 1001011$.",
    "sourceRef": "Đề thi K17 — Câu 21",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-31",
    "type": "mcq",
    "topic": "Ma trận sinh của mã Cyclic",
    "prompt": "Xác định ma trận sinh cho mã Cyclic $(7,3)$ có đa thức sinh $g(x) = 1 + x + x^2 + x^4$.",
    "options": [
      "$$\\left[\\begin{array}{ccccccc} 1 & 1 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & 1 & 0 & 0 \\end{array}\\right]$$",
      "$$\\left[\\begin{array}{ccccccc} 1 & 1 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & 1 & 0 & 1 \\end{array}\\right]$$",
      "$$\\left[\\begin{array}{ccccccc} 1 & 1 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 0 & 1 \\end{array}\\right]$$",
      "$$\\left[\\begin{array}{ccccccc} 1 & 1 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 1 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & 1 & 0 & 1 \\end{array}\\right]$$"
    ],
    "correctIndex": 3,
    "explanation": "Với quy ước LSB-first, các hàng của ma trận sinh $G$ kích thước $3\\times 7$ ứng với $g(x) \\leftrightarrow 1110100$, $x\\cdot g(x) \\leftrightarrow 0111010$ và $x^2\\cdot g(x) \\leftrightarrow 0011101$.",
    "sourceRef": "Đề thi K17 — Câu 22",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-32",
    "type": "mcq",
    "topic": "Ý nghĩa của Syndrom",
    "prompt": "Syndrom của một véc tơ mã cho biết điều gì?",
    "options": [
      "Số phương trình trong hệ các phương trình kiểm tra.",
      "Số các cặp dấu cần so sánh để đưa ra lược đồ giải mã.",
      "Cho ta kết luận về dấu sai cần sửa.",
      "Tất cả phương án trên."
    ],
    "correctIndex": 2,
    "explanation": "Syndrom $S = r\\cdot H^T = e\\cdot H^T$ chỉ phụ thuộc vào véc tơ sai $e$, giúp xác định vị trí dấu sai cần sửa trong từ mã thu được.",
    "sourceRef": "Đề thi K17 — Câu 24",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-33",
    "type": "short-answer",
    "topic": "Lập mã Huffman",
    "prompt": "Cho nguồn tin gồm các tin như sau:\n$$\\left(\\begin{array}{ccccccc} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 \\\\ \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{32} \\end{array}\\right)$$\nTheo phương thức lập mã Huffman với quy ước nhánh trên là $0$, nhánh dưới là $1$, hãy cho biết từ mã dùng để mã hóa cho tin $a_7$ (điền đáp án ở dạng số nhị phân).",
    "acceptedAnswers": [
      "11011"
    ],
    "explanation": "Theo quy ước sắp xếp giảm dần và đặt nút gộp xuống dưới cùng trong nhóm đồng xác suất: gộp $a_6(1/32)[0]$ và $a_7(1/32)[1]$ thành $n_1(1/16)$; gộp $a_5(1/16)[0]$ và $n_1(1/16)[1]$ thành $n_2(1/8)$; gộp $a_3(1/16)[0]$ và $a_4(1/16)[1]$ thành $n_3(1/8)$; gộp $n_2(1/8)[0]$ và $n_3(1/8)[1]$ thành $n_4(1/4)$; gộp $a_2(1/4)[0]$ và $n_4(1/4)[1]$ thành $n_5(1/2)$; gộp $a_1(1/2)[0]$ và $n_5(1/2)[1]$. Truy ngược từ gốc đến $a_7$ cho từ mã $11011$.",
    "sourceRef": "Đề thi K17 — Câu 25",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-34",
    "type": "short-answer",
    "topic": "Khoảng cách Hamming giữa hai từ mã",
    "prompt": "Cho hai từ mã $\\alpha_i^8 = 01001101$ và $\\alpha_j^8 = 11011010$. Hãy cho biết khoảng cách giữa hai từ mã trên (điền đáp án ở dạng số thập phân).",
    "acceptedAnswers": [
      "5"
    ],
    "numericTolerance": 0.0,
    "explanation": "So sánh từng bit của $01001101$ và $11011010$ ($01001101 \\oplus 11011010 = 10010111$), có 5 vị trí bit khác nhau (vị trí 1, 4, 6, 7, 8). Vậy khoảng cách Hamming là $d = 5$.",
    "sourceRef": "Đề thi K17 — Câu 28",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-35",
    "type": "mcq",
    "topic": "Các phương pháp biểu diễn mã",
    "prompt": "Có thể sử dụng phương pháp nào sau đây để biểu diễn mã?",
    "options": [
      "Bảng mã.",
      "Hàm cấu trúc mã.",
      "Đồ hình mã.",
      "Tất cả các phương án trên."
    ],
    "correctIndex": 3,
    "explanation": "Để biểu diễn một bộ mã, có thể sử dụng bảng mã (bảng đối chiếu), hàm cấu trúc mã hoặc đồ hình mã (đồ hình cây mã, đồ hình kết cấu).",
    "sourceRef": "Đề thi K17 — Câu 36",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-36",
    "type": "mcq",
    "topic": "Tính chất tiền tố của bộ mã",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây KHÔNG được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "00, 01, 10, 111, 1100, 11011, 11010.",
      "01, 10, 11, 000, 0010, 00110, 00101.",
      "01, 10, 11, 000, 0011, 00100, 00101.",
      "00, 01, 10, 111, 1101, 11000, 11001."
    ],
    "correctIndex": 1,
    "explanation": "Bộ mã `01, 10, 11, 000, 0010, 00110, 00101` vi phạm tính chất tiền tố vì từ mã `0010` là phần đầu (tiền tố) của từ mã `00101`. Ba bộ mã còn lại đều là mã tiền tố hợp lệ.",
    "sourceRef": "Đề thi K17 — Câu 37; Đề cuối kì 2021-2022 — Câu 6",
    "examTags": [
      "Đề thi K17",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-37",
    "type": "short-answer",
    "topic": "Tìm véc tơ sai của mã Cyclic",
    "prompt": "Khi truyền trên kênh truyền có nhiễu, người ta sử dụng mã sửa sai Cyclic $(7,3)$ có đa thức sinh $g(x) = 1 + x^2 + x^3 + x^4$. Tìm véc tơ sai khi phía thu nhận được tổ hợp mã $1011011$ (điền đáp án ở dạng nhị phân).",
    "acceptedAnswers": [
      "0010000"
    ],
    "explanation": "Theo quy ước LSB-first, tổ hợp thu $r = 1011011$ ứng với $r(x) = 1 + x^2 + x^3 + x^5 + x^6$. Chia $r(x)$ cho $g(x) = 1 + x^2 + x^3 + x^4$ trên $GF(2)$ cho phần dư (syndrom) $s(x) = x^2$, trùng với phần dư của $x^2$ nên lỗi đơn nằm ở vị trí thứ 3 ($e = 0010000$; từ mã đúng là $1001011$).",
    "sourceRef": "Đề thi K17 — Câu 40",
    "examTags": [
      "Đề thi K17"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-38",
    "type": "short-answer",
    "topic": "Giải mã Cyclic tìm véc tơ sai",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x^2 + x^3$. Tìm véc tơ sai (dạng nhị phân $7$ bit) khi phía thu nhận được tổ hợp mã $0110110$.",
    "acceptedAnswers": [
      "0100000"
    ],
    "explanation": "Theo quy ước LSB-first, tổ hợp thu $0110110 \\leftrightarrow r(x) = x + x^2 + x^4 + x^5$. Chia $r(x)$ cho $g(x) = 1 + x^2 + x^3$ được phần dư (syndrome) $S(x) = x$. Vì $x^1 \\bmod g(x) = x$, lỗi xảy ra ở vị trí $x^1$ (bit thứ 2 từ trái sang), nên véc tơ sai là $0100000$.",
    "sourceRef": "Đề thi (5.jpg) — Câu 5",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-39",
    "type": "short-answer",
    "topic": "Mã hóa Huffman",
    "prompt": "Cho nguồn tin gồm các tin như sau:\n$$\\begin{pmatrix} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 \\\\ \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{pmatrix}$$\nHãy lập cây mã Huffman với quy ước nhánh trên là $0$, nhánh dưới là $1$. Hãy cho biết từ mã (dạng nhị phân) dùng để mã hóa cho tin $a_3$.",
    "acceptedAnswers": [
      "110",
      "001"
    ],
    "explanation": "Sắp xếp xác suất giảm dần từ trên xuống dưới và gộp dần hai nút nhỏ nhất ở dưới (trên $0$, dưới $1$). Khi giữ nguyên các tin gốc ở trên nút gộp cùng xác suất, ta được $a_1 \\to 0$, $a_2 \\to 10$, $a_3 \\to 110$ (nếu đưa nút gộp lên trên các tin bằng xác suất thì $a_3 \\to 001$). Cả hai đều cho độ dài $3$ bit với $L_{\\text{tb}} = H(A) = 1{,}96875$ bit.",
    "sourceRef": "Đề thi (6.jpg) — Câu 6",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-40",
    "type": "mcq",
    "topic": "Độ dài trung bình từ mã tối ưu",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu. Tìm độ dài trung bình của từ mã khi mã hóa cho các tin của nguồn rời rạc được cho như sau:\n$$A = \\begin{pmatrix} a_1 & a_2 & a_3 & a_4 & a_5 & a_6 & a_7 & a_8 & a_9 \\\\ \\frac{1}{2} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{pmatrix}$$",
    "options": [
      "2,433 (Dấu)",
      "2,333 (Dấu)",
      "2,343 (Dấu)",
      "2,443 (Dấu)"
    ],
    "correctIndex": 2,
    "explanation": "Vì tất cả xác suất đều có dạng $2^{-k}$ nên mã Huffman đạt giới hạn Entropie $L_{\\text{tb}} = H(A)$: $\\frac{1}{2}\\cdot 1 + 2\\cdot\\frac{1}{8}\\cdot 3 + 3\\cdot\\frac{1}{16}\\cdot 4 + \\frac{1}{32}\\cdot 5 + 2\\cdot\\frac{1}{64}\\cdot 6 = 2{,}34375 \\approx 2{,}343$ (Dấu).",
    "sourceRef": "Đề thi (10.jpg) — Câu 10",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-41",
    "type": "mcq",
    "topic": "Biểu diễn đa thức cho từ mã",
    "prompt": "Khi biểu diễn đa thức cho từ mã $\\alpha_i^7 = 1100101$ ta sẽ được đa thức nào sau đây?",
    "options": [
      "$\\alpha_i(x) = x^2 + x^3 + x^5$",
      "$\\alpha_i(x) = x^3 + x^4 + x^6$",
      "$\\alpha_i(x) = 1 + x + x^4 + x^6$",
      "$\\alpha_i(x) = x + x^2 + x^5 + x^7$"
    ],
    "correctIndex": 2,
    "explanation": "Theo quy ước LSB-first $a_0 a_1 \\dots a_6 \\leftrightarrow a_0 + a_1 x + \\dots + a_6 x^6$, từ mã $1100101$ có các hệ số khác $0$ tại vị trí $0, 1, 4, 6$, nên $\\alpha_i(x) = 1 + x + x^4 + x^6$.",
    "sourceRef": "Đề thi (12.jpg) — Câu 12",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-42",
    "type": "mcq",
    "topic": "Biểu diễn cây mã",
    "prompt": "Khi biểu diễn \"Cây mã\" cho bộ mã nào đó. Nút lá cho ta biết những thông tin nào sau đây?",
    "options": [
      "Tin nào đó của nguồn cần mã hóa.",
      "Từ mã mã hóa cho tin nào đó của nguồn.",
      "Trọng số của từ mã mã hóa cho tin nào đó của nguồn.",
      "Cả (A), (B), (C) đều đúng."
    ],
    "correctIndex": 1,
    "explanation": "Trên cây mã, mỗi nút lá (đỉnh treo) đại diện cho một từ mã kết thúc tại nhánh đó, tức là từ mã dùng để mã hóa cho một tin nào đó của nguồn.",
    "sourceRef": "Đề thi (23.jpg) — Câu 23",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-43",
    "type": "mcq",
    "topic": "Điều kiện Prefix của bộ mã",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây KHÔNG được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "1, 011, 010, 001, 0001, 0000.",
      "1, 011, 010, 0011, 0010, 0001, 0000.",
      "0, 011, 101, 1100, 1101, 1110, 1111.",
      "0, 100, 101, 1100, 1101, 1110, 1111."
    ],
    "correctIndex": 2,
    "explanation": "Bộ mã `0, 011, 101, 1100, 1101, 1110, 1111` vi phạm điều kiện Prefix vì từ mã `0` là phần đầu (tiền tố) của từ mã `011`, không thể giải mã tức thời duy nhất. Ba bộ mã còn lại đều thỏa mãn tính Prefix.",
    "sourceRef": "Đề thi (26.jpg) — Câu 26",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-44",
    "type": "mcq",
    "topic": "Khả năng chống nhiễu của bộ mã đều",
    "prompt": "Khả năng chống nhiễu của bộ mã đều, phụ thuộc vào nhân tố cụ thể nào sau đây?",
    "options": [
      "Khoảng cách mã.",
      "Độ dư của bộ mã.",
      "Phương pháp phân hoạch các từ mã.",
      "Cả A và B đều đúng."
    ],
    "correctIndex": 0,
    "explanation": "Theo lý thuyết mã khống chế sai (Chương 3) và đáp án chuẩn lớp thầy Đoàn, khả năng phát hiện sai ($e_p = d_{\\min} - 1$) và sửa sai ($e_s = \\lfloor (d_{\\min} - 1)/2 \\rfloor$) của bộ mã đều phụ thuộc trực tiếp vào **khoảng cách mã** tối thiểu $d_{\\min}$.",
    "sourceRef": "Đề thi (27.jpg) — Câu 27",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-45",
    "type": "mcq",
    "topic": "Tính kinh tế khi mã hóa thống kê tối ưu",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu cho một nguồn rời rạc $A = \\{a_i, p(a_i); i = 1 \\div 8\\}$. Cho biết:\n$$p(a_1) = 0{,}25;\\quad p(a_2) = 0{,}25;\\quad p(a_3) = 0{,}125$$\n$$p(a_4) = 0{,}125;\\quad p(a_5) = 0{,}0625;\\quad p(a_6) = 0{,}03125$$\nTìm xác suất của các tin còn lại để phép mã hóa có tính kinh tế cao nhất.",
    "options": [
      "$p(a_i) = 0{,}125$ và $p(a_j) = 0{,}03125$",
      "$p(a_i) = 0{,}0625$ và $p(a_j) = 0{,}4125$",
      "$p(a_i) = 0{,}03125$ và $p(a_j) = 0{,}4375$",
      "$p(a_i) = 0{,}25$ và $p(a_j) = 0{,}309625$"
    ],
    "correctIndex": 0,
    "explanation": "Tổng $6$ xác suất đã cho là $0{,}25+0{,}25+0{,}125+0{,}125+0{,}0625+0{,}03125 = 0{,}84375$, nên hai xác suất còn lại phải có tổng $1 - 0{,}84375 = 0{,}15625$. Duy nhất phương án $p(a_i)=0{,}125$ và $p(a_j)=0{,}03125$ có tổng đúng bằng $0{,}15625$, đồng thời đều là lũy thừa $2^{-k}$ nên $L_{\\text{tb}} = H(A)$.",
    "sourceRef": "Đề thi (30.jpg) — Câu 30",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-46",
    "type": "mcq",
    "topic": "Ma trận sinh của mã Cyclic",
    "prompt": "Xác định ma trận sinh cho mã Cyclic $(7,4)$ có đa thức sinh:\n$$g(x) = 1 + x^2 + x^3.$$",
    "options": [
      "$$\\begin{bmatrix} 1 & 0 & 1 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 & 0 & 1 & 1 \\end{bmatrix}$$",
      "$$\\begin{bmatrix} 1 & 0 & 1 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 & 0 & 0 & 1 \\end{bmatrix}$$",
      "$$\\begin{bmatrix} 1 & 0 & 1 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & 0 & 1 & 1 \\end{bmatrix}$$",
      "$$\\begin{bmatrix} 1 & 0 & 1 & 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 0 \\\\ 0 & 0 & 0 & 1 & 0 & 1 & 1 \\end{bmatrix}$$"
    ],
    "correctIndex": 3,
    "explanation": "Với quy ước LSB-first, $g(x) = 1 + x^2 + x^3 \\leftrightarrow 1011000$. Dịch phải lần lượt $0, 1, 2, 3$ bit cho $4$ hàng của ma trận sinh $G$: hàng 1 là $1011000$, hàng 2 là $0101100$, hàng 3 là $0010110$, hàng 4 là $0001011$. Ba ma trận đầu đều sai ở một hàng (hàng 2, hàng 4, hàng 3 tương ứng).",
    "sourceRef": "Đề thi (31.jpg) — Câu 31",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-47",
    "type": "short-answer",
    "topic": "Mã hóa Cyclic từ ma trận sinh",
    "prompt": "Cho bộ mã Cyclic $(7,3)$ có ma trận sinh như sau:\n$$G = \\begin{bmatrix} 1 & 0 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 0 & 1 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 1 & 1 & 1 \\end{bmatrix}$$\nXác định từ mã (dạng nhị phân $7$ bit) ứng với tổ hợp dấu mang tin $001$.",
    "acceptedAnswers": [
      "0010111"
    ],
    "explanation": "Từ mã tương ứng với véc tơ tin $u = [0, 0, 1]$ là $c = u \\cdot G = 0\\cdot g_1 \\oplus 0\\cdot g_2 \\oplus 1\\cdot g_3 = 0010111$.",
    "sourceRef": "Đề thi (32.jpg) — Câu 32",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-48",
    "type": "short-answer",
    "topic": "Mã hóa Cyclic từ đa thức sinh",
    "prompt": "Cho bộ mã sửa sai Cyclic $(7,3)$ có đa thức sinh $g(x) = 1 + x + x^2 + x^4$. Tìm từ mã (dạng nhị phân $7$ bit) ứng với tổ hợp các dấu mang tin $110$.",
    "acceptedAnswers": [
      "1001110"
    ],
    "explanation": "Theo quy ước LSB-first, véc tơ tin $u = 110 \\leftrightarrow u(x) = 1 + x$. Nếu mã hóa hệ thống (bit kiểm tra bên trái): $x^4 u(x) = x^4 + x^5$, chia cho $g(x) = 1 + x + x^2 + x^4$ được phần dư $r(x) = 1 + x^3$, nên $c(x) = 1 + x^3 + x^4 + x^5 \\leftrightarrow 1001110$. (Nếu nhân trực tiếp $u(x)g(x)$ cũng cho kết quả $1 + x^3 + x^4 + x^5 \\leftrightarrow 1001110$).",
    "sourceRef": "Đề thi (33.jpg) — Câu 33",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-49",
    "type": "mcq",
    "topic": "Phương pháp giải mã Cyclic",
    "prompt": "Phương pháp giải mã nào sau đây có thể được dùng để giải mã cho mã Cyclic?",
    "options": [
      "Phương pháp giải mã Syndrom.",
      "Phương pháp giải mã ngưỡng.",
      "Phương pháp giải mã theo thuật toán dịch vòng.",
      "Tất cả phương án trên."
    ],
    "correctIndex": 3,
    "explanation": "Mã Cyclic có thể giải mã bằng bảng syndrome (Syndrom), giải mã ngưỡng (đa số) và thuật toán dịch vòng (Meggitt / bẫy lỗi), nên tất cả các phương án trên đều đúng.",
    "sourceRef": "Đề thi (36.jpg) — Câu 36",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-50",
    "type": "short-answer",
    "topic": "Sửa sai mã Cyclic",
    "prompt": "Cho bộ mã sửa sai Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x^2 + x^3$. Tìm tổ hợp mã đúng (dạng nhị phân $7$ bit) khi phía thu nhận được tổ hợp mã $0011010$.",
    "acceptedAnswers": [
      "0111010"
    ],
    "explanation": "Theo quy ước LSB-first, $0011010 \\leftrightarrow r(x) = x^2 + x^3 + x^5$. Chia $r(x)$ cho $g(x) = 1 + x^2 + x^3$ được phần dư $S(x) = x$. Vì $x^1 \\bmod g(x) = x$, véc tơ sai là $0100000$. Sửa lỗi: $c = 0011010 \\oplus 0100000 = 0111010$.",
    "sourceRef": "Đề thi (39.jpg) — Câu 39",
    "examTags": [
      "Đề thi tổng hợp"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-51",
    "type": "mcq",
    "topic": "Điều kiện thiết lập bộ mã",
    "prompt": "Bạn hãy đưa ra điều kiện của việc thiết lập một bộ mã:",
    "options": [
      "Giải mã được và giải đúng một cách duy nhất.",
      "Bộ mã phải có tính Prefix",
      "Bộ mã có tính không phủ nhau.",
      "Cả 3 đáp án trên."
    ],
    "correctIndex": 3,
    "explanation": "Một bộ mã hợp lệ (tức thời) cần đảm bảo giải mã được và giải đúng một cách duy nhất, bộ mã phải có tính Prefix (không từ mã nào là tiền tố của từ mã khác) và các từ mã không phủ nhau.",
    "sourceRef": "Thi giữa kì (3.png) — Câu 5; Giữa kì 2024 L06 — Câu 34; Đề cuối kì 2021-2022 — Câu 31",
    "examTags": [
      "Thi giữa kì",
      "Giữa kì 2024 L06",
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-52",
    "type": "mcq",
    "topic": "Mã hóa hệ thống mã Cyclic",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh được cho như sau: $g(x) = 1 + x + x^3$. Tìm từ mã ứng với tin có tổ hợp các dấu mang tin $1011$.",
    "options": [
      "0101011",
      "1001011",
      "1101011",
      "1011011"
    ],
    "correctIndex": 1,
    "explanation": "Theo quy ước LSB-first (bit kiểm tra bên trái), $u = 1011 \\leftrightarrow u(x) = 1 + x^2 + x^3$. Nhân dịch $x^3 u(x) = x^3 + x^5 + x^6$, chia cho $g(x) = 1 + x + x^3$ được phần dư $r(x) = 1 \\leftrightarrow 100$. Ghép với $4$ bit tin bên phải thu được từ mã $1001011$.",
    "sourceRef": "Thi giữa kì (5.png, 6.png) — Câu 9; Giữa kì 2024 L06 — Câu 35",
    "examTags": [
      "Thi giữa kì",
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-53",
    "type": "mcq",
    "topic": "Khái niệm mã hóa",
    "prompt": "Ý niệm nào sau đây về mã hóa được xem là không xác đáng?",
    "options": [
      "Mã hóa là một phép biến đổi các tin của nguồn, ... làm tăng tốc độ truyền tin qua kênh.",
      "Mã hóa là phép biến đổi các tin của nguồn, ... làm tăng tính kinh tế của hệ thống truyền tin.",
      "Mã hóa là phép thay thế các tin của nguồn, ... làm tăng độ bảo mật cho thông tin.",
      "Mã hóa là phép biểu diễn các tin của nguồn, ... làm tăng độ tin cậy của hệ thống truyền tin."
    ],
    "correctIndex": 0,
    "explanation": "Mã hóa nguồn tăng tính kinh tế, mã hóa kênh tăng độ tin cậy và mã hóa mật mã tăng độ bảo mật; mã hóa không trực tiếp làm tăng tốc độ truyền vật lý qua kênh.",
    "sourceRef": "Giữa kì 2024 L06 — Câu 9",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-54",
    "type": "mcq",
    "topic": "Điều kiện bộ mã Prefix",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "0, 10, 110, 0110, 11010.",
      "0, 10, 110, 1010, 01011.",
      "01, 110, 101, 1011, 1110.",
      "11, 10, 011, 010, 001, 000."
    ],
    "correctIndex": 3,
    "explanation": "Bộ mã `11, 10, 011, 010, 001, 000` thỏa mãn tính chất Prefix (không có từ mã nào là tiền tố của từ mã khác) và bất đẳng thức Kraft $\\frac{2}{4} + \\frac{4}{8} = 1$. Ba bộ mã còn lại đều vi phạm tính chất Prefix (`0` là tiền tố của `0110` hoặc `01011`, `101` là tiền tố của `1011`).",
    "sourceRef": "Giữa kì 2024 L06 — Câu 14",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-55",
    "type": "mcq",
    "topic": "Điều kiện bộ mã Prefix",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây không được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "11, 10, 011, 0101, 0100.",
      "10, 11, 010, 011, 001, 000.",
      "0, 10, 110, 0110, 1101.",
      "11, 10, 01, 0011, 0010, 000."
    ],
    "correctIndex": 2,
    "explanation": "Bộ mã `0, 10, 110, 0110, 1101` vi phạm tính chất Prefix (`0` là tiền tố của `0110`, `110` là tiền tố của `1101`) và không giải mã duy nhất được (vì `0110 = 0 + 110`). Ba bộ mã còn lại đều là mã Prefix hợp lệ.",
    "sourceRef": "Giữa kì 2024 L06 — Câu 20",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-56",
    "type": "mcq",
    "topic": "Điều kiện bộ mã Prefix",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây không được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "0, 11, 100, 1010, 1011.",
      "0, 10, 110, 0110, 1101.",
      "1, 00, 011, 0101, 0100.",
      "0, 01, 001, 0001, 0000."
    ],
    "correctIndex": 1,
    "explanation": "Bộ mã `0, 10, 110, 0110, 1101` vi phạm tính chất Prefix (`0` là tiền tố của `0110`, `110` là tiền tố của `1101`) và không giải mã duy nhất được (`0110 = 0 + 110`). (Lưu ý: phương án cuối `0, 01, 001, 0001, 0000` trong đề in cũng lỗi tiền tố ở `0`, nhiều khả năng là lỗi gõ của `1, 01, 001, 0001, 0000`).",
    "sourceRef": "Giữa kì 2024 L06 — Câu 26",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-57",
    "type": "mcq",
    "topic": "Độ dài trung bình từ mã",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu. Tìm độ dài trung bình của từ mã khi mã hóa cho các tin của nguồn rời rạc được cho như sau:\n$$\\begin{array}{c|ccccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} & a_{8} & a_{9} \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} & \\frac{1}{64} \\end{array}$$",
    "options": [
      "2,135 Bit",
      "2,145 Bit",
      "2,125 Bit",
      "2,115 Bit"
    ],
    "correctIndex": 2,
    "explanation": "Vì mọi xác suất đều có dạng $2^{-k}$, mã hóa Huffman đạt độ dài từ mã đúng bằng $k_i = -\\log_2 p(a_i)$ với từng tin. Do đó $\\bar{n} = H(A) = \\frac{1}{2}\\cdot 1 + \\frac{1}{4}\\cdot 2 + 3\\cdot\\frac{1}{16}\\cdot 4 + 4\\cdot\\frac{1}{64}\\cdot 6 = 2{,}125\\text{ Bit}$.",
    "sourceRef": "Giữa kì 2024 L06 — Câu 39",
    "examTags": [
      "Giữa kì 2024 L06"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-58",
    "type": "mcq",
    "topic": "Hệ số nén tin",
    "prompt": "Cho một nguồn rời rạc:\n$$\\begin{array}{c|ccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} & \\frac{1}{16} \\end{array}$$\nTìm hệ số nén tin của nguồn rời rạc trên.",
    "options": [
      "87,043%",
      "80,146%",
      "94,326%",
      "73,602%"
    ],
    "correctIndex": 1,
    "explanation": "Entropy nguồn là $H(A) = \\frac{1}{2}\\cdot 1 + 2\\cdot\\frac{1}{8}\\cdot 3 + 4\\cdot\\frac{1}{16}\\cdot 4 = 2{,}25\\text{ Bit}$. Với $N = 7$ tin, entropy cực đại là $H_{\\max} = \\log_2 7 \\approx 2{,}80735\\text{ Bit}$. Hệ số nén tin (tính tương đối giữa $H(A)$ và $\\log_2 N$) là $K_n = \\frac{H(A)}{\\log_2 7} = \\frac{2{,}25}{2{,}80735} \\approx 80{,}146\\%$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 7",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-59",
    "type": "mcq",
    "topic": "Giải mã Cyclic",
    "prompt": "Cyclic là bộ mã được ứng dụng rộng rãi trong các hệ thống truyền tin. Phương pháp giải mã nào sau đây có thể được dùng để giải mã cho mã Cyclic?",
    "options": [
      "Phương pháp giải mã Syndrom.",
      "Phương pháp giải mã ngưỡng.",
      "Phương pháp giải mã theo thuật toán dịch vòng.",
      "Cả ba phương pháp đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Mã Cyclic có thể được giải mã bằng cả ba phương pháp: giải mã theo hội chứng (Syndrome), giải mã ngưỡng (đa số) và thuật toán chia dịch vòng (bẫy lỗi).",
    "sourceRef": "Giữa kì 2024 L02 — Câu 13",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-60",
    "type": "mcq",
    "topic": "Biểu diễn đồ hình kết cấu",
    "prompt": "Những phương pháp biểu diễn mã nào có thể cho ta nhận ra cấu trúc của thiết bị tạo mã và giải mã?",
    "options": [
      "Bảng đối chiếu mã.",
      "Đồ hình kết cấu.",
      "Đồ hình cây mã.",
      "Cả 3 phương án trên."
    ],
    "correctIndex": 1,
    "explanation": "Theo giáo trình Chương 3 (mục 3.1.4), **đồ hình kết cấu** phản ánh trực tiếp cấu trúc phần cứng của thiết bị tạo mã và giải mã (khác với *đồ hình cây mã* phản ánh nguyên tắc lập/giải mã).",
    "sourceRef": "Giữa kì 2024 L02 — Câu 14",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-61",
    "type": "mcq",
    "topic": "Trọng số của từ mã",
    "prompt": "Cho từ mã `0110011`, trọng số của từ mã nhận giá trị nào trong các giá trị sau đây?",
    "options": [
      "5",
      "6",
      "4",
      "7"
    ],
    "correctIndex": 2,
    "explanation": "Trọng số Hamming của từ mã nhị phân là số bit `1` trong từ mã. Từ mã `0110011` có 4 bit `1` nên trọng số bằng $4$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 15",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-62",
    "type": "mcq",
    "topic": "Độ dài trung bình từ mã",
    "prompt": "Tìm độ dài trung bình của từ mã khi mã hóa cho các tin của nguồn rời rạc được cho như sau:\n$$\\begin{array}{c|ccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{32} \\end{array}$$",
    "options": [
      "2 Dấu",
      "2,1875 Dấu",
      "1,9825 Dấu",
      "2,0158 Dấu"
    ],
    "correctIndex": 1,
    "explanation": "Mỗi xác suất có dạng $2^{-k}$, nên mã hóa thống kê tối ưu cho độ dài từ mã bằng $k_i = -\\log_2 p(a_i)$: $\\bar{n} = \\frac{1}{2}\\cdot 1 + 3\\cdot\\frac{1}{8}\\cdot 3 + \\frac{1}{16}\\cdot 4 + 2\\cdot\\frac{1}{32}\\cdot 5 = 0{,}5 + 1{,}125 + 0{,}25 + 0{,}3125 = 2{,}1875\\text{ Dấu}$.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 16",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-63",
    "type": "mcq",
    "topic": "Điều kiện bộ mã Prefix",
    "prompt": "Bộ mã nào sau đây được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "0, 10, 110, 1110, 11110.",
      "01, 110, 101, 1011, 1110.",
      "0, 10, 110, 0110, 11010.",
      "0, 10, 110, 1010, 01011."
    ],
    "correctIndex": 0,
    "explanation": "Bộ mã `0, 10, 110, 1110, 11110` thỏa mãn tính chất Prefix và bất đẳng thức Kraft. Ba phương án còn lại đều có từ mã là tiền tố của từ mã khác (`101` trong `1011`, `0` trong `0110` và `01011`).",
    "sourceRef": "Giữa kì 2024 L02 — Câu 17",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-64",
    "type": "mcq",
    "topic": "Mã hóa Cyclic (7,4)",
    "prompt": "Cho bộ mã sửa sai Cyclic $(7,4)$ có đa thức sinh được cho như sau: $g(x) = 1 + x + x^3$. Tìm từ mã ứng với tin có tổ hợp các dấu mang tin `1011`.",
    "options": [
      "0101011.",
      "1101011.",
      "1001011.",
      "1011011."
    ],
    "correctIndex": 2,
    "explanation": "Theo quy ước LSB-first (bit kiểm tra ở bên trái), tin `1011` ứng với $m(x) = 1 + x^2 + x^3$. Chia $x^3 m(x) = x^3 + x^5 + x^6$ cho $g(x) = 1 + x + x^3$ được dư $r(x) = 1$ (3 bit kiểm tra `100`), ghép với `1011` thành từ mã `1001011`.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 18",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-65",
    "type": "mcq",
    "topic": "Mã hóa Huffman",
    "prompt": "Cho nguồn tin gồm các tin như sau:\n$$\\begin{array}{c|ccccccc} A & a_{1} & a_{2} & a_{3} & a_{4} & a_{5} & a_{6} & a_{7} \\\\ \\hline p(a_i) & \\frac{1}{2} & \\frac{1}{4} & \\frac{1}{8} & \\frac{1}{16} & \\frac{1}{32} & \\frac{1}{64} & \\frac{1}{64} \\end{array}$$\nHãy lập cây mã Huffman với quy ước nhánh trên là `0`, nhánh dưới là `1`. Hãy cho biết từ mã dùng để mã hóa cho tin $a_5$.",
    "options": [
      "11101",
      "01111",
      "00001",
      "11110"
    ],
    "correctIndex": 3,
    "explanation": "Khi gộp dần từ hai xác suất nhỏ nhất và luôn đặt nhánh xác suất lớn hơn (hoặc tin đơn đứng trước) ở trên gán `0`, nhánh gộp ở dưới gán `1`: $a_1 \\to 0$, $a_2 \\to 10$, $a_3 \\to 110$, $a_4 \\to 1110$. Ở bước kế tiếp còn $a_5$ ($1/32$) ở nhánh trên (`0`) và nút gộp $(a_6, a_7)$ ($1/32$) ở nhánh dưới (`1`), nên từ mã cho $a_5$ là `11110`.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 19",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-66",
    "type": "mcq",
    "topic": "Giải mã Cyclic (7,4)",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh được cho như sau: $g(x) = 1 + x + x^3$. Tìm tổ hợp mã đúng khi phía thu nhận được tổ hợp mã `1010010`.",
    "options": [
      "1000010",
      "1110010",
      "1011010",
      "1010000"
    ],
    "correctIndex": 1,
    "explanation": "Theo quy ước LSB-first, tổ hợp thu `1010010` ứng với $r(x) = 1 + x^2 + x^5$. Chia $r(x)$ cho $g(x) = 1 + x + x^3$ được hội chứng $s(x) = x$, cho biết lỗi ở vị trí $x^1$ (bit thứ 2 từ trái sang). Sửa bit này cho tổ hợp mã đúng `1110010`.",
    "sourceRef": "Giữa kì 2024 L02 — Câu 20",
    "examTags": [
      "Giữa kì 2024 L02"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-67",
    "type": "mcq",
    "topic": "Khả năng chống nhiễu của bộ mã đều",
    "prompt": "Khả năng chống nhiễu của bộ mã đều phụ thuộc trực tiếp vào nhân tố nào?",
    "options": [
      "Khoảng cách mã",
      "Độ dư của bộ mã",
      "Phương pháp phân hoạch các từ mã",
      "Cả 3 phương án trên"
    ],
    "correctIndex": 0,
    "explanation": "Theo lý thuyết mã khống chế sai (Chương 3) và đáp án chuẩn lớp thầy Đoàn, khả năng phát hiện sai ($e_p = d_{\\min} - 1$) và sửa sai ($e_s = \\lfloor (d_{\\min} - 1)/2 \\rfloor$) của bộ mã đều phụ thuộc trực tiếp vào **khoảng cách mã** tối thiểu $d_{\\min}$.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 12",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-68",
    "type": "mcq",
    "topic": "Đồ hình cây mã",
    "prompt": "Khi mô tả bộ mã thông qua đồ hình cây mã, ta có thể rút ra được kết luận nào sau đây?",
    "options": [
      "Biết được bộ mã đều hay không đều",
      "Biết được bộ mã đầy hay vơi",
      "Biết được cơ số của bộ mã",
      "Cả ba phương án đều đúng"
    ],
    "correctIndex": 3,
    "explanation": "Từ đồ hình cây mã, ta quan sát trực tiếp được số nhánh rẽ tại mỗi nút (cơ số mã), độ sâu các lá bằng nhau hay không (đều/không đều) và cây có đủ lá hay còn nhánh trống (đầy/vơi).",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 13",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-69",
    "type": "mcq",
    "topic": "Giải mã Cyclic (7,4)",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh được cho như sau: $g(x) = 1 + x + x^3$. Chỉ ra tổ hợp mã đúng khi phía thu nhận được tổ hợp mã sau: `1110101`.",
    "options": [
      "0110101",
      "1101101",
      "1100101",
      "1010101"
    ],
    "correctIndex": 2,
    "explanation": "Theo quy ước LSB-first, tổ hợp thu `1110101` ứng với $r(x) = 1 + x + x^2 + x^4 + x^6$. Chia $r(x)$ cho $g(x) = 1 + x + x^3$ được hội chứng $s(x) = x^2$, khớp với phần dư của $x^2$. Đảo bit ở vị trí $x^2$ (bit thứ 3 từ trái sang) cho tổ hợp mã đúng `1100101`.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 23",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-70",
    "type": "mcq",
    "topic": "Mã hóa Cyclic (7,4)",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh được cho như sau: $g(x) = 1 + x^2 + x^3$. Tìm từ mã ứng với tin có tổ hợp các dấu mang tin `1101`.",
    "options": [
      "1001101",
      "0101101",
      "0011101",
      "0010101"
    ],
    "correctIndex": 2,
    "explanation": "Theo quy ước LSB-first (bit kiểm tra ở bên trái), tin `1101` ứng với $m(x) = 1 + x + x^3$. Chia $x^3 m(x) = x^3 + x^4 + x^6$ cho $g(x) = 1 + x^2 + x^3$ được dư $r(x) = x^2$ (3 bit kiểm tra `001`). Ghép với 4 bit tin `1101` thu được từ mã `0011101`.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 24",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-71",
    "type": "mcq",
    "topic": "Điều kiện bộ mã Prefix",
    "prompt": "Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây được dùng để mã hóa cho các tin của nguồn rời rạc?",
    "options": [
      "01, 10, 11, 000, 0011, 00100, 00101",
      "00, 10, 01, 111, 1100, 11011, 10010",
      "00, 01, 10, 111, 1101, 11000, 11011",
      "10, 11, 01, 000, 0010, 00110, 00101"
    ],
    "correctIndex": 0,
    "explanation": "Bộ mã `01, 10, 11, 000, 0011, 00100, 00101` thỏa mãn tính chất Prefix và tổng Kraft bằng $1$. Ba phương án còn lại đều vi phạm tiền tố (`10` trong `10010`, `1101` trong `11011`, `0010` trong `00101`).",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 27",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-72",
    "type": "mcq",
    "topic": "Thuật toán chia dịch vòng",
    "prompt": "Số lần dịch “xuôi” hoặc dịch “ngược” trong thuật toán chia dịch vòng phụ thuộc vào yếu tố nào?",
    "options": [
      "Đặc điểm của đa thức sinh.",
      "Đặc điểm của véc tơ sai.",
      "Đặc điểm của mã Cyclic.",
      "Cả ba phương án đều đúng."
    ],
    "correctIndex": 1,
    "explanation": "Trong giải mã bằng thuật toán chia dịch vòng (bẫy lỗi), số lần dịch xuôi/ngược cần thực hiện để đưa phần lỗi vào vùng kiểm tra phụ thuộc trực tiếp vào vị trí và dạng của véc tơ sai.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 28",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-73",
    "type": "mcq",
    "topic": "Thiết kế bộ mã chống nhiễu",
    "prompt": "Khi xây dựng bộ mã có khả năng phát hiện và sửa sai cho trước, số tổ hợp mã sai được tính toán dựa vào yếu tố nào?",
    "options": [
      "Số tổ hợp mã cấm",
      "Số tin cần mã hóa",
      "Bội sai cần sửa",
      "Cả ba phương án đều đúng"
    ],
    "correctIndex": 2,
    "explanation": "Với một từ mã cho trước có độ dài $n$, số tổ hợp mã sai cần sửa được tính theo bội sai $t$: $\\sum_{i=1}^{t} C_n^i$.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 32",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-74",
    "type": "mcq",
    "topic": "Mã hóa thống kê tối ưu",
    "prompt": "Khi truyền tin trên kênh không nhiễu, ta sử dụng phương pháp mã hóa thống kê tối ưu cho một nguồn rời rạc $A = \\{a_i, p(a_i); i = 1 \\div 9\\}$. Cho biết: $p(a_1) = 0{,}5$; $p(a_2) = 0{,}0625$; $p(a_3) = 0{,}0625$; $p(a_4) = 0{,}03125$; $p(a_5) = 0{,}03125$; $p(a_6) = 0{,}015625$; $p(a_7) = 0{,}03125$. Tìm xác suất của các tin còn lại để phép mã hóa có tính kinh tế cao nhất.",
    "options": [
      "$p(a_i) = 0{,}03125$ và $p(a_j) = 0{,}234375$",
      "$p(a_i) = 0{,}25$ và $p(a_j) = 0{,}015625$",
      "$p(a_i) = 0{,}125$ và $p(a_j) = 0{,}140625$",
      "$p(a_i) = 0{,}0625$ và $p(a_j) = 0{,}203125$"
    ],
    "correctIndex": 1,
    "explanation": "Tổng xác suất 7 tin đã biết là $0{,}5 + 0{,}125 + 0{,}09375 + 0{,}015625 = 0{,}734375$, nên 2 tin còn lại có tổng xác suất $0{,}265625 = \\frac{17}{64}$. Để mã hóa đạt tính kinh tế cao nhất (hiệu suất $100\\%$), cả hai xác suất phải có dạng $2^{-k}$: chỉ cặp $0{,}25 = 1/4$ và $0{,}015625 = 1/64$ thỏa mãn.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 33",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  },
  {
    "id": "ch3-exam-75",
    "type": "mcq",
    "topic": "Giải mã Cyclic (7,4)",
    "prompt": "Khi truyền tin trên kênh có nhiễu, người ta sử dụng mã Cyclic $(7,4)$ có đa thức sinh được cho như sau: $g(x) = 1 + x + x^3$. Chỉ ra véc tơ sai khi phía thu nhận được tổ hợp mã sau: `1010010`.",
    "options": [
      "0010000",
      "0100000",
      "1000000",
      "0001000"
    ],
    "correctIndex": 1,
    "explanation": "Theo quy ước LSB-first, tổ hợp thu `1010010` ứng với $r(x) = 1 + x^2 + x^5$. Chia $r(x)$ cho $g(x) = 1 + x + x^3$ được hội chứng $s(x) = x$, cho biết sai ở vị trí $x^1$, tức véc tơ sai `0100000`.",
    "sourceRef": "Đề cuối kì 2021-2022 — Câu 40",
    "examTags": [
      "Đề cuối kì 2021-2022"
    ],
    "sourceKind": "exam"
  }
];
