import type { DiagramId } from '../types/course';

export interface DiagramSvgProps {
  diagramId: DiagramId | string;
}

export function DiagramSvg({ diagramId }: DiagramSvgProps) {
  switch (diagramId) {
    case 'httt-block':
    case 'httt-5-block':
      return (
        <figure className="diagram-card" data-testid={`diagram-${diagramId}`}>
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 680 210"
              role="img"
              aria-label="Sơ đồ khối tổng quát hệ thống thông tin 5 khối và nguồn nhiễu"
            >
              <defs>
                <marker
                  id="arrow-httt"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-stroke)" />
                </marker>
              </defs>

              <rect
                x="18"
                y="45"
                width="104"
                height="56"
                rx="8"
                fill="var(--diagram-fill-a)"
                stroke="var(--diagram-accent)"
                strokeWidth="2"
              />
              <text x="70" y="70" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
                Nguồn tin
              </text>
              <text x="70" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Rời rạc / Liên tục
              </text>

              <line
                x1="122"
                y1="73"
                x2="150"
                y2="73"
                stroke="var(--diagram-stroke)"
                strokeWidth="2"
                markerEnd="url(#arrow-httt)"
              />

              <rect
                x="152"
                y="45"
                width="108"
                height="56"
                rx="8"
                fill="var(--surface)"
                stroke="var(--diagram-stroke)"
                strokeWidth="2"
              />
              <text x="206" y="70" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
                Máy phát
              </text>
              <text x="206" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Đơn trị 2 chiều
              </text>

              <line
                x1="260"
                y1="73"
                x2="288"
                y2="73"
                stroke="var(--diagram-stroke)"
                strokeWidth="2"
                markerEnd="url(#arrow-httt)"
              />

              <rect
                x="290"
                y="45"
                width="116"
                height="56"
                rx="8"
                fill="var(--diagram-fill-b)"
                stroke="var(--diagram-accent-2)"
                strokeWidth="2"
              />
              <text x="348" y="70" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
                Đường truyền
              </text>
              <text x="348" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Kênh vật lý
              </text>

              <line
                x1="406"
                y1="73"
                x2="434"
                y2="73"
                stroke="var(--diagram-stroke)"
                strokeWidth="2"
                markerEnd="url(#arrow-httt)"
              />

              <rect
                x="436"
                y="45"
                width="104"
                height="56"
                rx="8"
                fill="var(--surface)"
                stroke="var(--diagram-stroke)"
                strokeWidth="2"
              />
              <text x="488" y="70" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
                Máy thu
              </text>
              <text x="488" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Khôi phục tin
              </text>

              <line
                x1="540"
                y1="73"
                x2="564"
                y2="73"
                stroke="var(--diagram-stroke)"
                strokeWidth="2"
                markerEnd="url(#arrow-httt)"
              />

              <rect
                x="566"
                y="45"
                width="98"
                height="56"
                rx="8"
                fill="var(--diagram-fill-a)"
                stroke="var(--diagram-accent)"
                strokeWidth="2"
              />
              <text x="615" y="70" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
                Nhận tin
              </text>
              <text x="615" y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Lưu/Hiển thị/Xử lý
              </text>

              <rect
                x="303"
                y="144"
                width="90"
                height="44"
                rx="8"
                fill="var(--warning-bg)"
                stroke="var(--warning-border)"
                strokeWidth="2"
              />
              <text x="348" y="170" textAnchor="middle" fill="var(--warning-text)" fontSize="13" fontWeight="700">
                Nhiễu n(t)
              </text>

              <line
                x1="348"
                y1="144"
                x2="348"
                y2="105"
                stroke="var(--diagram-stroke)"
                strokeWidth="2"
                markerEnd="url(#arrow-httt)"
              />
            </svg>
          </div>
          <figcaption className="diagram-caption">
            Sơ đồ khối tổng quát hệ thống thông tin (Chương 1.pdf tr.12): Máy phát thực hiện phép biến đổi đơn trị hai chiều; đường truyền chịu tác động của nhiễu gây tổn hao năng lượng và mất mát thông tin.
          </figcaption>
        </figure>
      );

    case 'channel-venn':
      return (
        <figure className="diagram-card" data-testid="diagram-channel-venn">
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 560 240"
              role="img"
              aria-label="Biểu đồ Venn mô hình kênh truyền tin và quan hệ giữa H(A), H(B), H(A/B), H(B/A) và I(AB)"
            >
              <circle
                cx="215"
                cy="115"
                r="78"
                fill="var(--diagram-fill-a)"
                stroke="var(--diagram-accent)"
                strokeWidth="2.5"
              />
              <circle
                cx="345"
                cy="115"
                r="78"
                fill="var(--diagram-fill-b)"
                stroke="var(--diagram-accent-2)"
                strokeWidth="2.5"
              />
              <path
                d="M 280 65 A 78 78 0 0 1 280 165 A 78 78 0 0 1 280 65 Z"
                fill="var(--diagram-fill-overlap)"
              />

              <text x="172" y="108" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
                H(A/B)
              </text>
              <text x="172" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Tổn hao do nhiễu
              </text>

              <text x="280" y="110" textAnchor="middle" fill="var(--text)" fontSize="15" fontWeight="700">
                I(AB)
              </text>
              <text x="280" y="128" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Tương hỗ
              </text>

              <text x="388" y="108" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
                H(B/A)
              </text>
              <text x="388" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                Nhiễu tạo thêm
              </text>

              <text x="165" y="28" textAnchor="middle" fill="var(--diagram-accent)" fontSize="14" fontWeight="700">
                Nguồn phát H(A)
              </text>
              <text x="395" y="28" textAnchor="middle" fill="var(--diagram-accent-2)" fontSize="14" fontWeight="700">
                Đầu thu H(B)
              </text>
              <text x="280" y="218" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">
                H(A·B) = H(A) + H(B/A) = H(B) + H(A/B) = I(AB) + H(A/B) + H(B/A)
              </text>
            </svg>
          </div>
          <figcaption className="diagram-caption">
            Biểu đồ Venn kênh truyền tin rời rạc (Chương 2.pdf tr.27): I(AB) = H(A) − H(A/B) = H(B) − H(B/A).
          </figcaption>
        </figure>
      );

    case 'huffman-tree':
      return (
        <figure className="diagram-card" data-testid="diagram-huffman-tree">
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 600 245"
              role="img"
              aria-label="Cây mã nhị phân Huffman minh họa tính Prefix"
            >
              {/* Edges */}
              <line x1="80" y1="120" x2="220" y2="55" stroke="var(--diagram-stroke)" strokeWidth="2" />
              <line x1="80" y1="120" x2="220" y2="165" stroke="var(--diagram-stroke)" strokeWidth="2" />
              <line x1="220" y1="165" x2="365" y2="115" stroke="var(--diagram-stroke)" strokeWidth="2" />
              <line x1="220" y1="165" x2="365" y2="205" stroke="var(--diagram-stroke)" strokeWidth="2" />
              <line x1="365" y1="205" x2="465" y2="164" stroke="var(--diagram-stroke)" strokeWidth="2" />
              <line x1="365" y1="205" x2="465" y2="221" stroke="var(--diagram-stroke)" strokeWidth="2" />

              {/* Branch labels */}
              <text x="145" y="76" fill="var(--diagram-accent)" fontSize="13" fontWeight="700">0</text>
              <text x="145" y="158" fill="var(--diagram-accent-2)" fontSize="13" fontWeight="700">1</text>
              <text x="290" y="130" fill="var(--diagram-accent)" fontSize="13" fontWeight="700">0</text>
              <text x="290" y="200" fill="var(--diagram-accent-2)" fontSize="13" fontWeight="700">1</text>
              <text x="435" y="180" fill="var(--diagram-accent)" fontSize="13" fontWeight="700">0</text>
              <text x="435" y="224" fill="var(--diagram-accent-2)" fontSize="13" fontWeight="700">1</text>

              {/* Root */}
              <circle cx="80" cy="120" r="24" fill="var(--surface)" stroke="var(--diagram-stroke)" strokeWidth="2" />
              <text x="80" y="124" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">1.0</text>

              {/* Internal nodes */}
              <circle cx="220" cy="165" r="22" fill="var(--surface)" stroke="var(--diagram-stroke)" strokeWidth="2" />
              <text x="220" y="169" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">0.50</text>

              <circle cx="365" cy="205" r="22" fill="var(--surface)" stroke="var(--diagram-stroke)" strokeWidth="2" />
              <text x="365" y="209" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">0.25</text>

              {/* Leaves */}
              <rect x="220" y="34" width="135" height="40" rx="6" fill="var(--diagram-fill-a)" stroke="var(--diagram-accent)" strokeWidth="2" />
              <text x="287" y="59" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">a₁ (0.50) → 0</text>

              <rect x="365" y="95" width="145" height="40" rx="6" fill="var(--diagram-fill-a)" stroke="var(--diagram-accent)" strokeWidth="2" />
              <text x="437" y="120" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">a₂ (0.25) → 10</text>

              <rect x="465" y="146" width="125" height="36" rx="6" fill="var(--diagram-fill-b)" stroke="var(--diagram-accent-2)" strokeWidth="2" />
              <text x="527" y="169" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">a₃ (0.125) → 110</text>

              <rect x="465" y="203" width="125" height="36" rx="6" fill="var(--diagram-fill-b)" stroke="var(--diagram-accent-2)" strokeWidth="2" />
              <text x="527" y="226" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">a₄ (0.125) → 111</text>
            </svg>
          </div>
          <figcaption className="diagram-caption">
            Minh họa cây mã Huffman (quy ước nhánh trên = 0, nhánh dưới = 1 theo slide Chương 3.pdf tr.15): mọi từ mã chỉ nằm ở nút lá nên thỏa tính Prefix. (Khi làm đề thi, cần đọc kỹ quy ước 0/1 của từng đề.)
          </figcaption>
        </figure>
      );

    case 'noise-sphere':
      return (
        <figure className="diagram-card" data-testid="diagram-noise-sphere">
          <div className="diagram-wrap">
            <svg
              viewBox="0 0 560 250"
              role="img"
              aria-label="Biểu diễn hình học tín hiệu và mặt cầu nhiễu trong không gian n chiều"
            >
              <defs>
                <marker
                  id="arrow-sphere"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-stroke)" />
                </marker>
              </defs>

              {/* Axes */}
              <line x1="65" y1="205" x2="65" y2="25" stroke="var(--diagram-stroke)" strokeWidth="1.5" markerEnd="url(#arrow-sphere)" />
              <line x1="65" y1="205" x2="520" y2="205" stroke="var(--diagram-stroke)" strokeWidth="1.5" markerEnd="url(#arrow-sphere)" />
              <text x="50" y="218" fill="var(--text)" fontSize="13" fontWeight="700">O</text>

              {/* Noise spheres */}
              <circle cx="205" cy="110" r="62" fill="var(--diagram-fill-a)" stroke="var(--diagram-accent)" strokeWidth="2" strokeDasharray="5 4" />
              <circle cx="395" cy="120" r="62" fill="var(--diagram-fill-b)" stroke="var(--diagram-accent-2)" strokeWidth="2" strokeDasharray="5 4" />

              {/* Signal vectors */}
              <line x1="65" y1="205" x2="201" y2="113" stroke="var(--diagram-accent)" strokeWidth="2.5" markerEnd="url(#arrow-sphere)" />
              <line x1="65" y1="205" x2="391" y2="122" stroke="var(--diagram-accent-2)" strokeWidth="2.5" markerEnd="url(#arrow-sphere)" />

              {/* Radius & centers */}
              <circle cx="205" cy="110" r="4" fill="var(--diagram-accent)" />
              <circle cx="395" cy="120" r="4" fill="var(--diagram-accent-2)" />
              <line x1="205" y1="110" x2="255" y2="75" stroke="var(--diagram-stroke)" strokeWidth="1.5" />
              <text x="236" y="83" fill="var(--text)" fontSize="12" fontWeight="700">||n||</text>

              <text x="195" y="102" fill="var(--text)" fontSize="13" fontWeight="700">M</text>
              <text x="403" y="114" fill="var(--text)" fontSize="13" fontWeight="700">M&apos;</text>
              <text x="115" y="148" fill="var(--diagram-accent)" fontSize="12" fontWeight="700">
                ||x|| = √(2BP)
              </text>

              {/* Separation */}
              <line x1="209" y1="110" x2="391" y2="120" stroke="var(--diagram-stroke)" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="300" y="102" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
                d(M, M&apos;) &gt; 2||n||
              </text>
            </svg>
          </div>
          <figcaption className="diagram-caption">
            Biểu diễn hình học tín hiệu và cầu nhiễu (Chương 4.pdf tr.44): Đáy tín hiệu B = f_c·T càng lớn thì chuẩn véc-tơ ||x(t)|| = √(2BP) càng lớn, giúp các mặt cầu nhiễu tách rời nhau.
          </figcaption>
        </figure>
      );

    default:
      return null;
  }
}
