import type { ChapterContent } from '../types/course';

export const chapter3: ChapterContent = {
  id: 'ch3',
  number: 3,
  title: 'Chương 3: Cơ sở lý thuyết mã',
  subtitle: 'Mã tiền tố, mã tối ưu Huffman, mã khống chế sai và mã Cyclic (LSB-first)',
  overview:
    'Chương 3 hệ thống hóa công thức `(3.1)–(3.9)` cho hai bài toán lớn: (1) **Mã hóa nguồn tối ưu** (điều kiện Prefix, giới hạn Shannon, thuật toán Huffman) và (2) **Mã hóa kênh khống chế sai** (trọng số & khoảng cách Hamming $d_0$, giới hạn Gilbert/Hamming và **mã Cyclic theo quy ước chuẩn HVKTMM: LSB-first $a_0$ bên trái**).',
  sections: [
    {
      id: 'ch3-sec-1',
      code: '3.1',
      title: 'Khái niệm chung, Prefix, Độ dư & Khoảng cách Hamming',
      summary:
        'Mã hóa là phép biểu diễn $s$ tin của nguồn trong bộ gồm $m$ ký hiệu ($m$: cơ số mã). Để giải mã được duy nhất, phép ánh xạ phải đơn trị hai chiều và với mã không đều cần thỏa **tính Prefix**.',
      keyPoints: [
        '**Prefix của một từ mã:** là phần còn lại của tổ hợp mã sau khi **bỏ đi ký hiệu cuối cùng** (ví dụ: `1011001` có Prefix là `101100`).',
        '**Bộ mã có tính Prefix:** không có từ mã nào trong bộ mã trùng với phần đầu (tiền tố) của một từ mã khác — đây là điều kiện đủ để dùng mã hóa nguồn không nhiễu.',
        '**Trọng số Hamming $W(\\alpha_i^n)$:** số dấu khác `0` trong từ mã $\\alpha_i^n$.',
        '**Khoảng cách Hamming $d(\\alpha_i^n, \\alpha_j^n)$:** số vị trí cùng thứ tự có dấu khác nhau; với mã nhị phân $d(\\alpha_i^n, \\alpha_j^n) = W(\\alpha_i^n \\oplus \\alpha_j^n)$.',
        '**Phân loại mã:** Theo cơ số mã ($m$), theo độ dài từ mã (đều vs không đều) và theo độ dư (đơn giản vs có độ dư).'
      ],
      formulas: [
        {
          id: 'ch3-f-1',
          code: '(3.1)',
          label: 'Độ dư của bộ mã đều',
          equation: 'D_m = \\frac{H(V)_{\\max} - H(A)_{\\max}}{H(V)_{\\max}} = 1 - \\frac{H(A)_{\\max}}{H(V)_{\\max}}',
          description: 'Nếu $s = m^n$ thì $D_m = 0$ (mã không có độ dư); nếu $s < m^n$ thì $D_m \\neq 0$ (mã có độ dư).'
        }
      ],
      notes: [
        'Đính chính slide Chương 3.pdf tr.7: Slide in $0 < d < n$ và $d_{ij} + d_{jk} = d_{ik}$; chuẩn toán học phải là $0 < d \\le n$ (với $i \\neq j$) và bất đẳng thức tam giác $d_{ij} + d_{jk} \\ge d_{ik}$.',
        'Slide Chương 3.pdf tr.8–10 đánh trùng số hiệu 3.1.4 cho cả mục "Biểu diễn mã" và "Phân loại mã".'
      ]
    },
    {
      id: 'ch3-sec-2',
      code: '3.2',
      title: 'Mã thống kê tối ưu Shannon & Thuật toán Huffman',
      summary:
        'Mã hóa thống kê tối ưu gán từ mã ngắn cho tin có xác suất lớn và từ mã dài cho tin có xác suất nhỏ nhằm cực tiểu hóa độ dài trung bình $L$ mà vẫn bảo toàn tính Prefix.',
      keyPoints: [
        '**Định lý Shannon (kênh không tạp âm):** Khi mã hóa bởi bộ $m$ ký hiệu, độ dài trung bình $L$ không thể nhỏ hơn $\\frac{H(A)}{\\log_2 m}$. Đạt cận dưới khi $p(a_i) = m^{-n_i}$.',
        '**Thuật toán lập mã Huffman:** (1) Xếp các tin theo xác suất giảm dần; (2) Ghép 2 xác suất nhỏ nhất thành tổng mới, gán nhãn `0` và `1` cho nhánh trên/dưới theo quy ước của đề bài; (3) Chèn tổng vào đúng thứ tự giảm dần và lặp lại đến khi tổng bằng `1`; (4) Đọc ngược từ gốc (bên phải) về lá (bên trái) để ra từ mã.',
        '**Giải mã bằng cây Huffman:** Đặt con trỏ ở gốc, đi theo từng bit thu được; cứ chạm nút lá thì xuất tin và đưa con trỏ quay về gốc.'
      ],
      formulas: [
        {
          id: 'ch3-f-2',
          code: '(3.2)–(3.4)',
          label: 'Độ dài trung bình L và Giới hạn tối ưu Shannon',
          equation: 'L = \\sum_{i=1}^{s} n_i \\cdot p(a_i), \\qquad \\frac{H(A)}{\\log_2 m} \\le L \\le \\left[\\frac{H(A)}{\\log_2 m}\\right] + 1',
          unit: 'dấu/tin (bit/tin khi m=2)',
          description: 'Ký hiệu $[X]$ chỉ phần nguyên của $X$. Khi $p(a_i) = m^{-n_i}$ thì $L = H(A)/\\log_2 m$.'
        }
      ],
      notes: [
        'Quy ước nhánh Huffman rất quan trọng: Slide Chương 3.pdf tr.15 gán nhánh trên `0`, nhánh dưới `1`, nhưng đề thi mẫu (dethimau.pdf Câu 38) lại ghi rõ nhánh trên là `1`, nhánh dưới là `0`. Luôn tuân thủ quy ước ghi trong đề!'
      ],
      diagramId: 'huffman-tree'
    },
    {
      id: 'ch3-sec-3',
      code: '3.3',
      title: 'Mã khống chế sai, Khoảng cách cực tiểu d_0, Giới hạn Gilbert & Hamming',
      summary:
        'Trên không gian véc-tơ $E^n$, véc-tơ thu $(u) = (v) + (e)$ chịu tác động của véc-tơ sai $(e)$ có bội sai $W(e)$. Khả năng phát hiện và sửa sai của bộ mã đều phụ thuộc quyết định vào **khoảng cách cực tiểu $d_0$**.',
      keyPoints: [
        '**Từ mã dùng & Từ mã cấm:** Bộ mã đều $(n, k)$ có tổng số tổ hợp $N_0 = 2^n$, số từ mã dùng $N = 2^k$, số tổ hợp mã cấm $N_0 - N = 2^n - 2^k$.',
        '**3 định lý liên hệ $d_0$:** Phát hiện tất cả sai bội $\\le \\delta \\iff d_0 \\ge \\delta + 1$; Sửa tất cả sai bội $\\le t \\iff d_0 \\ge 2t + 1$; Đồng thời phát hiện $\\delta$ và sửa $t$ ($t \\le \\delta$) $\\iff d_0 \\ge \\delta + t + 1$.',
        '**Tham số chọn số dấu mang tin:** Với khả năng phát hiện/sửa sai cho trước, việc chọn số dấu mang tin phụ thuộc vào **khoảng cách cực tiểu $d_0$** (cùng độ dài $n$).'
      ],
      formulas: [
        {
          id: 'ch3-f-3',
          code: '(3.5)',
          label: 'Tỷ số sửa sai / phát hiện sai & Quan hệ khoảng cách cực tiểu',
          equation: '\\frac{N_0 - N}{N(N_0 - N)} = \\frac{1}{N}, \\qquad d_0 \\ge \\delta + 1,\\quad d_0 \\ge 2t + 1,\\quad d_0 \\ge \\delta + t + 1',
          description: 'Tỷ số trường hợp sửa được trên phát hiện được chỉ phụ thuộc $N$, không phụ thuộc cách phân hoạch.'
        },
        {
          id: 'ch3-f-4',
          code: '(3.6)',
          label: 'Giới hạn Gilbert (tồn tại bộ mã có d_0 cho trước)',
          equation: 'N \\ge \\frac{2^n}{\\sum_{i=0}^{d_0 - 1} C_n^i}',
          description: 'Slide tr.24 viết là "Giới hạn Gilber".'
        },
        {
          id: 'ch3-f-5',
          code: '(3.7)',
          label: 'Giới hạn Hamming (điều kiện cần sửa t lỗi)',
          equation: 'N_0 - N \\ge N \\cdot T \\implies N \\le \\frac{2^n}{1 + T}, \\qquad 2^r \\ge 1 + \\sum_{i=1}^{t} C_n^i',
          description: 'Với sửa sai đơn ($t=1$, $T=n$): $2^r \\ge 1 + n$ ($r = n - k$ là số bit kiểm tra).'
        }
      ],
      notes: [
        'Đính chính slide Chương 3.pdf: Mục 3.3.2 (tr.20) in trước mục 3.3.1 (tr.21); hệ thống đánh số công thức nhảy thẳng từ (3.7) sang (3.9), không có công thức (3.8).'
      ]
    },
    {
      id: 'ch3-sec-4',
      code: '3.4',
      title: 'Mã Cyclic (Quy ước chuẩn HVKTMM: LSB-first, a_0 bên trái)',
      summary:
        'Mã Cyclic $(n,k)$ là mã tuyến tính hệ thống có tính chất khép kín dưới phép dịch vòng. Toàn bộ giáo trình và đề thi HVKTMM quy ước **bit bậc thấp nhất $a_0$ nằm ở bên TRÁI** — đây là điểm bắt buộc nắm vững để tránh sai ngược toàn bộ bài thi.',
      keyPoints: [
        '**Quy ước LSB-first ($a_0$ bên trái):** $\\alpha_i^n = (a_0, a_1, \\dots, a_{n-1}) \\leftrightarrow a_0 + a_1 x + \\dots + a_{n-1} x^{n-1}$. Ví dụ: `11010` $\\leftrightarrow 1 + x + x^3$.',
        '**Phép dịch vòng trên $GF(2)$:** Nhân đa thức với $x$ (lấy $\\bmod (x^n+1)$) tương ứng **dịch vòng sang PHẢI 1 vị trí**; chia cho $x$ tương ứng **dịch vòng sang TRÁI 1 vị trí**.',
        '**3 thuộc tính đa thức sinh $g(x)$ bậc $r = n-k$:** (1) $g(x)$ là nhân tử của $x^n + 1$; (2) Thành phần tự do luôn bằng $1$ ($g_0 = 1$); (3) Bậc cao nhất $r$ xác định **số dấu kiểm tra** $r = n - k$ (lưu ý KHÔNG phải số dấu mang tin!).',
        '**Lập mã hệ thống $f(x) = r(x) + x^r a_i(x)$:** Vì $a_0$ ở bên trái nên **$r$ bit kiểm tra $r(x)$ nằm bên TRÁI**, còn **$k$ bit mang tin $a_i(x)$ nằm bên PHẢI**.',
        '**Thuật toán giải mã chia dịch vòng:** Chia đa thức thu $f(x)$ cho $g(x)$ lấy dư $r(x)$. Nếu $W[r(x)] \\le t$ thì lỗi chính là $r(x) \\implies y(x) = f(x) + r(x)$. Nếu $W[r(x)] > t$, dịch vòng phải (hoặc trái) từng bước tới khi $W[r(x)] \\le t$, cộng $r(x)$ rồi dịch ngược lại đúng số bước đã dịch.'
      ],
      formulas: [
        {
          id: 'ch3-f-6',
          code: '(3.9)',
          label: 'Biểu diễn đa thức tổ hợp mã Cyclic (LSB-first: a_0 bên trái)',
          equation: 'a(x) = a_0 x^0 + a_1 x^1 + \\dots + a_{n-1} x^{n-1} = \\sum_{j=0}^{n-1} a_j x^j',
          description: 'Mọi phép cộng, trừ hệ số đều thực hiện trên trường $GF(2)$ (phép XOR: $1+1=0$).'
        },
        {
          id: 'ch3-f-7',
          code: '3.4.2–3.4.3',
          label: 'Ma trận sinh G_(n,k) và Lập mã hệ thống Cyclic',
          equation: 'G_{(n,k)} = \\begin{pmatrix} g(x) \\\\ x\\cdot g(x) \\\\ \\vdots \\\\ x^{k-1}g(x) \\end{pmatrix}, \\qquad f(x) = r(x) + x^r a_i(x), \\quad r(x) = [x^r a_i(x)]\\bmod g(x)',
          description: 'Hàng thứ $j$ của $G$ là $x^j g(x)$ viết theo $a_0$ bên trái. Với mã hệ thống, $r$ bit kiểm tra nằm bên trái, $k$ bit tin nằm bên phải.'
        }
      ],
      notes: [
        'Cảnh báo lỗi tài liệu cũ: File on-tap-truyen-tin-chuong-3/index.html dùng MSB-first (ngược chuẩn HVKTMM), còn file C2 CSLTM (CSLTTT).docx bị gõ dư "/g(x)" ở cuối f(x). Công thức chuẩn theo Chương 3.pdf tr.34 là f(x) = r(x) + x^r a_i(x).',
        'Cảnh báo câu bẫy đề mẫu: dethimau.pdf Câu 40C viết "Bậc cao nhất của đa thức sinh xác định số dấu mang tin" là SAI bản chất (bậc $g(x)$ xác định số dấu kiểm tra $r = n - k$).'
      ]
    }
  ],
  exercises: [
    {
      id: 'ch3-ex-1',
      title: 'Mã hóa hệ thống Cyclic (7,4) theo chuẩn LSB-first',
      topic: 'Mã Cyclic — Tạo mã hệ thống',
      difficulty: 'Vận dụng',
      prompt:
        'Cho bộ mã Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x + x^3$ theo quy ước $a_0$ bên trái. Hãy tìm từ mã hệ thống $f(x)$ ứng với tổ hợp dấu mang tin $a_i = 1011$.',
      hint: 'Biểu diễn $a_i(x)$ với $a_0$ bên trái, nhân với $x^3$ ($r = 7-4 = 3$), chia lấy dư cho $g(x)$ trên $GF(2)$ rồi ghép $r(x) + x^3 a_i(x)$.',
      checkPrompt: 'Nhập từ mã 7 bit $f(x)$ (viết liền, $a_0$ bên trái):',
      expectedShortAnswer: '1001011',
      steps: [
        'Tổ hợp tin $a_i = (1, 0, 1, 1)$ theo $a_0$ bên trái tương ứng $a_i(x) = 1 + x^2 + x^3$.',
        'Dịch phải $r = 3$ vị trí: $x^3 a_i(x) = x^3 + x^5 + x^6$.',
        'Chia $(x^6 + x^5 + x^3)$ cho $g(x) = x^3 + x + 1$ trên $GF(2)$: $(x^6 + x^5 + x^3) = (x^3 + x^2 + x + 1)(x^3 + x + 1) + 1$, suy ra phần dư $r(x) = 1 \\leftrightarrow 100$.',
        'Từ mã hệ thống: $f(x) = r(x) + x^3 a_i(x) = 1 + x^3 + x^5 + x^6 \\leftrightarrow 1001011$ (3 bit kiểm tra `100` bên trái + 4 bit tin `1011` bên phải).'
      ],
      finalAnswer: '$f(x) = 1 + x^3 + x^5 + x^6 \\leftrightarrow 1001011$.',
      sourceRef: 'Đáp án lớp thầy Đoàn.pdf Câu 11'
    },
    {
      id: 'ch3-ex-2',
      title: 'Lập mã Huffman và tính độ dài trung bình L (nhánh trên 0, dưới 1)',
      topic: 'Mã tối ưu Huffman',
      difficulty: 'Cơ bản',
      prompt:
        'Cho nguồn 4 tin $a_1, a_2, a_3, a_4$ có xác suất $0.5,\\; 0.25,\\; 0.125,\\; 0.125$. Hãy lập bộ mã Huffman theo quy ước **nhánh trên là `0`, nhánh dưới là `1`** và tính độ dài trung bình $L$.',
      hint: 'Ghép hai xác suất nhỏ nhất ($0.125$ và $0.125$) trước, rồi đọc ngược các bit từ gốc về lá.',
      checkPrompt: 'Tính độ dài trung bình $L$ (bit/tin):',
      expectedShortAnswer: '1.75',
      acceptedAnswers: ['1.75', '1,75'],
      numericTolerance: 0.001,
      steps: [
        'Bước 1: Ghép $a_3(0.125)$ (nhánh trên `0`) và $a_4(0.125)$ (nhánh dưới `1`) được nút `0.25`.',
        'Bước 2: Ghép $a_2(0.25)$ (trên `0`) với nút `0.25` (dưới `1`) được nút `0.50`.',
        'Bước 3: Ghép $a_1(0.50)$ (trên `0`) với nút `0.50` (dưới `1`) được gốc `1.0`.',
        'Đọc từ gốc về lá: $a_1 \\to 0$, $a_2 \\to 10$, $a_3 \\to 110$, $a_4 \\to 111$.',
        'Độ dài trung bình: $L = 1(0.5) + 2(0.25) + 3(0.125) + 3(0.125) = 1.75\\text{ bit/tin}$ (đạt đúng cận dưới Shannon $H(A) = 1.75$).'
      ],
      finalAnswer: '$a_1: 0$, $a_2: 10$, $a_3: 110$, $a_4: 111$; $L = 1.75\\text{ bit/tin}$.',
      sourceRef: 'Chương 3.pdf tr.15'
    },
    {
      id: 'ch3-ex-3',
      title: 'Tìm Prefix và kiểm tra tính Prefix của bộ mã nguồn',
      topic: 'Tính Prefix',
      difficulty: 'Cơ bản',
      prompt:
        'Thực hành 2 câu dạng đề thi mẫu: (a) Tìm Prefix của từ mã `1001011`. (b) Trong hai bộ mã $V_1 = \\{0, 100, 101, 110, 1110, 1111\\}$ và $V_2 = \\{1, 00, 010, 0110, 0111\\}$ và $V_3 = \\{0, 11, 101, 1000, 1001\\}$ và $V_4 = \\{0, 100, 011, 110, 1110, 1111\\}$, bộ mã nào **KHÔNG** dùng được để mã hóa cho nguồn rời rạc trên kênh không nhiễu?',
      hint: 'Prefix là phần còn lại khi bỏ ký hiệu cuối; bộ mã hợp lệ phải không có từ mã nào làm phần đầu của từ mã khác.',
      checkPrompt: 'Nhập Prefix của từ mã `1001011`:',
      expectedShortAnswer: '100101',
      steps: [
        '**Câu (a):** Bỏ ký hiệu cuối cùng (`1`) của `1001011` ta thu được Prefix là `100101`.',
        '**Câu (b):** Kiểm tra từng bộ mã:',
        '- $V_1, V_2, V_3$ đều thỏa điều kiện không có từ mã nào là phần đầu của từ mã khác (đều có tính Prefix).',
        '- Trong $V_4$, từ mã `0` chính là phần đầu của từ mã `011`, nên $V_4$ **vi phạm tính Prefix** và **không được dùng** để mã hóa nguồn rời rạc.'
      ],
      finalAnswer: '(a) `100101`; (b) Bộ mã $V_4 = \\{0, 100, 011, 110, 1110, 1111\\}$ không dùng được.',
      sourceRef: 'dethimau.pdf Câu 4 & Câu 39; Đề thi K17 Câu 9'
    },
    {
      id: 'ch3-ex-4',
      title: 'Khoảng cách Hamming d_0, số từ mã cấm và khả năng sửa sai',
      topic: 'Khoảng cách Hamming & d_0',
      difficulty: 'Cơ bản',
      prompt:
        'Cho bộ mã đều gồm 4 từ mã: $v_1 = 000000$, $v_2 = 111000$, $v_3 = 001110$, $v_4 = 110110$. Hãy tính: (a) Khoảng cách giữa $\\alpha_i^8 = 01011101$ và $\\alpha_j^8 = 10010010$ (`dethimau.pdf` Câu 14); (b) Trọng số từng từ mã và khoảng cách cực tiểu $d_0$ của bộ mã $\{v_1..v_4\}$; (c) Bộ mã này phát hiện tối đa bao nhiêu lỗi ($\delta$) và sửa tối đa bao nhiêu lỗi ($t$)?',
      hint: 'Cộng mod 2 từng vị trí để đếm số bit khác nhau; áp dụng $d_0 \\ge \\delta + 1$ và $d_0 \\ge 2t + 1$.',
      checkPrompt: 'Nhập khoảng cách Hamming giữa `01011101` và `10010010`:',
      expectedShortAnswer: '6',
      numericTolerance: 0.001,
      steps: [
        '**Câu (a):** Cộng mod 2 hai từ mã: `01011101` $\\oplus$ `10010010` $=$ `11001111`. Đếm số bit `1`: $d = W(11001111) = 6$.',
        '**Câu (b):** Trọng số: $W(v_1)=0$, $W(v_2)=3$, $W(v_3)=3$, $W(v_4)=4$. Xét mọi cặp: $d(v_1,v_2)=3$, $d(v_1,v_3)=3$, $d(v_1,v_4)=4$, $d(v_2,v_3)=4$, $d(v_2,v_4)=3$, $d(v_3,v_4)=3 \\implies d_0 = 3$.',
        '**Câu (c):** Vì $d_0 = 3$: số lỗi phát hiện tối đa $\\delta = d_0 - 1 = 2$; số lỗi sửa tối đa $t = \\lfloor (d_0 - 1)/2 \\rfloor = 1$ (sửa sai đơn). Số tổ hợp mã cấm là $2^6 - 4 = 60$.'
      ],
      finalAnswer: '(a) $d = 6$; (b) $d_0 = 3$; (c) Phát hiện $\\delta \\le 2$ hoặc sửa $t = 1$ lỗi.',
      sourceRef: 'dethimau.pdf Câu 14; Chương 3.pdf tr.6–7, 22–23'
    },
    {
      id: 'ch3-ex-5',
      title: 'Áp dụng giới hạn Hamming và giới hạn Gilbert chọn tham số mã',
      topic: 'Giới hạn Gilbert & Hamming',
      difficulty: 'Trung bình',
      prompt:
        'Một nguồn gồm $s = 16$ tin ($k = 4$ bit mang tin) cần mã hóa bằng bộ mã khối đều $(n, 4)$ có khả năng **sửa mọi sai đơn** ($t = 1$, $d_0 = 3$). (a) Dùng **giới hạn Hamming** (3.7) tìm số bit kiểm tra $r$ tối thiểu và độ dài $n$ nhỏ nhất. (b) Với $n = 7, d_0 = 3$, kiểm tra cận dưới số từ mã $N$ theo **giới hạn Gilbert** (3.6).',
      hint: 'Giới hạn Hamming sửa sai đơn: $2^r \\ge 1 + n = 1 + k + r$. Giới hạn Gilbert: $N \\ge 2^n / (C_n^0 + C_n^1 + C_n^2)$.',
      checkPrompt: 'Với $k = 4$, số bit kiểm tra $r$ tối thiểu theo giới hạn Hamming để sửa 1 lỗi là bao nhiêu?',
      expectedShortAnswer: '3',
      numericTolerance: 0.001,
      steps: [
        '**Câu (a) — Giới hạn Hamming:** Để sửa sai đơn ($t=1$), cần $2^r \\ge 1 + k + r = 5 + r$.',
        '- Thử $r = 2$: $2^2 = 4 < 5 + 2 = 7$ (không thỏa).',
        '- Thử $r = 3$: $2^3 = 8 \\ge 5 + 3 = 8$ (thỏa mãn!). Vậy $r_{\\min} = 3$ và $n_{\\min} = k + r = 7$ (chính là mã Hamming $(7,4)$ hoàn hảo).',
        '**Câu (b) — Giới hạn Gilbert (3.6):** Với $n = 7, d_0 = 3$: $\\sum_{i=0}^{2} C_7^i = 1 + 7 + 21 = 29 \\implies N \\ge \\frac{2^7}{29} = \\frac{128}{29} \\approx 4.41$, nên luôn tồn tại bộ mã $(7, k)$ có $d_0 \\ge 3$ với ít nhất $N = 8$ (thực tế mã Hamming đạt $16$).'
      ],
      finalAnswer: '(a) $r_{\\min} = 3, n_{\\min} = 7$; (b) Theo Gilbert tồn tại mã với $N \\ge 5$ (gần nhất $2^3 = 8$).',
      sourceRef: 'Chương 3.pdf tr.24–27'
    },
    {
      id: 'ch3-ex-6',
      title: 'Lập cây Huffman với quy ước nhánh trên 1, nhánh dưới 0 & giải mã',
      topic: 'Mã Huffman & Giải mã cây',
      difficulty: 'Trung bình',
      prompt:
        'Cho nguồn gồm 4 tin với phân bố xác suất giảm dần $p(a_1) = 0.40$, $p(a_2) = 0.30$, $p(a_3) = 0.20$, $p(a_4) = 0.10$. Áp dụng thuật toán Huffman với quy ước **nhánh trên là `1`, nhánh dưới là `0`** (nút gộp đặt lên đầu nhóm cùng xác suất): (a) Tìm bộ từ mã và tính $L$. (b) Giải mã chuỗi bit nhận được `010111` bằng cây mã.',
      hint: 'Các xác suất ghép lần lượt là $0.20+0.10=0.30$, rồi ghép $0.30+0.30=0.60$, cuối cùng ghép $0.60$ (trên) và $0.40$ (dưới).',
      checkPrompt: 'Với quy ước nhánh trên `1`, nhánh dưới `0`, hãy nhập từ mã của tin $a_1$ (xác suất $0.40$):',
      expectedShortAnswer: '0',
      steps: [
        'Xếp giảm dần: $a_1(0.40), a_2(0.30), a_3(0.20), a_4(0.10)$.',
        '**Bước 1:** Ghép $a_3(0.20)$ (trên `1`) và $a_4(0.10)$ (dưới `0`) được nút tổng `0.30` (đặt lên đầu nhóm `0.30`).',
        '**Bước 2:** Ghép nút $[a_3,a_4](0.30)$ (trên `1`) với $a_2(0.30)$ (dưới `0`) được nút `0.60` (xếp lên trên $a_1(0.40)$).',
        '**Bước 3:** Ghép nút `0.60` (trên `1`) với $a_1(0.40)$ (dưới `0`) được gốc `1.00`.',
        'Đọc từ gốc về lá: $a_1 \\to 0$, $a_2 \\to 10$, $a_3 \\to 111$, $a_4 \\to 110$. Độ dài trung bình $L = 1(0.40) + 2(0.30) + 3(0.20 + 0.10) = 1.90\\text{ bit/tin}$.',
        '**Giải mã `010111`:** đi từ gốc theo `0` gặp lá $a_1$ (quay về gốc); theo `10` gặp lá $a_2$ (quay về gốc); theo `111` gặp lá $a_3 \\implies$ bản tin giải mã là $a_1 a_2 a_3$.'
      ],
      finalAnswer: '$a_1: 0$, $a_2: 10$, $a_3: 111$, $a_4: 110$; $L = 1.90\\text{ bit/tin}$.',
      sourceRef: 'Chương 3.pdf tr.15–18; dethimau.pdf Câu 38'
    },
    {
      id: 'ch3-ex-7',
      title: 'Đổi đa thức LSB-first, dịch vòng & nhân ma trận sinh G_(7,3)',
      topic: 'Mã Cyclic — Đa thức & Ma trận G',
      difficulty: 'Trung bình',
      prompt:
        'Cho mã Cyclic $(7,3)$ có đa thức sinh $g(x) = 1 + x^2 + x^3 + x^4$ theo quy ước $a_0$ bên trái (`dethimau.pdf` Câu 11 & 17). (a) Biểu diễn từ mã `11010` sang đa thức. (b) Lập ma trận sinh $G_{(7,3)}$ và xác định từ mã $u \\cdot G_{(7,3)}$ ứng với tổ hợp tin $u = 110$.',
      hint: 'Hàng $j$ ($j=0,1,2$) của $G$ là $x^j g(x)$ viết từ trái sang phải $(a_0, a_1, \\dots, a_6)$; nhân $x$ dịch vòng phải 1 bit.',
      checkPrompt: 'Nhập từ mã 7 bit kết quả $u \\cdot G_{(7,3)}$ khi $u = 110$:',
      expectedShortAnswer: '1110010',
      steps: [
        '**Câu (a):** Tổ hợp `11010` đọc từ trái sang phải $(a_0,a_1,a_2,a_3,a_4)=(1,1,0,1,0) \\implies a(x) = 1 + x + x^3$.',
        '**Câu (b):** Viết $g(x) = 1 + x^2 + x^3 + x^4$ dạng 7 bit ($a_0$ bên trái): hàng 1 là `1 0 1 1 1 0 0`.',
        '- Dịch phải 1 lần ($x\\cdot g(x)$): hàng 2 là `0 1 0 1 1 1 0`.',
        '- Dịch phải 2 lần ($x^2\\cdot g(x)$): hàng 3 là `0 0 1 0 1 1 1`.',
        'Khi $u = (1, 1, 0)$, ta cộng mod 2 hàng 1 và hàng 2 của $G_{(7,3)}$: `1011100` $\\oplus$ `0101110` $=$ `1110010`.'
      ],
      finalAnswer: '(a) $1+x+x^3$; (b) Hàng $G$: `1011100`, `0101110`, `0010111`; $u\\cdot G = 1110010$.',
      sourceRef: 'dethimau.pdf Câu 11, 17, 29'
    },
    {
      id: 'ch3-ex-8',
      title: 'Mã hóa hệ thống Cyclic (7,3) với g(x) = 1 + x^2 + x^3 + x^4',
      topic: 'Mã Cyclic — Mã hệ thống (7,3)',
      difficulty: 'Vận dụng',
      prompt:
        'Cho bộ mã sửa sai Cyclic $(7,3)$ có đa thức sinh $g(x) = 1 + x^2 + x^3 + x^4$ (quy ước $a_0$ bên trái). Hãy tìm từ mã hệ thống ứng với tổ hợp các dấu mang tin $a_i = 010$ (`dethimau.pdf` Câu 20).',
      hint: 'Ở đây $r = 7 - 3 = 4$. Tính $x^4 a_i(x)$, chia lấy dư cho $g(x)$ để tìm 4 bit kiểm tra $r(x)$ xếp bên trái.',
      checkPrompt: 'Nhập từ mã 7 bit hệ thống cho tổ hợp tin `010`:',
      expectedShortAnswer: '1110010',
      steps: [
        'Tổ hợp tin `010` ($a_0=0, a_1=1, a_2=0$) ứng với đa thức $a_i(x) = x$.',
        'Dịch phải $r = 4$ vị trí: $x^4 a_i(x) = x^5$.',
        'Chia $x^5$ cho $g(x) = x^4 + x^3 + x^2 + 1$ trên $GF(2)$:',
        '- Lần 1: $x^5 - x(x^4+x^3+x^2+1) = x^4 + x^3 + x$.',
        '- Lần 2: $(x^4+x^3+x) - 1(x^4+x^3+x^2+1) = x^2 + x + 1$. Vậy phần dư $r(x) = 1 + x + x^2 \\leftrightarrow 1110$.',
        'Ghép $f(x) = r(x) + x^4 a_i(x) = 1 + x + x^2 + x^5 \\leftrightarrow 1110010$ (`1110` kiểm tra bên trái + `010` tin bên phải).'
      ],
      finalAnswer: '$f(x) = 1 + x + x^2 + x^5 \\leftrightarrow 1110010$.',
      sourceRef: 'dethimau.pdf Câu 20'
    },
    {
      id: 'ch3-ex-9',
      title: 'Giải bài tập Slide tr.39: Giải mã Cyclic (7,4) cho β1, β2, β3',
      topic: 'Mã Cyclic — Giải mã chia dịch vòng',
      difficulty: 'Vận dụng',
      prompt:
        'Giải trọn vẹn **bài tập ví dụ chưa có lời giải tại `Chương 3.pdf` tr.39**: Bộ mã Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x^2 + x^3$ (sửa 1 lỗi $t=1$, quy ước $a_0$ bên trái). Dùng thuật toán chia dịch vòng tìm từ mã đúng và véc-tơ sai khi thu được: $\\beta_1 = 1011110$, $\\beta_2 = 1001010$, $\\beta_3 = 1001100$.',
      hint: 'Đổi mỗi $\\beta$ sang đa thức ($a_0$ bên trái), chia cho $g(x)=x^3+x^2+1$. Nếu trọng số dư $W[r(x)] > 1$, dịch vòng sang phải (nhân $x \\bmod (x^7+1)$) cho đến khi $W[r(x)] \\le 1$.',
      checkPrompt: 'Cả 3 tổ hợp $\\beta_1, \\beta_2, \\beta_3$ đều khôi phục về cùng một từ mã đúng 7 bit nào?',
      expectedShortAnswer: '1001110',
      steps: [
        '**1) Với $\\beta_1 = 1011110$:** $\\beta_1(x) = 1 + x^2 + x^3 + x^4 + x^5$. Chia cho $g(x) = x^3 + x^2 + 1$ được thương $x^2 + 1$ và dư $r(x) = x^2$ (`001`). Vì $W[r(x)] = 1 \\le t$ ngay ở lần chia đầu ($m=0$), véc-tơ sai $e_1 = 0010000$ (sai tại $a_2$), từ mã đúng $y_1 = \\beta_1 \\oplus e_1 = 1001110$.',
        '**2) Với $\\beta_2 = 1001010$:** $\\beta_2(x) = 1 + x^3 + x^5$. Chia cho $g(x)$ được dư $1 + x^2$ ($W=2 > 1$). Dịch vòng phải 1 lần $\\to 0100101$ ($W=2$); dịch lần 2 $\\to 1010010$ ($W=2$); dịch lần 3 $\\to 0101001$, chia cho $g(x)$ được dư $r(x) = 1$ ($W=1 \\le 1$). Sửa bit đầu của bản dịch 3 lần $\\to 1101001$, rồi dịch trái ngược 3 lần $\\to y_2 = 1001110$ (véc-tơ sai $e_2 = 0000100$, sai tại $a_4$).',
        '**3) Với $\\beta_3 = 1001100$:** Chia lần đầu được dư $1+x$ ($W=2 > 1$). Dịch phải lần 1 $\\to 0100110$ ($W=2$); dịch phải lần 2 $\\to 0010011$, chia cho $g(x)$ được dư $r(x) = 1$ ($W=1 \\le 1$). Sửa bit đầu thành `1010011` rồi dịch trái ngược 2 lần $\\to y_3 = 1001110$ (véc-tơ sai $e_3 = 0000010$, sai tại $a_5$).'
      ],
      finalAnswer: 'Cả 3 đều giải mã thành **`1001110`** (với véc-tơ sai lần lượt là `0010000`, `0000100`, `0000010`).',
      sourceRef: 'Chương 3.pdf tr.39 (Bài tập ví dụ)'
    },
    {
      id: 'ch3-ex-10',
      title: 'Giải mã Cyclic (7,4) tìm véc-tơ sai và từ mã đúng theo Đề mẫu',
      topic: 'Mã Cyclic — Đề thi mẫu Câu 1 & 10',
      difficulty: 'Vận dụng',
      prompt:
        'Sử dụng mã Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x^2 + x^3$ ($t=1$, $a_0$ bên trái): (a) Tìm véc-tơ sai khi thu được `1100101` (`dethimau.pdf` Câu 1). (b) Tìm tổ hợp mã đúng khi thu được `0110110` (`dethimau.pdf` Câu 10).',
      hint: 'Chia đa thức nhận được cho $g(x) = x^3 + x^2 + 1$; cả hai câu này đều có trọng số dư $W[r(x)] = 1$ ngay ở bước 1 ($m=0$).',
      checkPrompt: 'Nhập véc-tơ sai 7 bit của câu (a) khi thu được `1100101`:',
      expectedShortAnswer: '0100000',
      steps: [
        '**Câu (a):** `1100101` $\\leftrightarrow 1 + x + x^4 + x^6$. Chia $x^6 + x^4 + x + 1$ cho $x^3 + x^2 + 1$:',
        '- Thương $x^3 + x^2 + x + 1$, phần dư $r(x) = x \\leftrightarrow 0100000$ ($W[r(x)] = 1 \\le 1$). Vậy véc-tơ sai là **`0100000`** (lỗi tại bit $a_1$), từ mã đúng là `1000101`.',
        '**Câu (b):** `0110110` $\\leftrightarrow x + x^2 + x^4 + x^5$. Chia $x^5 + x^4 + x^2 + x$ cho $x^3 + x^2 + 1$:',
        '- Thương $x^2$, phần dư $r(x) = x \\leftrightarrow 0100000$ ($W[r(x)] = 1 \\le 1$). Sửa bit $a_1$: `0110110` $\\oplus$ `0100000` $=$ **`0010110`**.'
      ],
      finalAnswer: '(a) Véc-tơ sai `0100000`; (b) Tổ hợp mã đúng `0010110`.',
      sourceRef: 'dethimau.pdf Câu 1 & Câu 10'
    },
    {
      id: 'ch3-ex-11',
      title: 'Giải mã Cyclic (7,4) với g(x) = 1 + x + x^3 cho 1010010 và 1110110',
      topic: 'Mã Cyclic — Đề thi giữa kỳ',
      difficulty: 'Vận dụng',
      prompt:
        'Với mã Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x + x^3$ ($t=1$, $a_0$ bên trái): (a) Tìm từ mã đúng khi thu được `1010010` (`CÂU HỎI ÔN TẬP 2023,2024.docx` & `giữa kì 2024`). (b) Giải tiếp bài tập còn dang dở trong `C2 CSLTM.docx` dòng 320: thu được $\\beta_1 = 1110110$.',
      hint: 'Với `1010010`, chia ngay cho $g(x)$; với `1110110`, cần dịch vòng phải 3 lần để $W[r(x)] = 1$.',
      checkPrompt: 'Nhập từ mã đúng 7 bit của câu (a) khi thu được `1010010`:',
      expectedShortAnswer: '1110010',
      steps: [
        '**Câu (a) — `1010010`:** Đa thức $1 + x^2 + x^5$. Chia $x^5 + x^2 + 1$ cho $x^3 + x + 1$ được thương $x^2 + 1$ và dư $r(x) = x$ ($W=1 \\le 1$). Vậy véc-tơ sai là `0100000`, từ mã đúng là `1010010` $\\oplus$ `0100000` $=$ **`1110010`**.',
        '**Câu (b) — `1110110`:** Chia $1+x+x^2+x^4+x^5$ cho $1+x+x^3$ được dư $x+x^2$ ($W=2 > 1$). Dịch phải lần 1 (`0111011`) dư $W=3$; dịch phải lần 2 (`1011101`) dư $W=2$; dịch phải lần 3 (`1101110`) chia cho $1+x+x^3$ được dư $r(x) = 1$ ($W=1$). Cộng `1` vào bit đầu được `0101110`, dịch trái ngược 3 lần thu được **`1110010`** (véc-tơ sai `0000100`).'
      ],
      finalAnswer: 'Cả hai đều khôi phục thành **`1110010`** (với lỗi lần lượt là `0100000` và `0000100`).',
      sourceRef: '  ôn tập/CÂU HỎI ÔN TẬP 2023,2024.docx; C2 CSLTM.docx dòng 320; giữa kì 2024'
    }
  ],
  quizzes: [
    {
      id: 'ch3-q-1',
      type: 'mcq',
      topic: 'Đa thức mã Cyclic',
      prompt:
        'Theo quy ước của giáo trình ($a_0$ bên trái), tổ hợp mã $\\alpha_i^5 = 11010$ tương ứng với đa thức nào sau đây?',
      options: ['$1 + x + x^3$', '$x + x^3 + x^4$', '$1 + x^2 + x^4$', '$1 + x + x^2 + x^3$'],
      correctIndex: 0,
      explanation:
        'Đọc các bit từ trái sang phải $(a_0, a_1, a_2, a_3, a_4) = (1, 1, 0, 1, 0)$ ta có $a(x) = 1\\cdot x^0 + 1\\cdot x^1 + 0\\cdot x^2 + 1\\cdot x^3 + 0\\cdot x^4 = 1 + x + x^3$.',
      sourceRef: 'dethimau.pdf Câu 29'
    },
    {
      id: 'ch3-q-2',
      type: 'short-answer',
      topic: 'Tính Prefix',
      prompt: 'Tìm Prefix của từ mã `1011001`:',
      acceptedAnswers: ['101100'],
      explanation:
        'Theo định nghĩa trong giáo trình và dethimau.pdf Câu 4, Prefix của một tổ hợp mã là phần còn lại sau khi bỏ đi ký hiệu cuối cùng: bỏ bit `1` cuối của `1011001` được `101100`.',
      sourceRef: 'dethimau.pdf Câu 4'
    },
    {
      id: 'ch3-q-3',
      type: 'short-answer',
      topic: 'Giải mã Cyclic (7,4)',
      prompt:
        'Mã Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x^2 + x^3$ ($a_0$ bên trái). Tìm **véc-tơ sai** 7 bit khi phía thu nhận được `1100101`:',
      acceptedAnswers: ['0100000'],
      explanation:
        'Chia $1 + x + x^4 + x^6$ cho $1 + x^2 + x^3$ trên $GF(2)$ được dư $r(x) = x$ ($W=1$), tương ứng véc-tơ sai `0100000`.',
      sourceRef: 'dethimau.pdf Câu 1'
    },
    {
      id: 'ch3-q-4',
      type: 'mcq',
      topic: 'Phân loại mã',
      prompt: 'Bạn hãy cho biết các cách có thể để phân loại mã?',
      options: [
        'Phân loại theo độ dư của bộ mã',
        'Phân loại theo độ dài từ mã',
        'Phân loại theo cơ số của bộ mã',
        'Tất cả các phương án trên'
      ],
      correctIndex: 3,
      explanation:
        'Theo Chương 3.pdf tr.10 và dethimau.pdf Câu 9, mã được phân loại theo cả 3 tiêu chí: độ dư, độ dài từ mã và cơ số của bộ mã.',
      sourceRef: 'dethimau.pdf Câu 9'
    },
    {
      id: 'ch3-q-5',
      type: 'short-answer',
      topic: 'Giải mã Cyclic (7,4)',
      prompt:
        'Bộ mã sửa sai Cyclic $(7,4)$ có đa thức sinh $g(x) = 1 + x^2 + x^3$ ($a_0$ bên trái). Tìm **tổ hợp mã đúng** 7 bit khi phía thu nhận được `0110110`:',
      acceptedAnswers: ['0010110'],
      explanation:
        'Chia $x + x^2 + x^4 + x^5$ cho $1 + x^2 + x^3$ được dư $r(x) = x \\leftrightarrow 0100000$. Cộng mod 2 với `0110110` cho kết quả `0010110`.',
      sourceRef: 'dethimau.pdf Câu 10'
    },
    {
      id: 'ch3-q-6',
      type: 'short-answer',
      topic: 'Ma trận sinh G',
      prompt:
        'Bộ mã Cyclic $(7,3)$ có ma trận sinh $G$ gồm 3 hàng `1011100`, `0101110`, `0010111`. Xác định từ mã 7 bit ứng với tổ hợp dấu mang tin `110`:',
      acceptedAnswers: ['1110010'],
      explanation:
        '$u \\cdot G = 1\\cdot(1011100) \\oplus 1\\cdot(0101110) \\oplus 0\\cdot(0010111) = 1110010$.',
      sourceRef: 'dethimau.pdf Câu 11'
    },
    {
      id: 'ch3-q-7',
      type: 'short-answer',
      topic: 'Khoảng cách Hamming',
      prompt: 'Cho hai từ mã $\\alpha_i^8 = 01011101$ và $\\alpha_j^8 = 10010010$. Khoảng cách Hamming giữa hai từ mã trên bằng bao nhiêu?',
      acceptedAnswers: ['6'],
      numericTolerance: 0.001,
      explanation:
        'Cộng mod 2 từng vị trí: `01011101` $\\oplus$ `10010010` $=$ `11001111`, có đúng 6 bit `1` (khác nhau tại các vị trí 1, 2, 5, 6, 7, 8) nên $d = 6$.',
      sourceRef: 'dethimau.pdf Câu 14'
    },
    {
      id: 'ch3-q-8',
      type: 'mcq',
      topic: 'Ma trận sinh G',
      prompt:
        'Xác định ma trận sinh $G_{(7,3)}$ cho mã Cyclic $(7,3)$ có đa thức sinh $g(x) = 1 + x^2 + x^3 + x^4$ ($a_0$ bên trái):',
      options: [
        'Hàng: `1010100`, `0100110`, `0010111`',
        'Hàng: `1011100`, `0101010`, `0010110`',
        'Hàng: `1011100`, `0101110`, `1000111`',
        'Hàng: `1011100`, `0101110`, `0010111`'
      ],
      correctIndex: 3,
      explanation:
        '$g(x) = 1 + 0x + x^2 + x^3 + x^4 \\leftrightarrow 1011100$. Dịch vòng phải 1 bit được `0101110`, dịch thêm 1 bit được `0010111`.',
      sourceRef: 'dethimau.pdf Câu 17'
    },
    {
      id: 'ch3-q-9',
      type: 'short-answer',
      topic: 'Mã hóa hệ thống Cyclic',
      prompt:
        'Cho bộ mã sửa sai Cyclic $(7,3)$ có đa thức sinh $g(x) = 1 + x^2 + x^3 + x^4$ ($a_0$ bên trái). Tìm từ mã hệ thống 7 bit ứng với tổ hợp dấu mang tin `010`:',
      acceptedAnswers: ['1110010'],
      explanation:
        '$a_i(x) = x \\implies x^4 a_i(x) = x^5$. Chia $x^5$ cho $g(x)$ dư $r(x) = 1 + x + x^2 \\leftrightarrow 1110$, ghép $f(x) = r(x) + x^4 a_i(x) \\leftrightarrow 1110010$.',
      sourceRef: 'dethimau.pdf Câu 20'
    },
    {
      id: 'ch3-q-10',
      type: 'mcq',
      topic: 'Tính Prefix — Bộ mã hợp lệ',
      prompt: 'Khi truyền tin trên kênh không nhiễu, bộ mã nào sau đây được dùng để mã hóa cho các tin của nguồn rời rạc?',
      options: [
        '`11, 10, 01, 011, 0001, 0000`',
        '`11, 10, 01, 001, 0001, 0000`',
        '`11, 10, 01, 001, 0010, 0000`',
        '`11, 10, 01, 010, 0001, 0000`'
      ],
      correctIndex: 1,
      explanation:
        'A có `01` là đầu của `011`; C có `001` là đầu của `0010`; D có `01` là đầu của `010`. Chỉ B (`11, 10, 01, 001, 0001, 0000`) thỏa tính Prefix.',
      sourceRef: 'dethimau.pdf Câu 22'
    },
    {
      id: 'ch3-q-11',
      type: 'mcq',
      topic: 'Tham số mã khống chế sai',
      prompt: 'Với bộ mã có khả năng phát hiện và sửa sai cho trước, việc chọn số dấu mang tin phụ thuộc vào tham số nào sau đây?',
      options: [
        'Khoảng cách cực tiểu $d_0$',
        'Phương pháp phân hoạch các từ mã',
        'Độ dài từ mã',
        'Số tin cần mã hóa'
      ],
      correctIndex: 0,
      explanation:
        'Theo dethimau.pdf Câu 27 và Chương 3.pdf tr.22–27, khả năng phát hiện/sửa sai quyết định bởi $d_0$, từ đó ràng buộc số dấu kiểm tra $r$ và số dấu mang tin $k$.',
      sourceRef: 'dethimau.pdf Câu 27'
    },
    {
      id: 'ch3-q-12',
      type: 'mcq',
      topic: 'Độ dài trung bình L',
      prompt:
        'Mã hóa thống kê tối ưu cho nguồn 9 tin có xác suất $\\{\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{16}, \\frac{1}{16}, \\frac{1}{16}, \\frac{1}{32}, \\frac{1}{64}, \\frac{1}{128}, \\frac{1}{128}\\}$. Độ dài trung bình $L$ của từ mã bằng:',
      options: ['2,109 (Dấu)', '1,039 (Dấu)', '2,139 (Dấu)', '1,019 (Dấu)'],
      correctIndex: 0,
      explanation:
        'Vì mọi xác suất đều có dạng $2^{-n_i}$, ta có $L = H(A) = \\frac{1}{2}(1) + \\frac{1}{4}(2) + \\frac{3}{16}(4) + \\frac{1}{32}(5) + \\frac{1}{64}(6) + \\frac{2}{128}(7) = 2,109375 \\approx 2,109$ (Dấu).',
      sourceRef: 'dethimau.pdf Câu 36'
    },
    {
      id: 'ch3-q-13',
      type: 'mcq',
      topic: 'Tính Prefix — Bộ mã không hợp lệ',
      prompt: 'Bộ mã nào sau đây **KHÔNG** được dùng để mã hóa cho các tin của nguồn rời rạc?',
      options: [
        '`0, 100, 101, 110, 1110, 1111`',
        '`0, 100, 011, 110, 1110, 1111`',
        '`1, 00, 010, 0110, 0111`',
        '`0, 11, 101, 1000, 1001`'
      ],
      correctIndex: 1,
      explanation:
        'Trong phương án B, từ mã `0` là phần đầu của từ mã `011` nên vi phạm điều kiện Prefix.',
      sourceRef: 'dethimau.pdf Câu 39'
    },
    {
      id: 'ch3-q-14',
      type: 'mcq',
      topic: 'Đa thức sinh g(x)',
      prompt: 'Phát biểu nào sau đây **ĐÚNG** về thuộc tính của đa thức sinh $g(x)$ của mã Cyclic $C(n, k)$?',
      options: [
        'Bậc cao nhất của $g(x)$ xác định số dấu mang tin $k$',
        'Thành phần tự do của $g(x)$ luôn bằng $0$',
        '$g(x)$ là nhân tử của $x^n + 1$, có $g_0 = 1$ và bậc $r = n - k$ là số dấu kiểm tra',
        'Đa thức sinh là một nhân tử của $x^{n+1}$'
      ],
      correctIndex: 2,
      explanation:
        'Đính chính câu bẫy trong dethimau.pdf Câu 40: $g(x)$ là ước của $x^n + 1$ (không phải $x^{n+1}$), luôn có $g_0 = 1$, và bậc $r = n - k$ là số dấu kiểm tra (không phải số dấu mang tin).',
      sourceRef: 'Chương 3.pdf tr.32–33; Errata dethimau Câu 40'
    },
    {
      id: 'ch3-q-15',
      type: 'mcq',
      topic: 'Bài tập tr.39 — Chương 3.pdf',
      prompt:
        'Mã Cyclic $(7,4)$ có $g(x) = 1 + x^2 + x^3$ ($a_0$ bên trái). Khi thu được $\\beta_2 = 1001010$ trên kênh nhiễu, từ mã đúng khôi phục được là:',
      options: ['`1001110`', '`1001011`', '`1011110`', '`0001010`'],
      correctIndex: 0,
      explanation:
        'Theo lời giải bài tập Chương 3.pdf tr.39, dịch phải 3 lần $\\beta_2 = 1001010 \\to 0101001$ chia $g(x)$ dư $1$, sửa bit này và dịch trái 3 lần cho từ mã đúng `1001110` (sai tại $a_4$).',
      sourceRef: 'Chương 3.pdf tr.39'
    },
    {
      id: 'ch3-q-16',
      type: 'mcq',
      topic: 'Phép dịch vòng LSB-first',
      prompt:
        'Theo quy ước $a_0$ bên trái ($a(x) = \\sum_{j=0}^{n-1} a_j x^j$), khi nhân đa thức $a(x)$ với $x$ lấy $\\bmod (x^n + 1)$, tổ hợp bit thay đổi thế nào?',
      options: [
        'Dịch vòng sang TRÁI 1 dấu mã',
        'Dịch vòng sang PHẢI 1 dấu mã',
        'Đảo ngược toàn bộ thứ tự các bit',
        'Bù 1 toàn bộ các bit'
      ],
      correctIndex: 1,
      explanation:
        'Theo Chương 3.pdf tr.31: $x\\cdot(a_0 + a_1 x + \\dots + a_{n-1}x^{n-1}) \\bmod (x^n+1) = a_{n-1} + a_0 x + \\dots + a_{n-2}x^{n-1}$, tức bit đứng đầu nhảy về cuối và cả dãy dịch vòng sang PHẢI 1 bit.',
      sourceRef: 'Chương 3.pdf tr.31'
    },
    {
      id: 'ch3-q-17',
      type: 'mcq',
      topic: 'Cấu trúc từ mã hệ thống',
      prompt:
        'Trong mã hóa hệ thống Cyclic $(n,k)$ với công thức $f(x) = r(x) + x^r a_i(x)$ (theo quy ước $a_0$ bên trái), vị trí các bit trong từ mã $f(x)$ được bố trí ra sao?',
      options: [
        '$k$ bit mang tin ở bên trái, $r$ bit kiểm tra ở bên phải',
        '$r$ bit kiểm tra ở bên trái, $k$ bit mang tin ở bên phải',
        'Bit kiểm tra và bit mang tin xen kẽ nhau',
        'Bit kiểm tra nằm ở chính giữa từ mã'
      ],
      correctIndex: 1,
      explanation:
        'Do $r(x)$ có bậc $\\le r-1$ tương ứng $a_0\\dots a_{r-1}$ (bên trái) và $x^r a_i(x)$ ứng với $a_r\\dots a_{n-1}$ (bên phải), nên $r$ bit kiểm tra ở bên trái và $k$ bit mang tin ở bên phải.',
      sourceRef: 'Chương 3.pdf tr.34'
    },
    {
      id: 'ch3-q-18',
      type: 'mcq',
      topic: 'Khả năng sửa sai & d_0',
      prompt: 'Để một bộ mã đều nhị phân có thể **đồng thời phát hiện $\\delta = 3$ lỗi và sửa $t = 1$ lỗi**, khoảng cách cực tiểu $d_0$ phải thỏa mãn điều kiện nào?',
      options: ['$d_0 \\ge 3$', '$d_0 \\ge 4$', '$d_0 \\ge 5$', '$d_0 \\ge 7$'],
      correctIndex: 2,
      explanation:
        'Theo Định lý 3 (Chương 3.pdf tr.23): $d_0 \\ge \\delta + t + 1 = 3 + 1 + 1 = 5$.',
      sourceRef: 'Chương 3.pdf tr.23'
    },
    {
      id: 'ch3-q-19',
      type: 'mcq',
      topic: 'Số tổ hợp mã cấm',
      prompt: 'Một bộ mã khối đều nhị phân $(7, 4)$ có bao nhiêu **tổ hợp mã cấm**?',
      options: ['16', '112', '128', '28'],
      correctIndex: 1,
      explanation:
        '$N_0 = 2^7 = 128$, số từ mã dùng $N = 2^4 = 16 \\implies$ số tổ hợp mã cấm $N_0 - N = 128 - 16 = 112$.',
      sourceRef: 'Chương 3.pdf tr.21'
    },
    {
      id: 'ch3-q-20',
      type: 'mcq',
      topic: 'Giới hạn Hamming',
      prompt: 'Điều kiện cần theo giới hạn Hamming để bộ mã đều $(n, k)$ sửa được tất cả sai đơn ($t = 1$) là:',
      options: ['$2^r \\ge n$', '$2^r \\ge 1 + n$', '$2^k \\ge 1 + n$', '$2^n \\le 1 + r$'],
      correctIndex: 1,
      explanation:
        'Theo công thức (3.7) với $T = n$: $2^n \\ge 2^k(1+n) \\iff 2^{n-k} = 2^r \\ge 1 + n$.',
      sourceRef: 'Chương 3.pdf tr.26'
    },
    {
      id: 'ch3-q-21',
      type: 'mcq',
      topic: 'Định lý Shannon mã hóa nguồn',
      prompt: 'Khi nguồn gồm $s$ tin có xác suất $p(a_i) = 2^{-n_i}$, mã Huffman đạt độ dài trung bình $L$ như thế nào so với Entropie $H(A)$?',
      options: ['$L < H(A)$', '$L = H(A)$', '$L = H(A) + 1$', '$L = \\log_2 s$'],
      correctIndex: 1,
      explanation:
        'Khi mọi $p(a_i) = m^{-n_i}$, giới hạn dưới của Định lý Shannon đạt dấu bằng: $L = H(A)/\\log_2 m$ (với $m=2$ là $L = H(A)$).',
      sourceRef: 'Chương 3.pdf tr.13–14'
    },
    {
      id: 'ch3-q-22',
      type: 'mcq',
      topic: 'Mã Huffman — Quy ước nhánh',
      prompt:
        'Cho nguồn 4 tin $a_1(0.5), a_2(0.25), a_3(0.125), a_4(0.125)$ với quy ước **nhánh trên là `1`, nhánh dưới là `0`**. Từ mã của $a_3$ là:',
      options: ['`110`', '`001`', '`01`', '`10`'],
      correctIndex: 1,
      explanation:
        'Ghép $a_3(0.125)$ (trên `1`) và $a_4(0.125)$ (dưới `0`) $\\to 0.25$; ghép $a_2(0.25)$ (trên `1`) với nút $0.25$ (dưới `0`) $\\to 0.5$; ghép $a_1(0.5)$ (trên `1`) với nút $0.5$ (dưới `0`) $\\to 1.0$. Đọc từ gốc về $a_3$: `0` $\\to$ `0` $\\to$ `1` = `001`.',
      sourceRef: 'Chương 3.pdf tr.15'
    },
    {
      id: 'ch3-q-23',
      type: 'mcq',
      topic: 'Độ dư bộ mã đều',
      prompt: 'Xây dựng bộ mã đều nhị phân độ dài $n = 4$ để mã hóa nguồn $s = 16$ tin đồng xác suất. Độ dư $D_m$ của bộ mã bằng:',
      options: ['$0$', '$0.25$', '$0.5$', '$1$'],
      correctIndex: 0,
      explanation:
        'Vì $s = m^n = 2^4 = 16$, theo (3.1) ta có $H(A)_{\\max} = H(V)_{\\max} = 4\\text{ Bit} \\implies D_m = 0$.',
      sourceRef: 'Chương 3.pdf tr.5'
    },
    {
      id: 'ch3-q-24',
      type: 'short-answer',
      topic: 'Đa thức sang bit (LSB-first)',
      prompt:
        'Với độ dài $n = 6$ và quy ước $a_0$ bên trái, đa thức $a(x) = 1 + x + x^3 + x^5$ tương ứng với tổ hợp nhị phân nào?',
      acceptedAnswers: ['110101'],
      explanation:
        'Các hệ số từ $x^0$ đến $x^5$ là $(a_0, a_1, a_2, a_3, a_4, a_5) = (1, 1, 0, 1, 0, 1) \\to$ `110101`.',
      sourceRef: 'Đề thi K17 Câu 17'
    },
    {
      id: 'ch3-q-25',
      type: 'short-answer',
      topic: 'Giải mã Cyclic (7,4)',
      prompt:
        'Mã Cyclic $(7,4)$ có $g(x) = 1 + x + x^3$ ($a_0$ bên trái). Khi phía thu nhận được `1010010`, hãy tìm **từ mã phát đúng** 7 bit:',
      acceptedAnswers: ['1110010'],
      explanation:
        'Chia $1 + x^2 + x^5$ cho $1 + x + x^3$ được dư $r(x) = x \\leftrightarrow 0100000$. Cộng mod 2 với `1010010` cho `1110010`.',
      sourceRef: 'giữa kì 2024/l02 Câu 20; Ôn tập 2023-2024'
    },
    {
      id: 'ch3-q-26',
      type: 'short-answer',
      topic: 'Mã hóa Cyclic (7,4)',
      prompt:
        'Mã Cyclic $(7,4)$ có $g(x) = 1 + x + x^3$ ($a_0$ bên trái). Tìm từ mã hệ thống 7 bit ứng với tổ hợp dấu mang tin `1110`:',
      acceptedAnswers: ['0101110'],
      explanation:
        '$a_i(x) = 1 + x + x^2 \\implies x^3 a_i(x) = x^3 + x^4 + x^5$. Chia $(x^5 + x^4 + x^3)$ cho $(x^3 + x + 1)$ trên $GF(2)$ được thương $x^2 + x$ và phần dư $r(x) = x \\leftrightarrow 010$. Ghép $r(x) + x^3 a_i(x) = x + x^3 + x^4 + x^5 \\leftrightarrow 0101110$.',
      sourceRef: '  ôn tập/CÂU HỎI ÔN TẬP 2023,2024.docx Câu 2c'
    }
  ]
};
