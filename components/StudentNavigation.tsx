"use client";

type StudentNavigationProps = {
  currentIndex: number;
  totalStudents: number;
  studentName: string;
  onPrevious: () => void;
  onNext: () => void;
  onSaveAndNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
};

export default function StudentNavigation({
  currentIndex,
  totalStudents,
  studentName,
  onPrevious,
  onNext,
  onSaveAndNext,
  canGoPrevious,
  canGoNext,
}: StudentNavigationProps) {
  return (
    <section className="student-navigation">
      <button
        type="button"
        className="student-nav-button"
        onClick={onPrevious}
        disabled={!canGoPrevious}
      >
        ← Sebelumnya
      </button>

      <div className="student-position">
        <span className="student-position-number">
          {String(currentIndex + 1).padStart(
            2,
            "0"
          )}
        </span>

        <span className="student-position-divider">
          /
        </span>

        <span>
          {String(totalStudents).padStart(
            2,
            "0"
          )}
        </span>

        <small>
          {studentName}
        </small>
      </div>

      <button
        type="button"
        className="student-nav-button"
        onClick={onNext}
        disabled={!canGoNext}
      >
        Berikutnya →
      </button>

      <button
        type="button"
        className="student-save-next"
        onClick={onSaveAndNext}
      >
        ✓ Simpan & Siswa Berikutnya
      </button>
    </section>
  );
}