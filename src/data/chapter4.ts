import type { ChapterContent } from '../types/course';

export const chapter4: ChapterContent = {
  id: 'ch4',
  number: 4,
  title: 'Chương 4: Cơ sở lý thuyết tín hiệu',
  subtitle: 'Biểu diễn phổ Fourier, tín hiệu ngẫu nhiên (Wiener–Khinchin), biến đổi Hilbert và chuỗi Kachennhicov',
  overview:
    'Chương 4 được biên soạn **từ nền tảng cơ bản cho người mới học** theo đúng `Chương 4.pdf` `(4.1)–(4.37)`: (4.1) phân tích phổ tín hiệu tiền định (Fourier thực/phức, tích phân Fourier, Parseval); (4.2) đặc trưng thống kê & vật lý của tín hiệu ngẫu nhiên và nhiễu (kỳ vọng, tự tương quan, Wiener–Khinchin, bề rộng phổ $\\Delta\\omega$); (4.3) tín hiệu giải tích (Hilbert) và biểu diễn hình học bằng chuỗi Kachennhicov.',
  sections: [
    {
      id: 'ch4-sec-1',
      code: '4.1',
      title: 'Biểu diễn phổ cho thể hiện của tín hiệu (Fourier & Parseval)',
      summary:
        'Vì sao cần phổ tần số? Tín hiệu trong miền thời gian cho biết biên độ biến đổi theo $t$, nhưng khi qua mạch lọc hay kênh truyền giới hạn băng thông, ta cần biết tín hiệu chứa những tần số nào. **Biến đổi Fourier** phân tích tín hiệu thành tổng (hoặc tích phân) các thành phần điều hòa sin/cos.',
      keyPoints: [
        '**Khai triển trực giao (4.1):** Biểu diễn $x(t)$ theo hệ hàm trực giao $\\{U_n(t)\\}$ trên $[0, T]$ sao cho tích vô hướng $\\int_T U_n(t)U_m(t)\\,dt = 0$ khi $n \\neq m$.',
        '**Ý nghĩa phổ tần số $X(\\omega)$:** Đặc trưng cho **sự phân bố biên độ trên các thành phần tần số** (`dethimau.pdf` Câu 6).',
        '**Phổ biên độ và phổ pha dạng phức:** $|C_n| = \\sqrt{\\operatorname{Re}^2[C_n] + \\operatorname{Im}^2[C_n]}$ và $\\varphi_n = \\operatorname{arctg}\\frac{\\operatorname{Im}[C_n]}{\\operatorname{Re}[C_n]}$.',
        '**4 thuộc tính biến đổi Fourier quan trọng:** (1) *Tuyến tính*; (2) *Tịnh tiến (dịch trễ)* $x(t-\\tau) \\leftrightarrow e^{-j\\omega\\tau}X(\\omega)$ (gây **di pha** $\\omega\\tau$, giữ nguyên $|X(\\omega)|$); (3) *Đồng dạng* $x(at) \\leftrightarrow \\frac{1}{|a|}X(\\omega/a)$ (**dãn thang thời gian kéo theo co thang tần số**); (4) *Định lý Parseval* bảo toàn năng lượng giữa miền thời gian và tần số.'
      ],
      formulas: [
        {
          id: 'ch4-f-1',
          code: '(4.1)–(4.2)',
          label: 'Khai triển trực giao và Chuỗi Fourier dạng thực',
          equation: 'x(t) = \\frac{1}{2}a_0 + \\sum_{n=1}^{\\infty} (a_n \\cos n\\omega_0 t + b_n \\sin n\\omega_0 t), \\qquad a_0 = \\frac{2}{T}\\int_T x(t)\\,dt',
          description: 'Hệ số điều hòa: $a_n = \\frac{2}{T}\\int_T x(t)\\cos n\\omega_0 t\\,dt$, $b_n = \\frac{2}{T}\\int_T x(t)\\sin n\\omega_0 t\\,dt$ với $\\omega_0 = 2\\pi/T$.'
        },
        {
          id: 'ch4-f-2',
          code: '(4.3)–(4.4)',
          label: 'Chuỗi Fourier dạng phức',
          equation: 'x(t) = \\sum_{n=-\\infty}^{\\infty} C_n e^{jn\\omega_0 t}, \\qquad C_n = \\frac{1}{2}(a_n - jb_n) = \\frac{1}{T}\\int_T x(t)e^{-jn\\omega_0 t}\\,dt',
          description: 'Phổ biên độ $|C_n|$ là hàm chẵn, phổ pha $\\varphi_n$ là hàm lẻ đối với tín hiệu thực.'
        },
        {
          id: 'ch4-f-3',
          code: '(4.5)–(4.6)',
          label: 'Tích phân Fourier (hàm không tuần hoàn) và Định lý Parseval',
          equation: 'X(\\omega) = \\int_{-\\infty}^{\\infty} x(t)e^{-j\\omega t}\\,dt, \\qquad E = \\int_{-\\infty}^{\\infty} x^2(t)\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |X(\\omega)|^2\\,d\\omega',
          description: 'Tổng năng lượng tín hiệu trên miền thời gian bằng $1/(2\\pi)$ tích phân mật độ phổ năng lượng theo $\\omega$.'
        }
      ],
      notes: [
        'Đính chính slide Chương 4.pdf tr.6: Slide ghi a_0 = (1/T) tích phân x(t) dt kèm (1/2)a_0 ở (4.2) và in nhầm sin thay cho cos trong tích phân trực giao; hệ số nhất quán với (1/2)a_0 phải là a_0 = (2/T) tích phân x(t) dt.',
        'Đính chính slide Chương 4.pdf tr.7: Công thức (4.3) in nhầm cận dưới n=0, đã được sửa đúng thành n=-\\infty ở (4.4) tr.8.'
      ]
    },
    {
      id: 'ch4-sec-2',
      code: '4.2',
      title: 'Đặc trưng thống kê & vật lý của THNN (Wiener–Khinchin)',
      summary:
        'Khác với tín hiệu xác định, **tín hiệu ngẫu nhiên (THNN)** và nhiễu có **vô hạn thể hiện** và không khả tích tuyệt đối trên $(-\\infty, +\\infty)$ nên không áp dụng trực tiếp được biến đổi Fourier thông thường. Ta phải khảo sát qua **đặc trưng thống kê** (kỳ vọng, phương sai, tự tương quan) và **mật độ phổ công suất $G(\\omega)$**.',
      keyPoints: [
        '**Phân loại nhiễu (5 tiêu chí):** theo phổ (dải rộng/trắng vs dải hẹp/màu); nguồn gốc (công nghiệp, khí quyển, vũ trụ); thời gian (liên tục vs rời rạc/xung/tập trung); phương thức tác động (cộng, nhân, hỗn hợp); bức xạ (tích cực vs thụ động).',
        '**Quá trình ngẫu nhiên quy tâm (QTNN quy tâm):** là quá trình có kỳ vọng toán học bằng không: $m_x(t) = 0$.',
        '**QTNN dừng & Ergodic:** Dừng (kỳ vọng hằng số, $R_x(t_1,t_2) = R(\\tau)$ chỉ phụ thuộc hiệu $\\tau = t_2 - t_1$); Ergodic (trung bình tập hợp bằng trung bình thời gian trên một thể hiện đủ dài).',
        '**Cặp biến đổi Wiener–Khinchin (slide viết "Winner-Khinchin"):** Liên hệ song ánh giữa hàm tự tương quan $R(\\tau)$ (miền thời gian) và mật độ phổ công suất $G(\\omega)$ (miền tần số) cho QTNN dừng quy tâm.',
        '**Bề rộng phổ công suất $\\Delta\\omega$:** Bề rộng của hình chữ nhật có chiều cao bằng cực đại $G(\\omega_0)$ và diện tích bằng diện tích dưới đường cong $G(\\omega)$ trên $[0, \\infty)$.'
      ],
      formulas: [
        {
          id: 'ch4-f-4',
          code: '(4.7)–(4.11)',
          label: 'Kỳ vọng, Phương sai và Hàm tự tương quan (HTTQ)',
          equation: 'm_x(t) = \\int_{-\\infty}^{\\infty} x\\,W(x,t)\\,dx, \\qquad R_x(t_1,t_2) = M\\{[x(t_1)-m_x(t_1)][x(t_2)-m_x(t_2)]\\}, \\qquad r_x(t_1,t_2) = \\frac{R_x(t_1,t_2)}{\\sigma_x(t_1)\\sigma_x(t_2)}',
          description: 'Phương sai $D[x(t)] = R_x(t,t) = \\sigma_x^2(t)$; khi $\\tau = 0$ thì $R(0) = D_x$ (công suất thành phần xoay chiều).'
        },
        {
          id: 'ch4-f-5',
          code: '(4.16)–(4.21)',
          label: 'Mật độ phổ công suất G(ω) và Cặp biến đổi Wiener–Khinchin',
          equation: 'G(\\omega) = M\\left\\{\\lim_{T\\to\\infty}\\frac{|X_T(\\omega)|^2}{T}\\right\\} = \\int_{-\\infty}^{\\infty} R(\\tau)e^{-j\\omega\\tau}\\,d\\tau, \\qquad R(\\tau) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G(\\omega)e^{j\\omega\\tau}\\,d\\omega',
          description: 'Nếu $x(t)$ là tín hiệu thực, $R(\\tau)$ và $G(\\omega)$ đều là hàm chẵn, thực.'
        },
        {
          id: 'ch4-f-6',
          code: '(4.22)',
          label: 'Bề rộng phổ công suất tương đương Δω',
          equation: '\\Delta\\omega = \\frac{\\int_0^{\\infty} G(\\omega)\\,d\\omega}{G(\\omega_0)}',
          unit: 'rad/s',
          description: 'Trong đó $G(\\omega_0) = \\max_{\\omega} G(\\omega)$. Slide tr.26 đánh nhầm nhãn công thức này là (2.22).'
        }
      ],
      notes: [
        'Đính chính slide Chương 4.pdf: tr.17 (4.10) in nhầm mẫu số r_x(t_1)r_x(t_2) thay vì \\sigma_x(t_1)\\sigma_x(t_2); tr.18 trung bình thời gian Ergodic thiếu toán tử \\lim_{T\\to\\infty}(1/T)\\int_{-T/2}^{T/2}; tr.22 (4.14–4.15) ghi nhầm cận tần số \\pm T/2 thay vì \\pm\\infty.'
      ]
    },
    {
      id: 'ch4-sec-3',
      code: '4.3',
      title: 'Biểu diễn phức (Hilbert) & Biểu diễn hình học (Kachennhicov)',
      summary:
        'Để tách riêng **đường bao biên độ** và **pha tức thời** của tín hiệu thực $x(t)$, ta ghép thêm phần ảo $\\hat{x}(t)$ là **biến đổi Hilbert** tạo thành tín hiệu giải tích $\\dot{x}(t) = x(t) + j\\hat{x}(t)$. Để đánh giá khả năng chống nhiễu trong không gian đa chiều, ta dùng **chuỗi lấy mẫu Kachennhicov** và **cầu nhiễu**.',
      keyPoints: [
        '**Quy tắc thực hành biến đổi Hilbert (dịch pha $-90^\\circ$):** $\\cos(\\omega t) \\mapsto \\sin(\\omega t)$ và $\\sin(\\omega t) \\mapsto -\\cos(\\omega t)$ (giữ nguyên hệ số biên độ và tần số).',
        '**3 yếu tố của tín hiệu giải tích $\\dot{x}(t) = A(t)e^{j\\theta(t)}$:** (1) *Đường bao / biên độ tức thời* $A(t) = \\sqrt{x^2 + \\hat{x}^2} \\ge |x(t)|$; (2) *Pha tức thời* $\\theta(t) = \\operatorname{arctg}(\\hat{x}/x)$; (3) *Tần số góc tức thời* $\\omega(t) = \\theta\'(t)$.',
        '**Định lý lấy mẫu Kachennhicov (Kotelnikov):** Tín hiệu có phổ giới hạn trên $f_c$ được khôi phục chính xác từ các mẫu cách nhau $\\Delta t \\le \\frac{1}{2f_c}$ (trong khoảng $T$ có $n = 2f_c T$ mẫu).',
        '**Ý nghĩa hình học & Đáy tín hiệu $B = f_c T$:** Mỗi tín hiệu là một điểm/véc-tơ trong không gian $n$ chiều với chuẩn $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2BP}$. Tín hiệu có đáy $B$ càng lớn thì các điểm tín hiệu càng nằm xa nhau vượt khỏi bán kính cầu nhiễu, chống nhiễu càng tốt.'
      ],
      formulas: [
        {
          id: 'ch4-f-7',
          code: '(4.25)–(4.30)',
          label: 'Biến đổi Hilbert và quy tắc trên chuỗi/tích phân Fourier',
          equation: '\\hat{x}(t) = \\frac{1}{\\pi}\\int_{-\\infty}^{\\infty} \\frac{x(\\tau)}{t - \\tau}\\,d\\tau, \\qquad a\\cos\\omega t + b\\sin\\omega t \\xrightarrow{H} a\\sin\\omega t - b\\cos\\omega t',
          description: 'Slide tr.30 (4.26) in nhầm x^(t) trong tử số (đúng là x^(\\tau)) và tr.33 (4.30) in thiếu dấu tích phân.'
        },
        {
          id: 'ch4-f-8',
          code: '(4.31)–(4.34)',
          label: '3 yếu tố của tín hiệu giải tích',
          equation: 'A(t) = \\sqrt{x^2 + \\hat{x}^2}, \\qquad \\theta(t) = \\operatorname{arctg}\\frac{\\hat{x}(t)}{x(t)}, \\qquad \\omega(t) = \\frac{x\\hat{x}\' - \\hat{x}x\'}{x^2 + \\hat{x}^2}',
          description: 'Đây là dạng hỏi trực tiếp cả ở câu lý thuyết và bài tập tính đạo hàm pha.'
        },
        {
          id: 'ch4-f-9',
          code: '(4.35)–(4.37)',
          label: 'Chuỗi Kachennhicov, Đáy tín hiệu B và Chuẩn véc-tơ tín hiệu',
          equation: 'x(t) = \\sum_{k=-\\infty}^{\\infty} x(k)\\frac{\\sin\\omega_c(t-k\\Delta t)}{\\omega_c(t-k\\Delta t)}, \\qquad \\Delta t \\le \\frac{1}{2f_c}, \\qquad B = f_c T = \\frac{n}{2}, \\qquad \\|\\overrightarrow{x(t)}\\| = \\sqrt{2f_c E} = \\sqrt{nP} = \\sqrt{2BP}',
          description: 'Năng lượng trên đoạn $T$ gồm $n$ mẫu là $E = \\frac{1}{2f_c}\\sum_{k=1}^n x(k)^2$.'
        }
      ],
      diagramId: 'noise-sphere'
    }
  ],
  exercises: [
    {
      id: 'ch4-ex-1',
      title: 'Khoảng lấy mẫu Kachennhicov và Đáy tín hiệu B',
      topic: 'Chuỗi Kachennhicov',
      difficulty: 'Cơ bản',
      prompt:
        'Một tín hiệu có phổ giới hạn trên ở tần số $f_c = 4\\text{ kHz}$ và thời gian quan sát $T = 0.01\\text{ s}$. Hãy tính khoảng lấy mẫu tối đa $\\Delta t_{\\max}$ và đáy tín hiệu $B = f_c T$.',
      hint: 'Áp dụng $\\Delta t \\le \\frac{1}{2f_c}$ và $B = f_c \\cdot T$ (đổi $4\\text{ kHz} = 4000\\text{ Hz}$).',
      checkPrompt: 'Tính đáy tín hiệu $B = f_c \\cdot T$:',
      expectedShortAnswer: '40',
      numericTolerance: 0.001,
      steps: [
        'Đổi đơn vị: $f_c = 4\\text{ kHz} = 4000\\text{ Hz}$.',
        'Khoảng lấy mẫu tối đa: $\\Delta t_{\\max} = \\frac{1}{2f_c} = \\frac{1}{2 \\times 4000} = 1.25 \\times 10^{-4}\\text{ s} = 0.125\\text{ ms}$.',
        'Đáy của tín hiệu: $B = f_c \\cdot T = 4000 \\times 0.01 = 40$ (tương ứng $n = 2B = 80$ điểm mẫu).'
      ],
      finalAnswer: '$\\Delta t_{\\max} = 0.125\\text{ ms}$; đáy tín hiệu $B = 40$.',
      sourceRef: 'Chương 4.pdf tr.38–43'
    },
    {
      id: 'ch4-ex-2',
      title: 'Tìm liên hợp Hilbert và biên độ tức thời của tín hiệu điều hòa',
      topic: 'Biến đổi Hilbert & Tín hiệu giải tích',
      difficulty: 'Cơ bản',
      prompt:
        'Cho tín hiệu thực $x(t) = 5\\cos\\left(\\omega_0 t + \\frac{\\pi}{6}\\right)$. Hãy tìm liên hợp Hilbert $\\hat{x}(t)$, viết tín hiệu giải tích $\\dot{x}(t)$ và xác định đường bao $A(t)$.',
      hint: 'Áp dụng quy tắc dịch pha $-90^\\circ$ của biến đổi Hilbert: $\\cos(\\alpha) \\mapsto \\sin(\\alpha)$.',
      checkPrompt: 'Nhập giá trị biên độ tức thời (đường bao) $A(t)$:',
      expectedShortAnswer: '5',
      numericTolerance: 0.001,
      steps: [
        'Áp dụng biến đổi Hilbert: $\\hat{x}(t) = 5\\sin\\left(\\omega_0 t + \\frac{\\pi}{6}\\right)$.',
        'Tín hiệu giải tích: $\\dot{x}(t) = x(t) + j\\hat{x}(t) = 5e^{j(\\omega_0 t + \\pi/6)}$.',
        'Biên độ tức thời (đường bao): $A(t) = \\sqrt{x^2 + \\hat{x}^2} = \\sqrt{25\\cos^2(\\dots) + 25\\sin^2(\\dots)} = 5$.'
      ],
      finalAnswer: '$\\hat{x}(t) = 5\\sin(\\omega_0 t + \\pi/6)$, $A(t) = 5$.',
      sourceRef: 'Chương 4.pdf tr.31–34'
    },
    {
      id: 'ch4-ex-3',
      title: 'Chuỗi Fourier thực & phức cho dãy xung vuông tuần hoàn',
      topic: 'Phân tích phổ tuần hoàn',
      difficulty: 'Trung bình',
      prompt:
        'Giải bài tập 1 trong `CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx`: Một dãy xung vuông tuần hoàn chu kỳ $T$, độ rộng xung $\\tau$, biên độ $A$ đối xứng qua gốc $t=0$ ($x(t) = A$ khi $|t| \\le \\tau/2$ và $0$ trên phần còn lại của chu kỳ). Hãy tính hệ số $a_0$ (khớp $\\frac{1}{2}a_0$), hệ số phổ phức $C_n$ và phổ biên độ $|C_n|$.',
      hint: 'Tính $C_n = \\frac{1}{T}\\int_{-\\tau/2}^{\\tau/2} A e^{-jn\\omega_0 t}\\,dt$ với $\\omega_0 = 2\\pi/T$.',
      steps: [
        'Thành phần một chiều: $a_0 = \\frac{2}{T}\\int_{-\\tau/2}^{\\tau/2} A\\,dt = \\frac{2A\\tau}{T}$, do đó hằng số trung bình $\\frac{1}{2}a_0 = \\frac{A\\tau}{T} = C_0$.',
        'Với $n \\neq 0$: $C_n = \\frac{1}{T}\\int_{-\\tau/2}^{\\tau/2} A e^{-jn\\omega_0 t}\\,dt = \\frac{A}{T}\\cdot\\frac{e^{jn\\omega_0\\tau/2} - e^{-jn\\omega_0\\tau/2}}{jn\\omega_0} = \\frac{A\\tau}{T}\\cdot\\frac{\\sin(n\\pi\\tau/T)}{n\\pi\\tau/T}$.',
        'Phổ biên độ rời rạc: $|C_n| = \\frac{A\\tau}{T}\\left|\\operatorname{sinc}\\left(\\frac{n\\pi\\tau}{T}\\right)\\right|$, đạt giá trị $0$ tại các hài $n$ thỏa $n\\tau/T$ nguyên.'
      ],
      finalAnswer: '$\\frac{1}{2}a_0 = \\frac{A\\tau}{T}$, $C_n = \\frac{A\\tau}{T}\\frac{\\sin(n\\pi\\tau/T)}{n\\pi\\tau/T}$.',
      sourceRef: '  ôn tập/CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx Bài 1; Chương 4.pdf tr.5–7'
    },
    {
      id: 'ch4-ex-4',
      title: 'Thuộc tính đồng dạng Fourier, dịch trễ và Định lý Parseval',
      topic: 'Biến đổi Fourier & Parseval',
      difficulty: 'Trung bình',
      prompt:
        'Cho một xung vuông đơn $x(t)$ có biên độ $A = 2$, độ rộng $\\tau = 0.5\\text{ s}$ đối xứng qua $t=0$. (a) Áp dụng **Định lý Parseval** (4.6) tính năng lượng $E$ của xung. (b) Nếu nén thời gian xung thành $y(t) = x(2t)$ và dịch trễ $z(t) = x(t - 3)$, phổ biên độ $|Y(\\omega)|$ và $|Z(\\omega)|$ thay đổi như thế nào?',
      hint: 'Tính năng lượng trực tiếp trên miền thời gian $E = \\int x^2(t)\\,dt$ theo Parseval; dùng $x(at) \\leftrightarrow \\frac{1}{|a|}X(\\omega/a)$ và $x(t-t_0) \\leftrightarrow e^{-j\\omega t_0}X(\\omega)$.',
      checkPrompt: 'Tính năng lượng $E$ của xung vuông $A = 2, \\tau = 0.5\\text{ s}$:',
      expectedShortAnswer: '2',
      numericTolerance: 0.001,
      steps: [
        '**Câu (a) — Định lý Parseval:** $E = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X(\\omega)|^2\\,d\\omega = \\int_{-\\infty}^{\\infty} x^2(t)\\,dt = \\int_{-0.25}^{0.25} 2^2\\,dt = 4 \\times 0.5 = 2\\text{ [J]}$.',
        '**Câu (b) — Đồng dạng & Dịch trễ:** Với $y(t) = x(2t)$ ($a = 2 > 1$, nén thời gian), $Y(\\omega) = \\frac{1}{2}X(\\omega/2)$ $\\implies$ bề rộng phổ tần số **dãn rộng gấp đôi** (co thời gian kéo dãn tần số). Với $z(t) = x(t-3)$, $Z(\\omega) = e^{-j3\\omega}X(\\omega)$ nên $|Z(\\omega)| = |X(\\omega)|$ không đổi, chỉ gây **di pha** tuyến tính $-3\\omega$.'
      ],
      finalAnswer: '$E = 2\\text{ [J]}$; $x(2t)$ làm co thời gian & dãn rộng phổ; $x(t-3)$ giữ nguyên phổ biên độ và gây di pha.',
      sourceRef: 'Chương 4.pdf tr.9–10; dethimau.pdf Câu 33'
    },
    {
      id: 'ch4-ex-5',
      title: 'Kỳ vọng, Phương sai và Hàm tự tương quan xung điện báo ±h',
      topic: 'Tín hiệu ngẫu nhiên',
      difficulty: 'Vận dụng',
      prompt:
        'Giải bài tập 2 trong `CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx`: Cho dãy xung điện báo ngẫu nhiên nhận hai giá trị $+h$ và $-h$ với cùng xác suất $1/2$, giữ nguyên giá trị trong các khoảng thời gian độ dài $T$ (lấy gốc thời gian ngẫu nhiên đều) và độc lập giữa các khoảng. Tính kỳ vọng $m_x$, phương sai $D_x$ và hàm tự tương quan $R(\\tau)$.',
      hint: 'Đây là **QTNN quy tâm** ($m_x = 0$). Xét hai trường hợp $|\\tau| > T$ (độc lập) và $|\\tau| \\le T$ (cùng thuộc một xung với xác suất $1 - |\\tau|/T$).',
      checkPrompt: 'Kỳ vọng toán học $m_x$ của quá trình điện báo $\\pm h$ đối xứng bằng bao nhiêu?',
      expectedShortAnswer: '0',
      numericTolerance: 0.001,
      steps: [
        'Kỳ vọng: $m_x = (+h)\\cdot\\frac{1}{2} + (-h)\\cdot\\frac{1}{2} = 0$ (quá trình ngẫu nhiên quy tâm).',
        'Phương sai: $D_x = M[x^2] - m_x^2 = h^2\\cdot\\frac{1}{2} + (-h)^2\\cdot\\frac{1}{2} = h^2$.',
        'Hàm tự tương quan $R(\\tau) = M[x(t)x(t+\\tau)]$: Khi $|\\tau| > T$, hai mẫu thuộc hai xung độc lập nên $R(\\tau) = m_x^2 = 0$.',
        'Khi $|\\tau| \\le T$: xác suất để $t$ và $t+\\tau$ rơi vào cùng một xung là $\\left(1 - \\frac{|\\tau|}{T}\\right)$ (lúc này $x(t)x(t+\\tau) = h^2$); trường hợp rơi khác xung (xác suất $|\\tau|/T$) có tích trung bình bằng $0$. Vậy $R(\\tau) = h^2\\left(1 - \\frac{|\\tau|}{T}\\right)$ với $|\\tau| \\le T$, và $0$ với $|\\tau| > T$.'
      ],
      finalAnswer: '$m_x = 0$, $D_x = h^2$, $R(\\tau) = h^2(1 - |\\tau|/T)$ khi $|\\tau|\\le T$ và $0$ khi $|\\tau|>T$.',
      sourceRef: '  ôn tập/CƠ SỞ LÝ THUYẾT TÍN HIỆU W.docx Bài 2; Chương 4.pdf tr.16–18'
    },
    {
      id: 'ch4-ex-6',
      title: 'Áp dụng cặp biến đổi Wiener–Khinchin giữa R(τ) và G(ω)',
      topic: 'Wiener–Khinchin',
      difficulty: 'Vận dụng',
      prompt:
        'Một quá trình ngẫu nhiên dừng quy tâm có hàm tự tương quan $R(\\tau) = D e^{-\\alpha|\\tau|}$ (với $D > 0, \\alpha > 0$). Hãy áp dụng **biến đổi Wiener–Khinchin** (4.20) để tìm mật độ phổ công suất $G(\\omega)$ và kiểm tra giá trị cực đại $G(0)$.',
      hint: 'Tách tích phân $\\int_{-\\infty}^{\\infty} e^{-\\alpha|\\tau|} e^{-j\\omega\\tau}\\,d\\tau$ thành tổng trên $(-\\infty, 0]$ và $[0, \\infty)$, hoặc viết $2\\int_0^\\infty e^{-\\alpha\\tau}\\cos(\\omega\\tau)\\,d\\tau$.',
      steps: [
        'Áp dụng công thức Wiener–Khinchin (4.20): $G(\\omega) = \\int_{-\\infty}^{\\infty} D e^{-\\alpha|\\tau|} e^{-j\\omega\\tau}\\,d\\tau$.',
        'Tách hai miền: $G(\\omega) = D\\int_{-\\infty}^{0} e^{(\\alpha - j\\omega)\\tau}\\,d\\tau + D\\int_{0}^{\\infty} e^{-(\\alpha + j\\omega)\\tau}\\,d\\tau$.',
        'Tính từng tích phân: $G(\\omega) = \\frac{D}{\\alpha - j\\omega} + \\frac{D}{\\alpha + j\\omega} = \\frac{2 D \\alpha}{\\alpha^2 + \\omega^2}$.',
        'Phổ công suất là hàm chẵn, đạt cực đại tại $\\omega_0 = 0$ với $G(0) = \\frac{2D}{\\alpha}$.'
      ],
      finalAnswer: '$G(\\omega) = \\frac{2 D \\alpha}{\\alpha^2 + \\omega^2}$, cực đại $G(0) = \\frac{2D}{\\alpha}$.',
      sourceRef: 'Chương 4.pdf tr.24–25'
    },
    {
      id: 'ch4-ex-7',
      title: 'Tính bề rộng phổ công suất Δω theo công thức (4.22)',
      topic: 'Bề rộng phổ công suất',
      difficulty: 'Trung bình',
      prompt:
        'Một nhiễu băng thông có mật độ phổ công suất $G(\\omega) = \\frac{G_0}{1 + (\\omega / \\omega_c)^2}$ với tần số cắt $\\omega_c = 1000\\text{ rad/s}$. Hãy tính bề rộng phổ công suất tương đương $\\Delta\\omega$ theo công thức (4.22).',
      hint: 'Dùng $\\int_0^\\infty \\frac{dx}{1+x^2} = \\frac{\\pi}{2}$ và chia cho cực đại $G(\\omega_0) = G(0) = G_0$.',
      checkPrompt: 'Nhập giá trị $\\Delta\\omega$ theo đơn vị `rad/s` (làm tròn 2 chữ số thập phân):',
      expectedShortAnswer: '1570.80',
      acceptedAnswers: ['1570.8', '1570.80', '1570,8', '1570,80', '1570.79'],
      numericTolerance: 0.5,
      steps: [
        'Giá trị cực đại của $G(\\omega)$ đạt tại $\\omega_0 = 0$: $G(\\omega_0) = G_0$.',
        'Tính tích phân diện tích phổ trên $[0, \\infty)$: $\\int_0^{\\infty} \\frac{G_0}{1+(\\omega/\\omega_c)^2}\\,d\\omega = G_0 \\omega_c \\left[\\operatorname{arctg}(\\omega/\\omega_c)\\right]_0^{\\infty} = G_0 \\omega_c \\frac{\\pi}{2}$.',
        'Áp dụng công thức (4.22): $\\Delta\\omega = \\frac{G_0 \\omega_c (\\pi/2)}{G_0} = \\frac{\\pi}{2}\\omega_c = \\frac{\\pi}{2} \\times 1000 \\approx 1570.80\\text{ rad/s}$.'
      ],
      finalAnswer: '$\\Delta\\omega = \\frac{\\pi}{2}\\omega_c \\approx 1570.80\\text{ rad/s}$.',
      sourceRef: 'Chương 4.pdf tr.26 (4.22)'
    },
    {
      id: 'ch4-ex-8',
      title: 'Biến đổi Hilbert của tích phân Fourier (Câu 24 Đề thi mẫu)',
      topic: 'Biến đổi Hilbert',
      difficulty: 'Cơ bản',
      prompt:
        'Một tín hiệu không tuần hoàn có biểu diễn phổ liên tục $X(t) = \\frac{1}{\\pi}\\int_0^{\\infty}(a_\\omega \\cos\\omega t + b_\\omega \\sin\\omega t)\\,d\\omega$. Hãy tìm liên hợp Hilbert $\\hat{X}(t)$ của tín hiệu trên.',
      hint: 'Biến đổi Hilbert là phép biến đổi tuyến tính, tác động trực tiếp vào từng hàm điều hòa: $\\cos\\omega t \\mapsto \\sin\\omega t$ và $\\sin\\omega t \\mapsto -\\cos\\omega t$.',
      steps: [
        'Do tính tuyến tính của biến đổi Hilbert $H[\\cdot]$, ta đưa toán tử vào trong dấu tích phân:',
        'Thay $\\cos(\\omega t) \\mapsto \\sin(\\omega t)$ và $\\sin(\\omega t) \\mapsto -\\cos(\\omega t)$:',
        '$\\hat{X}(t) = \\frac{1}{\\pi}\\int_0^{\\infty}\\left(a_\\omega \\sin\\omega t + b_\\omega(-\\cos\\omega t)\\right)\\,d\\omega = \\frac{1}{\\pi}\\int_0^{\\infty}(a_\\omega \\sin\\omega t - b_\\omega \\cos\\omega t)\\,d\\omega$.'
      ],
      finalAnswer: '$\\hat{X}(t) = \\frac{1}{\\pi}\\int_0^{\\infty}(a_\\omega \\sin\\omega t - b_\\omega \\cos\\omega t)\\,d\\omega$.',
      sourceRef: 'dethimau.pdf Câu 24; Chương 4.pdf tr.33'
    },
    {
      id: 'ch4-ex-9',
      title: 'Tính 3 yếu tố tín hiệu giải tích A(t), θ(t), ω(t) khi điều chế',
      topic: 'Tín hiệu giải tích',
      difficulty: 'Vận dụng',
      prompt:
        'Cho tín hiệu điều chế biên độ $x(t) = (2 + \\cos \\Omega t)\\cos(\\omega_0 t)$ với $\\omega_0 \\gg \\Omega$. Hãy xác định phần ảo Hilbert $\\hat{x}(t)$, đường bao tức thời $A(t)$, pha tức thời $\\theta(t)$ và tần số góc tức thời $\\omega(t)$.',
      hint: 'Khi $\\omega_0 \\gg \\Omega$, thành phần biên độ chậm $m(t) = 2 + \\cos\\Omega t > 0$ không đổi dấu, nên $H[m(t)\\cos\\omega_0 t] \\approx m(t)\\sin\\omega_0 t$.',
      steps: [
        'Liên hợp Hilbert (điều kiện băng hẹp $\\omega_0 \\gg \\Omega$): $\\hat{x}(t) = (2 + \\cos\\Omega t)\\sin(\\omega_0 t)$.',
        '**Biên độ tức thời (đường bao):** $A(t) = \\sqrt{x^2 + \\hat{x}^2} = |2 + \\cos\\Omega t| = 2 + \\cos\\Omega t$.',
        '**Pha tức thời:** $\\theta(t) = \\operatorname{arctg}\\frac{\\hat{x}(t)}{x(t)} = \\operatorname{arctg}(\\tan\\omega_0 t) = \\omega_0 t$.',
        '**Tần số góc tức thời:** $\\omega(t) = \\frac{d\\theta(t)}{dt} = \\omega_0$ (hằng số vì đây là tín hiệu điều biên thuần túy, không điều pha).'
      ],
      finalAnswer: '$A(t) = 2 + \\cos\\Omega t$, $\\theta(t) = \\omega_0 t$, $\\omega(t) = \\omega_0$.',
      sourceRef: 'Chương 4.pdf tr.34–36; dethimau.pdf Câu 3'
    },
    {
      id: 'ch4-ex-10',
      title: 'Tính chuẩn véc-tơ tín hiệu ||x(t)|| từ đáy B và công suất P',
      topic: 'Hình học tín hiệu (Kachennhicov)',
      difficulty: 'Trung bình',
      prompt:
        'Một tín hiệu có tần số cắt $f_c = 2500\\text{ Hz}$, thời gian quan sát $T = 0.01\\text{ s}$ và công suất trung bình $P = 2\\text{ W}$. Hãy tính: (a) Đáy tín hiệu $B$ và số điểm mẫu $n$; (b) Năng lượng $E$ và chuẩn véc-tơ tín hiệu $\\|\\overrightarrow{x(t)}\\|$ theo công thức (4.37).',
      hint: 'Tính $B = f_c T$, $n = 2B$, và $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2BP} = \\sqrt{nP}$.',
      checkPrompt: 'Nhập chuẩn véc-tơ tín hiệu $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2BP}$:',
      expectedShortAnswer: '10',
      numericTolerance: 0.001,
      steps: [
        'Đáy của tín hiệu: $B = f_c \\cdot T = 2500 \\times 0.01 = 25$.',
        'Số điểm mẫu trong khoảng $T$: $n = 2f_c T = 2B = 50$ mẫu.',
        'Năng lượng tín hiệu: $E = P \\cdot T = 2 \\times 0.01 = 0.02\\text{ [J]}$.',
        'Chuẩn véc-tơ tín hiệu theo (4.37): $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2BP} = \\sqrt{2 \\times 25 \\times 2} = \\sqrt{100} = 10$ (kiểm tra chéo: $\\sqrt{2f_c E} = \\sqrt{5000 \\times 0.02} = 10$).'
      ],
      finalAnswer: '$B = 25$, $n = 50$, $E = 0.02\\text{ J}$, $\\|\\overrightarrow{x(t)}\\| = 10$.',
      sourceRef: 'Chương 4.pdf tr.42–43; Đề thi K17 Câu 12'
    }
  ],
  quizzes: [
    {
      id: 'ch4-q-1',
      type: 'mcq',
      topic: 'Biểu diễn hình học tín hiệu',
      prompt:
        'Theo công thức (4.37), chuẩn của véc-tơ tín hiệu $\\|\\overrightarrow{x(t)}\\|$ biểu diễn theo đáy tín hiệu $B = f_c T$ và công suất trung bình $P$ là:',
      options: ['$\\sqrt{BP}$', '$\\sqrt{2BP}$', '$2BP$', '$\\sqrt{P / (2B)}$'],
      correctIndex: 1,
      explanation:
        'Theo Chương 4.pdf tr.43 và Đề thi K17 Câu 12: $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2f_c T P} = \\sqrt{2BP}$.',
      sourceRef: 'Chương 4.pdf tr.43; Đề thi K17 Câu 12'
    },
    {
      id: 'ch4-q-2',
      type: 'short-answer',
      topic: 'Chuỗi Kachennhicov',
      prompt:
        'Tín hiệu có phổ giới hạn trên $f_c = 500\\text{ Hz}$. Khoảng lấy mẫu lớn nhất $\\Delta t_{\\max}$ theo đơn vị mili-giây (`ms`) là bao nhiêu?',
      acceptedAnswers: ['1', '1.0', '1,0'],
      numericTolerance: 0.001,
      explanation:
        'Theo Kachennhicov: $\\Delta t_{\\max} = \\frac{1}{2f_c} = \\frac{1}{2 \\times 500} = 0.001\\text{ s} = 1\\text{ ms}$.',
      sourceRef: 'Chương 4.pdf tr.38'
    },
    {
      id: 'ch4-q-3',
      type: 'mcq',
      topic: 'Tín hiệu giải tích',
      prompt: 'Yếu tố của một tín hiệu giải tích $\\dot{x}(t) = A(t)e^{j\\theta(t)}$ gồm những đại lượng nào?',
      options: [
        'Pha tức thời $\\theta(t)$',
        'Đường bao tín hiệu (biên độ tức thời) $A(t)$',
        'Tần số góc tức thời $\\omega(t)$',
        'Tất cả các phương án trên'
      ],
      correctIndex: 3,
      explanation:
        'Theo Chương 4.pdf tr.34–36 và dethimau.pdf Câu 3, tín hiệu giải tích có 3 yếu tố đặc trưng: biên độ tức thời (đường bao) $A(t)$, pha tức thời $\\theta(t)$ và tần số góc tức thời $\\omega(t)$.',
      sourceRef: 'dethimau.pdf Câu 3'
    },
    {
      id: 'ch4-q-4',
      type: 'mcq',
      topic: 'Ý nghĩa phổ tần số',
      prompt: 'Ý nghĩa vật lý của phổ tần số $X(\\omega)$ trong phân tích tín hiệu là gì?',
      options: [
        'Đặc trưng cho sự biến thiên độ lớn tín hiệu trên miền thời gian',
        'Đặc trưng cho sự phân bố năng lượng tín hiệu trên miền thời gian',
        'Đặc trưng cho sự biến thiên tần số theo biên độ',
        'Đặc trưng cho sự phân bố biên độ trên các thành phần tần số'
      ],
      correctIndex: 3,
      explanation:
        'Theo dethimau.pdf Câu 6, $X(\\omega)$ đặc trưng cho sự phân bố biên độ (và pha) trên các thành phần tần số.',
      sourceRef: 'dethimau.pdf Câu 6'
    },
    {
      id: 'ch4-q-5',
      type: 'mcq',
      topic: 'Biến đổi Hilbert',
      prompt:
        'Cho tín hiệu không tuần hoàn $X(t) = \\frac{1}{\\pi}\\int_0^{\\infty}(a_\\omega \\cos\\omega t + b_\\omega \\sin\\omega t)\\,d\\omega$. Liên hợp Hilbert $\\hat{X}(t)$ của tín hiệu trên là:',
      options: [
        '$\\frac{1}{\\pi}\\int_0^{\\infty}(a_\\omega \\sin\\omega t + b_\\omega \\cos\\omega t)\\,d\\omega$',
        '$\\frac{1}{\\pi}\\int_0^{\\infty}(a_\\omega \\sin\\omega t - b_\\omega \\cos\\omega t)\\,d\\omega$',
        '$-\\frac{1}{\\pi}\\int_0^{\\infty}(a_\\omega \\sin\\omega t + b_\\omega \\cos\\omega t)\\,d\\omega$',
        '$\\frac{1}{\\pi}\\int_0^{\\infty}(-a_\\omega \\sin\\omega t + b_\\omega \\cos\\omega t)\\,d\\omega$'
      ],
      correctIndex: 1,
      explanation:
        'Theo quy tắc biến đổi Hilbert: $\\cos\\omega t \\mapsto \\sin\\omega t$ và $\\sin\\omega t \\mapsto -\\cos\\omega t$, suy ra đáp án B.',
      sourceRef: 'dethimau.pdf Câu 24'
    },
    {
      id: 'ch4-q-6',
      type: 'mcq',
      topic: 'Thuộc tính đồng dạng Fourier',
      prompt: 'Trong phép biến đổi Fourier, thuộc tính **đồng dạng** ($x(at) \\leftrightarrow \\frac{1}{|a|}X(\\omega/a)$) thể hiện dưới hình thức nào sau đây?',
      options: [
        'Dãn thang thời gian, kéo theo co thang tần số',
        'Phần thực của phổ là một hàm chẵn',
        'Gây hiện tượng di pha (làm biến dạng phần thực và phần ảo của phổ)',
        'Cho phép tổng hợp phổ các tín hiệu'
      ],
      correctIndex: 0,
      explanation:
        'Theo Chương 4.pdf tr.9 và dethimau.pdf Câu 33, thuộc tính đồng dạng phát biểu: dãn thang thời gian kéo theo co thang tần số (và ngược lại).',
      sourceRef: 'dethimau.pdf Câu 33'
    },
    {
      id: 'ch4-q-7',
      type: 'mcq',
      topic: 'Khảo sát thống kê THNN',
      prompt: 'Lý do chính phải sử dụng các đặc trưng thống kê để khảo sát tín hiệu ngẫu nhiên và nhiễu là gì?',
      options: [
        'Vì tín hiệu ngẫu nhiên luôn tuần hoàn theo chu kỳ $T$',
        'Vì tín hiệu gồm vô hạn các thể hiện ngẫu nhiên nên không thể mô tả bằng một hàm xác định duy nhất',
        'Vì tín hiệu ngẫu nhiên luôn có năng lượng bằng $0$',
        'Vì biến đổi Fourier của nhiễu trắng luôn bằng hằng số $0$'
      ],
      correctIndex: 1,
      explanation:
        'Theo Chương 4.pdf tr.13, 20 và dethimau.pdf Câu 37, tín hiệu ngẫu nhiên gồm vô hạn các thể hiện và không khả tích tuyệt đối.',
      sourceRef: 'Chương 4.pdf tr.13, 20; dethimau.pdf Câu 37'
    },
    {
      id: 'ch4-q-8',
      type: 'mcq',
      topic: 'Thuộc tính dịch trễ Fourier',
      prompt: 'Khi tín hiệu bị trễ theo thời gian $x(t - \\tau)$, phép biến đổi Fourier $e^{-j\\omega\\tau}X(\\omega)$ gây ra hệ quả gì?',
      options: [
        'Co bề rộng phổ biên độ theo hệ số $\\tau$',
        'Gây hiện tượng di pha $\\omega\\tau$ (giữ nguyên phổ biên độ $|X(\\omega)|$)',
        'Triệt tiêu toàn bộ thành phần tần số cao',
        'Nhân đôi năng lượng của tín hiệu'
      ],
      correctIndex: 1,
      explanation:
        'Theo Chương 4.pdf tr.9, dịch trễ thời gian nhân phổ với $e^{-j\\omega\\tau}$ có mô-đun bằng $1$, nên $|X(\\omega)|$ giữ nguyên và pha bị dịch một lượng $-\\omega\\tau$.',
      sourceRef: 'Chương 4.pdf tr.9'
    },
    {
      id: 'ch4-q-9',
      type: 'mcq',
      topic: 'Định lý Parseval',
      prompt: 'Định lý Parseval (4.6) cho tín hiệu năng lượng $u(t)$ khẳng định điều gì?',
      options: [
        '$\\int_{-\\infty}^{\\infty} u^2(t)\\,dt = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} |U(\\omega)|^2\\,d\\omega$',
        '$\\int_{-\\infty}^{\\infty} u(t)\\,dt = \\int_{-\\infty}^{\\infty} U(\\omega)\\,d\\omega$',
        '$|U(\\omega)| = u^2(t)$ với mọi $t$',
        'Năng lượng tín hiệu chỉ tập trung tại $\\omega = 0$'
      ],
      correctIndex: 0,
      explanation:
        'Theo Chương 4.pdf tr.10 (4.6) và Errata tr.22, năng lượng miền thời gian bằng $\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|U(\\omega)|^2\\,d\\omega$.',
      sourceRef: 'Chương 4.pdf tr.10 (4.6)'
    },
    {
      id: 'ch4-q-10',
      type: 'mcq',
      topic: 'Chuỗi Fourier dạng thực',
      prompt: 'Trong công thức chuỗi Fourier dạng thực $x(t) = \\frac{1}{2}a_0 + \\sum_{n=1}^{\\infty}(a_n\\cos n\\omega_0 t + b_n\\sin n\\omega_0 t)$, hệ số $a_0$ nhất quán với $\\frac{1}{2}a_0$ phải là:',
      options: [
        '$a_0 = \\frac{1}{2T}\\int_T x(t)\\,dt$',
        '$a_0 = \\frac{2}{T}\\int_T x(t)\\,dt$',
        '$a_0 = \\int_T x(t)\\,dt$',
        '$a_0 = \\frac{1}{T}\\int_T x^2(t)\\,dt$'
      ],
      correctIndex: 1,
      explanation:
        'Vì số hạng một chiều viết là $\\frac{1}{2}a_0$ (bằng giá trị trung bình $\\frac{1}{T}\\int_T x(t)\\,dt$), nên $a_0 = \\frac{2}{T}\\int_T x(t)\\,dt$ (cùng công thức với $a_n$ tại $n=0$).',
      sourceRef: 'Chương 4.pdf tr.5–6 (Errata 4.2)'
    },
    {
      id: 'ch4-q-11',
      type: 'mcq',
      topic: 'QTNN quy tâm',
      prompt: 'Quá trình ngẫu nhiên (QTNN) được gọi là **QTNN quy tâm** khi nào?',
      options: [
        'Khi phương sai $D_x(t) = 1$',
        'Khi kỳ vọng toán học $m_x(t) = 0$',
        'Khi hàm tự tương quan $R(\\tau) = 0$ tại $\\tau = 0$',
        'Khi phổ công suất là hằng số tại mọi $\\omega$'
      ],
      correctIndex: 1,
      explanation:
        'Theo Chương 4.pdf tr.18 và Đề thi K17 Câu 39, QTNN quy tâm có trung bình (kỳ vọng) bằng 0: $m_x(t) = 0$.',
      sourceRef: 'Chương 4.pdf tr.18; Đề thi K17 Câu 39'
    },
    {
      id: 'ch4-q-12',
      type: 'mcq',
      topic: 'QTNN Ergodic',
      prompt: 'Tính chất đặc trưng của quá trình ngẫu nhiên **Ergodic** là gì?',
      options: [
        'Không có thành phần tần số cao',
        'Trung bình theo tập hợp các thể hiện bằng trung bình theo thời gian trên một thể hiện',
        'Hàm mật độ phân bố xác suất luôn là hàm đều',
        'Các mẫu tại mọi thời điểm luôn bằng $0$'
      ],
      correctIndex: 1,
      explanation:
        'Theo Chương 4.pdf tr.18, QTNN dừng là Ergodic nếu có thể thay thế phép lấy trung bình thống kê (trên tập thể hiện) bằng trung bình thời gian $\\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}\\dots dt$ trên một thể hiện duy nhất.',
      sourceRef: 'Chương 4.pdf tr.18'
    },
    {
      id: 'ch4-q-13',
      type: 'mcq',
      topic: 'Hàm tự tương quan chuẩn hóa',
      prompt: 'Biểu thức đúng của hàm tự tương quan chuẩn hóa $r_x(t_1, t_2)$ là:',
      options: [
        '$r_x(t_1, t_2) = \\frac{R_x(t_1, t_2)}{\\sigma_x(t_1) \\cdot \\sigma_x(t_2)}$',
        '$r_x(t_1, t_2) = \\frac{R_x(t_1, t_2)}{m_x(t_1) \\cdot m_x(t_2)}$',
        '$r_x(t_1, t_2) = \\sigma_x(t_1) \\cdot \\sigma_x(t_2)$',
        '$r_x(t_1, t_2) = R_x(t_1, t_2) - \\sigma_x(t_1)$'
      ],
      correctIndex: 0,
      explanation:
        'Theo (4.10) trong Chương 4.pdf tr.17 (đính chính lỗi in mẫu cuối): $r_x(t_1, t_2) = \\frac{R_x(t_1, t_2)}{\\sqrt{D[x(t_1)]D[x(t_2)]}} = \\frac{R_x(t_1, t_2)}{\\sigma_x(t_1)\\sigma_x(t_2)}$, luôn thỏa $|r_x| \\le 1$.',
      sourceRef: 'Chương 4.pdf tr.17 (4.10)'
    },
    {
      id: 'ch4-q-14',
      type: 'mcq',
      topic: 'Wiener–Khinchin',
      prompt: 'Cặp biến đổi **Wiener–Khinchin** thiết lập quan hệ biến đổi Fourier thuận–nghịch giữa hai đại lượng nào?',
      options: [
        'Tín hiệu $x(t)$ và liên hợp Hilbert $\\hat{x}(t)$',
        'Hàm tự tương quan $R(\\tau)$ và mật độ phổ công suất $G(\\omega)$',
        'Kỳ vọng $m_x(t)$ và phương sai $D_x(t)$',
        'Đáy tín hiệu $B$ và khoảng lấy mẫu $\\Delta t$'
      ],
      correctIndex: 1,
      explanation:
        'Theo công thức (4.20)–(4.21), $G(\\omega) = \\int_{-\\infty}^{\\infty} R(\\tau)e^{-j\\omega\\tau}\\,d\\tau$ và $R(\\tau) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} G(\\omega)e^{j\\omega\\tau}\\,d\\omega$.',
      sourceRef: 'Chương 4.pdf tr.24–25'
    },
    {
      id: 'ch4-q-15',
      type: 'mcq',
      topic: 'Bề rộng phổ công suất',
      prompt: 'Bề rộng phổ công suất $\\Delta\\omega$ theo công thức (4.22) được định nghĩa là:',
      options: [
        '$\\Delta\\omega = G(\\omega_0) \\cdot \\int_0^{\\infty} G(\\omega)\\,d\\omega$',
        '$\\Delta\\omega = \\frac{\\int_0^{\\infty} G(\\omega)\\,d\\omega}{G(\\omega_0)}$',
        '$\\Delta\\omega = \\frac{G(\\omega_0)}{\\int_0^{\\infty} G(\\omega)\\,d\\omega}$',
        '$\\Delta\\omega = 2\\pi f_c$'
      ],
      correctIndex: 1,
      explanation:
        'Theo Chương 4.pdf tr.26 (4.22), $\\Delta\\omega$ là bề rộng hình chữ nhật cao $G(\\omega_0)$ có cùng diện tích $\\int_0^\\infty G(\\omega)\\,d\\omega$.',
      sourceRef: 'Chương 4.pdf tr.26 (4.22)'
    },
    {
      id: 'ch4-q-16',
      type: 'mcq',
      topic: 'Phổ biên độ dạng phức',
      prompt: 'Trong khai triển chuỗi Fourier phức $x(t) = \\sum_{n=-\\infty}^{\\infty} C_n e^{jn\\omega_0 t}$, công thức tính phổ biên độ $|C_n|$ là:',
      options: [
        '$|C_n| = \\operatorname{Re}[C_n] + \\operatorname{Im}[C_n]$',
        '$|C_n| = \\sqrt{\\operatorname{Re}^2[C_n] + \\operatorname{Im}^2[C_n]}$',
        '$|C_n| = \\operatorname{arctg}\\frac{\\operatorname{Im}[C_n]}{\\operatorname{Re}[C_n]}$',
        '$|C_n| = \\frac{1}{2}(a_n + b_n)$'
      ],
      correctIndex: 1,
      explanation:
        'Theo Chương 4.pdf tr.7 và Đề thi K17 Câu 32, $|C_n| = \\sqrt{\\operatorname{Re}^2[C_n] + \\operatorname{Im}^2[C_n]}$ là mô-đun của hệ số phức $C_n$.',
      sourceRef: 'Chương 4.pdf tr.7; Đề thi K17 Câu 32'
    },
    {
      id: 'ch4-q-17',
      type: 'mcq',
      topic: 'Chuỗi Kachennhicov & Chống nhiễu',
      prompt: 'Ý nghĩa hình học của **đáy tín hiệu** $B = f_c T$ trong không gian tín hiệu Kachennhicov là gì?',
      options: [
        'Đáy $B$ càng lớn thì chuẩn véc-tơ $\\sqrt{2BP}$ càng lớn, tín hiệu càng dễ phân biệt với nhiễu',
        'Đáy $B$ càng nhỏ thì khoảng cách giữa các điểm tín hiệu càng lớn',
        'Đáy $B$ không ảnh hưởng đến xác suất thu đúng',
        'Đáy $B$ chỉ phụ thuộc biên độ nhiễu'
      ],
      correctIndex: 0,
      explanation:
        'Theo Chương 4.pdf tr.43–44, với công suất $P$ cho trước, chuẩn véc-tơ tỷ lệ với $\\sqrt{2BP}$ nên $B$ càng lớn, các véc-tơ tín hiệu càng nằm xa nhau vượt khỏi cầu nhiễu.',
      sourceRef: 'Chương 4.pdf tr.43–44'
    },
    {
      id: 'ch4-q-18',
      type: 'mcq',
      topic: 'Tín hiệu giải tích — Biên độ tức thời',
      prompt: 'Tính chất nào sau đây luôn đúng đối với đường bao (biên độ tức thời) $A(t) = \\sqrt{x(t)^2 + \\hat{x}(t)^2}$?',
      options: [
        '$A(t) \\le |x(t)|$ với mọi $t$',
        '$A(t) \\ge |x(t)|$ với mọi $t$',
        '$A(t) = x(t)$ với mọi $t$',
        '$A(t) = 0$ khi $x(t)$ đạt cực đại'
      ],
      correctIndex: 1,
      explanation:
        'Theo Chương 4.pdf tr.34, vì $\\hat{x}(t)^2 \\ge 0$ nên $A(t) = \\sqrt{x(t)^2 + \\hat{x}(t)^2} \\ge |x(t)|$ tại mọi thời điểm $t$.',
      sourceRef: 'Chương 4.pdf tr.34'
    },
    {
      id: 'ch4-q-19',
      type: 'mcq',
      topic: 'Số điểm mẫu Kachennhicov',
      prompt: 'Một tín hiệu giới hạn băng tần $f_c = 3\\text{ kHz}$ được quan sát trong thời gian $T = 20\\text{ ms}$. Số điểm mẫu $n = 2f_c T$ và đáy tín hiệu $B$ lần lượt là:',
      options: ['$n = 60, B = 30$', '$n = 120, B = 60$', '$n = 60, B = 120$', '$n = 240, B = 120$'],
      correctIndex: 1,
      explanation:
        '$B = f_c T = 3000 \\times 0.02 = 60$; số điểm mẫu $n = 2B = 120$.',
      sourceRef: 'Chương 4.pdf tr.41–43'
    },
    {
      id: 'ch4-q-20',
      type: 'mcq',
      topic: 'Biến đổi Hilbert hàm sin',
      prompt: 'Liên hợp Hilbert của tín hiệu $x(t) = 4\\sin(10\\pi t)$ là hàm nào sau đây?',
      options: [
        '$4\\cos(10\\pi t)$',
        '$-4\\cos(10\\pi t)$',
        '$4\\sin(10\\pi t)$',
        '$-4\\sin(10\\pi t)$'
      ],
      correctIndex: 1,
      explanation:
        'Theo quy tắc biến đổi Hilbert: $\\sin(\\omega t) \\mapsto -\\cos(\\omega t)$, nên $4\\sin(10\\pi t) \\mapsto -4\\cos(10\\pi t)$.',
      sourceRef: 'Chương 4.pdf tr.31–32'
    },
    {
      id: 'ch4-q-21',
      type: 'short-answer',
      topic: 'Đáy tín hiệu B',
      prompt:
        'Tín hiệu có tần số cắt $f_c = 1500\\text{ Hz}$ và thời gian tồn tại $T = 0.04\\text{ s}$. Tính đáy tín hiệu $B = f_c T$:',
      acceptedAnswers: ['60', '60.0', '60,0'],
      numericTolerance: 0.001,
      explanation:
        'Áp dụng công thức đáy tín hiệu: $B = f_c \\cdot T = 1500 \\times 0.04 = 60$.',
      sourceRef: 'Chương 4.pdf tr.43'
    },
    {
      id: 'ch4-q-22',
      type: 'short-answer',
      topic: 'Chuẩn véc-tơ tín hiệu',
      prompt:
        'Một tín hiệu có đáy $B = 18$ và công suất trung bình $P = 4\\text{ W}$. Tính chuẩn véc-tơ tín hiệu $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2BP}$:',
      acceptedAnswers: ['12', '12.0', '12,0'],
      numericTolerance: 0.001,
      explanation:
        'Áp dụng (4.37): $\\|\\overrightarrow{x(t)}\\| = \\sqrt{2BP} = \\sqrt{2 \\times 18 \\times 4} = \\sqrt{144} = 12$.',
      sourceRef: 'Chương 4.pdf tr.43'
    },
    {
      id: 'ch4-q-23',
      type: 'short-answer',
      topic: 'Năng lượng xung & Parseval',
      prompt:
        'Theo Định lý Parseval, năng lượng $E$ của một xung vuông có biên độ $A = 3$ và độ rộng $\\tau = 2\\text{ s}$ bằng bao nhiêu (`J`)?',
      acceptedAnswers: ['18', '18.0', '18,0'],
      numericTolerance: 0.001,
      explanation:
        '$E = \\int_{-\\infty}^{\\infty} x^2(t)\\,dt = A^2 \\cdot \\tau = 3^2 \\times 2 = 18\\text{ J}$.',
      sourceRef: 'Chương 4.pdf tr.10 (4.6)'
    }
  ]
};
