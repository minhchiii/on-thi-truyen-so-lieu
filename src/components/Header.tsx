import { useState } from 'react';
import type { ThemeMode } from '../types/course';
import type { ProgressSummary } from '../state/storage';

export interface HeaderProps {
  theme: ThemeMode;
  progress: ProgressSummary;
  onToggleTheme: () => void;
  onResetProgress: () => void;
}

export function Header({
  theme,
  progress,
  onToggleTheme,
  onResetProgress
}: HeaderProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmingReset(false);
  };

  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="brand-block">
          <h1 className="brand-title">Ôn thi Cơ sở lý thuyết truyền tin</h1>
          <p className="brand-subtitle">
            Học phần: Kỹ thuật truyền số liệu &bull; HVKTMM (4 chương: Lý thuyết, Bài tập, Luyện thi)
          </p>
        </div>

        <div className="header-controls">
          <div className="progress-box" data-testid="overall-progress">
            <div className="progress-text">
              Tiến độ: {progress.doneItemsCount}/{progress.totalItemsCount} ({progress.overallPercent}%) &mdash; BT:{' '}
              {progress.completedExercisesCount}/{progress.totalExercisesCount}, KT:{' '}
              {progress.submittedQuizzesCount}/{progress.totalQuizzesCount}
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Tiến độ ôn tập tổng thể"
              aria-valuenow={progress.overallPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="progress-fill"
                style={{ width: `${progress.overallPercent}%` }}
              />
            </div>
          </div>

          <div className="header-btn-group">
            <button
              type="button"
              className="btn"
              data-testid="theme-toggle"
              aria-pressed={theme === 'dark'}
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? 'Chế độ sáng' : 'Chế độ tối'}
            </button>

            {!confirmingReset ? (
              <button
                type="button"
                className="btn"
                data-testid="reset-progress-btn"
                onClick={() => setConfirmingReset(true)}
              >
                Đặt lại tiến độ
              </button>
            ) : (
              <div className="reset-confirm-group" role="group" aria-label="Xác nhận đặt lại tiến độ">
                <button
                  type="button"
                  className="btn btn-danger"
                  data-testid="reset-confirm-btn"
                  onClick={handleConfirmReset}
                >
                  Xác nhận xóa
                </button>
                <button
                  type="button"
                  className="btn"
                  data-testid="reset-cancel-btn"
                  onClick={() => setConfirmingReset(false)}
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
