import type { ChapterContent } from '../types/course';
import { MathText } from './MathText';
import { DiagramSvg } from './DiagramSvg';

export interface TheoryViewProps {
  chapter: ChapterContent;
}

export function TheoryView({ chapter }: TheoryViewProps) {
  return (
    <div className="view-stack">
      <section className="card overview-card" aria-label="Tổng quan chương">
        <MathText text={chapter.overview} />
      </section>

      {chapter.sections.map((section) => (
        <section key={section.id} className="card" aria-labelledby={`sec-title-${section.id}`}>
          <div className="section-header">
            <span className="code-badge">{section.code}</span>
            <h3 id={`sec-title-${section.id}`} className="section-title">
              {section.title}
            </h3>
          </div>

          <p>
            <MathText text={section.summary} />
          </p>

          {section.keyPoints.length > 0 && (
            <ul className="key-points">
              {section.keyPoints.map((point, idx) => (
                <li key={`${section.id}-kp-${idx}`}>
                  <MathText text={point} />
                </li>
              ))}
            </ul>
          )}

          {section.formulas.length > 0 && (
            <div className="formula-list">
              {section.formulas.map((formula) => (
                <div key={formula.id} className="formula-card">
                  <div className="formula-header">
                    <span className="formula-label">{formula.label}</span>
                    <div className="formula-meta">
                      {formula.code && <span className="chip">{formula.code}</span>}
                      {formula.unit && <span className="chip">{formula.unit}</span>}
                    </div>
                  </div>
                  <MathText text={formula.equation} block />
                  <p className="formula-desc">
                    <MathText text={formula.description} />
                  </p>
                  {formula.note && (
                    <p className="formula-note">
                      <MathText text={formula.note} />
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {section.notes && section.notes.length > 0 && (
            <div className="warning-callout" role="note">
              <div className="warning-callout-title">Lưu ý &amp; Quy ước thi</div>
              <ul>
                {section.notes.map((note, idx) => (
                  <li key={`${section.id}-note-${idx}`}>
                    <MathText text={note} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {section.diagramId && <DiagramSvg diagramId={section.diagramId} />}
        </section>
      ))}
    </div>
  );
}
