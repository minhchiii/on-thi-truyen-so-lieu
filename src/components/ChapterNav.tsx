import type { ChapterContent, ChapterId } from '../types/course';
import type { ChapterProgressSummary } from '../state/storage';

const PRIORITY_BADGES: Record<ChapterId, string> = {
  ch1: 'Ôn lý thuyết • Trọng tâm bài tập',
  ch2: 'Trọng tâm bài tập BSC & Entropy',
  ch3: 'Chú ý LSB-first • Bài tập Cyclic',
  ch4: 'Học mới từ đầu: Lý thuyết + BT'
};

export interface ChapterNavProps {
  chapters: ChapterContent[];
  activeChapterId: ChapterId;
  progressByChapter: Record<ChapterId, ChapterProgressSummary>;
  onSelectChapter: (chapterId: ChapterId) => void;
}

export function ChapterNav({
  chapters,
  activeChapterId,
  progressByChapter,
  onSelectChapter
}: ChapterNavProps) {
  return (
    <nav className="chapter-nav" aria-label="Danh sách chương">
      <h2 className="chapter-nav-heading">4 Chương môn học</h2>
      <div className="chapter-nav-list">
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeChapterId;
          const stats = progressByChapter[chapter.id];
          const done = (stats?.completedExercises ?? 0) + (stats?.submittedQuizzes ?? 0);
          const total = (stats?.totalExercises ?? 0) + (stats?.totalQuizzes ?? 0);
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;

          return (
            <button
              key={chapter.id}
              type="button"
              className={isActive ? 'chapter-nav-btn is-active' : 'chapter-nav-btn'}
              data-testid={`nav-${chapter.id}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectChapter(chapter.id)}
            >
              <div className="chapter-nav-top">
                <span className="chapter-nav-code">Chương {chapter.number}</span>
                <span className="chapter-nav-stats">
                  BT: {stats?.completedExercises ?? 0}/{stats?.totalExercises ?? 0} &bull; KT:{' '}
                  {stats?.submittedQuizzes ?? 0}/{stats?.totalQuizzes ?? 0}
                </span>
              </div>
              <div className="chapter-nav-title">
                {chapter.title.replace(/^Chương \d+:\s*/i, '')}
              </div>
              <div className="chapter-nav-priority">{PRIORITY_BADGES[chapter.id]}</div>
              <div className="chapter-nav-bar" aria-hidden="true">
                <div className="chapter-nav-bar-fill" style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
